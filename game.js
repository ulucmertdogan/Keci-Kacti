(()=>{var du=0,Il=1,pu=2;var sf=1,Kc=2,di=3,zi=0,dn=1,qn=2;var Oi=0,Xs=1,Ll=2,Dl=3,Ul=4,mu=5,ss=100,gu=101,_u=102,Nl=103,Ol=104,xu=200,yu=201,vu=202,Mu=203,dc=204,pc=205,bu=206,Su=207,wu=208,Tu=209,Eu=210,Au=211,Ru=212,Cu=213,Pu=214,Iu=0,Lu=1,Du=2,Ia=3,Uu=4,Nu=5,Ou=6,Fu=7,jc=0,Bu=1,zu=2,Fi=0,ku=1,Gu=2,Hu=3,Vu=4,Wu=5,Xu=6;var rf=300,$s=301,Zs=302,mc=303,gc=304,no=306,_c=1e3,Yn=1001,xc=1002,gn=1003,Fl=1004;var No=1005;var Fn=1006,qu=1007;var Tr=1008;var Bi=1009,Yu=1010,$u=1011,Qc=1012,af=1013,Ui=1014,Ni=1015,Er=1016,of=1017,cf=1018,as=1020,Zu=1021,$n=1023,Ju=1024,Ku=1025,os=1026,Js=1027,ju=1028,lf=1029,Qu=1030,hf=1031,ff=1033,Oo=33776,Fo=33777,Bo=33778,zo=33779,Bl=35840,zl=35841,kl=35842,Gl=35843,uf=36196,Hl=37492,Vl=37496,Wl=37808,Xl=37809,ql=37810,Yl=37811,$l=37812,Zl=37813,Jl=37814,Kl=37815,jl=37816,Ql=37817,th=37818,eh=37819,nh=37820,ih=37821,ko=36492,sh=36494,rh=36495,td=36283,ah=36284,oh=36285,ch=36286;var La=2300,Da=2301,Go=2302,lh=2400,hh=2401,fh=2402;var df=3e3,cs=3001,ed=3200,nd=3201,pf=0,id=1,Bn="",rn="srgb",gi="srgb-linear",tl="display-p3",io="display-p3-linear",Ua="linear",Fe="srgb",Na="rec709",Oa="p3";var Ts=7680;var uh=519,sd=512,rd=513,ad=514,mf=515,od=516,cd=517,ld=518,hd=519,dh=35044;var ph="300 es",yc=1035,mi=2e3,Fa=2001,ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,c=s.length;r<c;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ho=Math.PI/180,vc=180/Math.PI;function Dr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function bn(i,t,e){return Math.max(t,Math.min(e,i))}function fd(i,t){return(i%t+t)%t}function Vo(i,t,e){return(1-e)*i+e*t}function mh(i){return(i&i-1)===0&&i!==0}function Mc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var me=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(bn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,c=this.y-t.y;return this.x=r*n-c*s+t.x,this.y=r*s+c*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ue=class i{constructor(t,e,n,s,r,c,a,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,c,a,l,h)}set(t,e,n,s,r,c,a,l,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=c,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,c=n[0],a=n[3],l=n[6],h=n[1],u=n[4],p=n[7],f=n[2],_=n[5],b=n[8],M=s[0],g=s[3],d=s[6],P=s[1],S=s[4],F=s[7],V=s[2],B=s[5],C=s[8];return r[0]=c*M+a*P+l*V,r[3]=c*g+a*S+l*B,r[6]=c*d+a*F+l*C,r[1]=h*M+u*P+p*V,r[4]=h*g+u*S+p*B,r[7]=h*d+u*F+p*C,r[2]=f*M+_*P+b*V,r[5]=f*g+_*S+b*B,r[8]=f*d+_*F+b*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],c=t[4],a=t[5],l=t[6],h=t[7],u=t[8];return e*c*u-e*a*h-n*r*u+n*a*l+s*r*h-s*c*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],c=t[4],a=t[5],l=t[6],h=t[7],u=t[8],p=u*c-a*h,f=a*l-u*r,_=h*r-c*l,b=e*p+n*f+s*_;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/b;return t[0]=p*M,t[1]=(s*h-u*n)*M,t[2]=(a*n-s*c)*M,t[3]=f*M,t[4]=(u*e-s*l)*M,t[5]=(s*r-a*e)*M,t[6]=_*M,t[7]=(n*l-h*e)*M,t[8]=(c*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,c,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*c+h*a)+c+t,-s*h,s*l,-s*(-h*c+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Wo.makeScale(t,e)),this}rotate(t){return this.premultiply(Wo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wo=new ue;function gf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ud(){let i=Ba("canvas");return i.style.display="block",i}var gh={};function Sr(i){i in gh||(gh[i]=!0,console.warn(i))}var _h=new ue().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),xh=new ue().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),oa={[gi]:{transfer:Ua,primaries:Na,toReference:i=>i,fromReference:i=>i},[rn]:{transfer:Fe,primaries:Na,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[io]:{transfer:Ua,primaries:Oa,toReference:i=>i.applyMatrix3(xh),fromReference:i=>i.applyMatrix3(_h)},[tl]:{transfer:Fe,primaries:Oa,toReference:i=>i.convertSRGBToLinear().applyMatrix3(xh),fromReference:i=>i.applyMatrix3(_h).convertLinearToSRGB()}},dd=new Set([gi,io]),Ce={enabled:!0,_workingColorSpace:gi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!dd.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=oa[t].toReference,s=oa[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return oa[i].primaries},getTransfer:function(i){return i===Bn?Ua:oa[i].transfer}};function qs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Es,za=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Es===void 0&&(Es=Ba("canvas")),Es.width=t.width,Es.height=t.height;let n=Es.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Es}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ba("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let c=0;c<r.length;c++)r[c]=qs(r[c]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qs(e[n]/255)*255):e[n]=qs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pd=0,ka=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Dr(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let c=0,a=s.length;c<a;c++)s[c].isDataTexture?r.push(qo(s[c].image)):r.push(qo(s[c]))}else r=qo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var md=0,Zn=class i extends ki{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=Fn,c=Tr,a=$n,l=Bi,h=i.DEFAULT_ANISOTROPY,u=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Dr(),this.name="",this.source=new ka(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=c,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===cs?rn:Bn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _c:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case xc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _c:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case xc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===rn?cs:df}set encoding(t){Sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===cs?rn:Bn}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=rf;Zn.DEFAULT_ANISOTROPY=1;var je=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,c=t.elements;return this.x=c[0]*e+c[4]*n+c[8]*s+c[12]*r,this.y=c[1]*e+c[5]*n+c[9]*s+c[13]*r,this.z=c[2]*e+c[6]*n+c[10]*s+c[14]*r,this.w=c[3]*e+c[7]*n+c[11]*s+c[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],u=l[4],p=l[8],f=l[1],_=l[5],b=l[9],M=l[2],g=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(p-M)<.01&&Math.abs(b-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(p+M)<.1&&Math.abs(b+g)<.1&&Math.abs(h+_+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(h+1)/2,F=(_+1)/2,V=(d+1)/2,B=(u+f)/4,C=(p+M)/4,et=(b+g)/4;return S>F&&S>V?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=B/n,r=C/n):F>V?F<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(F),n=B/s,r=et/s):V<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(V),n=C/r,s=et/r),this.set(n,s,r,e),this}let P=Math.sqrt((g-b)*(g-b)+(p-M)*(p-M)+(f-u)*(f-u));return Math.abs(P)<.001&&(P=1),this.x=(g-b)/P,this.y=(p-M)/P,this.z=(f-u)/P,this.w=Math.acos((h+_+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bc=class extends ki{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new je(0,0,t,e),this.scissorTest=!1,this.viewport=new je(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(Sr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===cs?rn:Bn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Zn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ka(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends bc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ga=class extends Zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sc=class extends Zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,c,a){let l=n[s+0],h=n[s+1],u=n[s+2],p=n[s+3],f=r[c+0],_=r[c+1],b=r[c+2],M=r[c+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=u,t[e+3]=p;return}if(a===1){t[e+0]=f,t[e+1]=_,t[e+2]=b,t[e+3]=M;return}if(p!==M||l!==f||h!==_||u!==b){let g=1-a,d=l*f+h*_+u*b+p*M,P=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let V=Math.sqrt(S),B=Math.atan2(V,d*P);g=Math.sin(g*B)/V,a=Math.sin(a*B)/V}let F=a*P;if(l=l*g+f*F,h=h*g+_*F,u=u*g+b*F,p=p*g+M*F,g===1-a){let V=1/Math.sqrt(l*l+h*h+u*u+p*p);l*=V,h*=V,u*=V,p*=V}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,c){let a=n[s],l=n[s+1],h=n[s+2],u=n[s+3],p=r[c],f=r[c+1],_=r[c+2],b=r[c+3];return t[e]=a*b+u*p+l*_-h*f,t[e+1]=l*b+u*f+h*p-a*_,t[e+2]=h*b+u*_+a*f-l*p,t[e+3]=u*b-a*p-l*f-h*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,c=t._order,a=Math.cos,l=Math.sin,h=a(n/2),u=a(s/2),p=a(r/2),f=l(n/2),_=l(s/2),b=l(r/2);switch(c){case"XYZ":this._x=f*u*p+h*_*b,this._y=h*_*p-f*u*b,this._z=h*u*b+f*_*p,this._w=h*u*p-f*_*b;break;case"YXZ":this._x=f*u*p+h*_*b,this._y=h*_*p-f*u*b,this._z=h*u*b-f*_*p,this._w=h*u*p+f*_*b;break;case"ZXY":this._x=f*u*p-h*_*b,this._y=h*_*p+f*u*b,this._z=h*u*b+f*_*p,this._w=h*u*p-f*_*b;break;case"ZYX":this._x=f*u*p-h*_*b,this._y=h*_*p+f*u*b,this._z=h*u*b-f*_*p,this._w=h*u*p+f*_*b;break;case"YZX":this._x=f*u*p+h*_*b,this._y=h*_*p+f*u*b,this._z=h*u*b-f*_*p,this._w=h*u*p-f*_*b;break;case"XZY":this._x=f*u*p-h*_*b,this._y=h*_*p-f*u*b,this._z=h*u*b+f*_*p,this._w=h*u*p+f*_*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],c=e[1],a=e[5],l=e[9],h=e[2],u=e[6],p=e[10],f=n+a+p;if(f>0){let _=.5/Math.sqrt(f+1);this._w=.25/_,this._x=(u-l)*_,this._y=(r-h)*_,this._z=(c-s)*_}else if(n>a&&n>p){let _=2*Math.sqrt(1+n-a-p);this._w=(u-l)/_,this._x=.25*_,this._y=(s+c)/_,this._z=(r+h)/_}else if(a>p){let _=2*Math.sqrt(1+a-n-p);this._w=(r-h)/_,this._x=(s+c)/_,this._y=.25*_,this._z=(l+u)/_}else{let _=2*Math.sqrt(1+p-n-a);this._w=(c-s)/_,this._x=(r+h)/_,this._y=(l+u)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(bn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,c=t._w,a=e._x,l=e._y,h=e._z,u=e._w;return this._x=n*u+c*a+s*h-r*l,this._y=s*u+c*l+r*a-n*h,this._z=r*u+c*h+n*l-s*a,this._w=c*u-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,c=this._w,a=c*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=c,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let _=1-e;return this._w=_*c+e*this._w,this._x=_*n+e*this._x,this._y=_*s+e*this._y,this._z=_*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),u=Math.atan2(h,a),p=Math.sin((1-e)*u)/h,f=Math.sin(e*u)/h;return this._w=c*p+this._w*f,this._x=n*p+this._x*f,this._y=s*p+this._y*f,this._z=r*p+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,c=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*c,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*c,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*c,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,c=t.y,a=t.z,l=t.w,h=2*(c*s-a*n),u=2*(a*e-r*s),p=2*(r*n-c*e);return this.x=e+l*h+c*p-a*u,this.y=n+l*u+a*h-r*p,this.z=s+l*p+r*u-c*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,c=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*c-n*l,this.z=n*a-s*c,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yo.copy(this).projectOnVector(t),this.sub(Yo)}reflect(t){return this.sub(Yo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(bn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yo=new Z,yh=new Jn,xi=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let c=0,a=r.count;c<a;c++)t.isMesh===!0?t.getVertexPosition(c,Vn):Vn.fromBufferAttribute(r,c),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ca.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(t.matrixWorld),this.union(ca)}let s=t.children;for(let r=0,c=s.length;r<c;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),la.subVectors(this.max,_r),As.subVectors(t.a,_r),Rs.subVectors(t.b,_r),Cs.subVectors(t.c,_r),Ci.subVectors(Rs,As),Pi.subVectors(Cs,Rs),Qi.subVectors(As,Cs);let e=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-Qi.z,Qi.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,Qi.z,0,-Qi.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-Qi.y,Qi.x,0];return!$o(e,As,Rs,Cs,la)||(e=[1,0,0,0,1,0,0,0,1],!$o(e,As,Rs,Cs,la))?!1:(ha.crossVectors(Ci,Pi),e=[ha.x,ha.y,ha.z],$o(e,As,Rs,Cs,la))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ci=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Vn=new Z,ca=new xi,As=new Z,Rs=new Z,Cs=new Z,Ci=new Z,Pi=new Z,Qi=new Z,_r=new Z,la=new Z,ha=new Z,ts=new Z;function $o(i,t,e,n,s){for(let r=0,c=i.length-3;r<=c;r+=3){ts.fromArray(i,r);let a=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=t.dot(ts),h=e.dot(ts),u=n.dot(ts);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>a)return!1}return!0}var gd=new xi,xr=new Z,Zo=new Z,ls=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,c=t.length;r<c;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(Zo)),this.expandByPoint(xr.copy(t.center).sub(Zo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},li=new Z,Jo=new Z,fa=new Z,Ii=new Z,Ko=new Z,ua=new Z,jo=new Z,wc=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jo.copy(t).add(e).multiplyScalar(.5),fa.copy(e).sub(t).normalize(),Ii.copy(this.origin).sub(Jo);let r=t.distanceTo(e)*.5,c=-this.direction.dot(fa),a=Ii.dot(this.direction),l=-Ii.dot(fa),h=Ii.lengthSq(),u=Math.abs(1-c*c),p,f,_,b;if(u>0)if(p=c*l-a,f=c*a-l,b=r*u,p>=0)if(f>=-b)if(f<=b){let M=1/u;p*=M,f*=M,_=p*(p+c*f+2*a)+f*(c*p+f+2*l)+h}else f=r,p=Math.max(0,-(c*f+a)),_=-p*p+f*(f+2*l)+h;else f=-r,p=Math.max(0,-(c*f+a)),_=-p*p+f*(f+2*l)+h;else f<=-b?(p=Math.max(0,-(-c*r+a)),f=p>0?-r:Math.min(Math.max(-r,-l),r),_=-p*p+f*(f+2*l)+h):f<=b?(p=0,f=Math.min(Math.max(-r,-l),r),_=f*(f+2*l)+h):(p=Math.max(0,-(c*r+a)),f=p>0?r:Math.min(Math.max(-r,-l),r),_=-p*p+f*(f+2*l)+h);else f=c>0?-r:r,p=Math.max(0,-(c*f+a)),_=-p*p+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Jo).addScaledVector(fa,f),_}intersectSphere(t,e){li.subVectors(t.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;let c=Math.sqrt(r-s),a=n-c,l=n+c;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,c,a,l,h=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),u>=0?(r=(t.min.y-f.y)*u,c=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,c=(t.min.y-f.y)*u),n>c||r>s||((r>n||isNaN(n))&&(n=r),(c<s||isNaN(s))&&(s=c),p>=0?(a=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(a=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){Ko.subVectors(e,t),ua.subVectors(n,t),jo.crossVectors(Ko,ua);let c=this.direction.dot(jo),a;if(c>0){if(s)return null;a=1}else if(c<0)a=-1,c=-c;else return null;Ii.subVectors(this.origin,t);let l=a*this.direction.dot(ua.crossVectors(Ii,ua));if(l<0)return null;let h=a*this.direction.dot(Ko.cross(Ii));if(h<0||l+h>c)return null;let u=-a*Ii.dot(jo);return u<0?null:this.at(u/c,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class i{constructor(t,e,n,s,r,c,a,l,h,u,p,f,_,b,M,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,c,a,l,h,u,p,f,_,b,M,g)}set(t,e,n,s,r,c,a,l,h,u,p,f,_,b,M,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=c,d[9]=a,d[13]=l,d[2]=h,d[6]=u,d[10]=p,d[14]=f,d[3]=_,d[7]=b,d[11]=M,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),c=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*c,e[9]=n[9]*c,e[10]=n[10]*c,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,c=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=c*u,_=c*p,b=a*u,M=a*p;e[0]=l*u,e[4]=-l*p,e[8]=h,e[1]=_+b*h,e[5]=f-M*h,e[9]=-a*l,e[2]=M-f*h,e[6]=b+_*h,e[10]=c*l}else if(t.order==="YXZ"){let f=l*u,_=l*p,b=h*u,M=h*p;e[0]=f+M*a,e[4]=b*a-_,e[8]=c*h,e[1]=c*p,e[5]=c*u,e[9]=-a,e[2]=_*a-b,e[6]=M+f*a,e[10]=c*l}else if(t.order==="ZXY"){let f=l*u,_=l*p,b=h*u,M=h*p;e[0]=f-M*a,e[4]=-c*p,e[8]=b+_*a,e[1]=_+b*a,e[5]=c*u,e[9]=M-f*a,e[2]=-c*h,e[6]=a,e[10]=c*l}else if(t.order==="ZYX"){let f=c*u,_=c*p,b=a*u,M=a*p;e[0]=l*u,e[4]=b*h-_,e[8]=f*h+M,e[1]=l*p,e[5]=M*h+f,e[9]=_*h-b,e[2]=-h,e[6]=a*l,e[10]=c*l}else if(t.order==="YZX"){let f=c*l,_=c*h,b=a*l,M=a*h;e[0]=l*u,e[4]=M-f*p,e[8]=b*p+_,e[1]=p,e[5]=c*u,e[9]=-a*u,e[2]=-h*u,e[6]=_*p+b,e[10]=f-M*p}else if(t.order==="XZY"){let f=c*l,_=c*h,b=a*l,M=a*h;e[0]=l*u,e[4]=-p,e[8]=h*u,e[1]=f*p+M,e[5]=c*u,e[9]=_*p-b,e[2]=b*p-_,e[6]=a*u,e[10]=M*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_d,t,xd)}lookAt(t,e,n){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Li.crossVectors(n,An),Li.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Li.crossVectors(n,An)),Li.normalize(),da.crossVectors(An,Li),s[0]=Li.x,s[4]=da.x,s[8]=An.x,s[1]=Li.y,s[5]=da.y,s[9]=An.y,s[2]=Li.z,s[6]=da.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,c=n[0],a=n[4],l=n[8],h=n[12],u=n[1],p=n[5],f=n[9],_=n[13],b=n[2],M=n[6],g=n[10],d=n[14],P=n[3],S=n[7],F=n[11],V=n[15],B=s[0],C=s[4],et=s[8],w=s[12],D=s[1],z=s[5],$=s[9],Y=s[13],O=s[2],X=s[6],L=s[10],j=s[14],ct=s[3],nt=s[7],W=s[11],ft=s[15];return r[0]=c*B+a*D+l*O+h*ct,r[4]=c*C+a*z+l*X+h*nt,r[8]=c*et+a*$+l*L+h*W,r[12]=c*w+a*Y+l*j+h*ft,r[1]=u*B+p*D+f*O+_*ct,r[5]=u*C+p*z+f*X+_*nt,r[9]=u*et+p*$+f*L+_*W,r[13]=u*w+p*Y+f*j+_*ft,r[2]=b*B+M*D+g*O+d*ct,r[6]=b*C+M*z+g*X+d*nt,r[10]=b*et+M*$+g*L+d*W,r[14]=b*w+M*Y+g*j+d*ft,r[3]=P*B+S*D+F*O+V*ct,r[7]=P*C+S*z+F*X+V*nt,r[11]=P*et+S*$+F*L+V*W,r[15]=P*w+S*Y+F*j+V*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],c=t[1],a=t[5],l=t[9],h=t[13],u=t[2],p=t[6],f=t[10],_=t[14],b=t[3],M=t[7],g=t[11],d=t[15];return b*(+r*l*p-s*h*p-r*a*f+n*h*f+s*a*_-n*l*_)+M*(+e*l*_-e*h*f+r*c*f-s*c*_+s*h*u-r*l*u)+g*(+e*h*p-e*a*_-r*c*p+n*c*_+r*a*u-n*h*u)+d*(-s*a*u-e*l*p+e*a*f+s*c*p-n*c*f+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],c=t[4],a=t[5],l=t[6],h=t[7],u=t[8],p=t[9],f=t[10],_=t[11],b=t[12],M=t[13],g=t[14],d=t[15],P=p*g*h-M*f*h+M*l*_-a*g*_-p*l*d+a*f*d,S=b*f*h-u*g*h-b*l*_+c*g*_+u*l*d-c*f*d,F=u*M*h-b*p*h+b*a*_-c*M*_-u*a*d+c*p*d,V=b*p*l-u*M*l-b*a*f+c*M*f+u*a*g-c*p*g,B=e*P+n*S+s*F+r*V;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/B;return t[0]=P*C,t[1]=(M*f*r-p*g*r-M*s*_+n*g*_+p*s*d-n*f*d)*C,t[2]=(a*g*r-M*l*r+M*s*h-n*g*h-a*s*d+n*l*d)*C,t[3]=(p*l*r-a*f*r-p*s*h+n*f*h+a*s*_-n*l*_)*C,t[4]=S*C,t[5]=(u*g*r-b*f*r+b*s*_-e*g*_-u*s*d+e*f*d)*C,t[6]=(b*l*r-c*g*r-b*s*h+e*g*h+c*s*d-e*l*d)*C,t[7]=(c*f*r-u*l*r+u*s*h-e*f*h-c*s*_+e*l*_)*C,t[8]=F*C,t[9]=(b*p*r-u*M*r-b*n*_+e*M*_+u*n*d-e*p*d)*C,t[10]=(c*M*r-b*a*r+b*n*h-e*M*h-c*n*d+e*a*d)*C,t[11]=(u*a*r-c*p*r-u*n*h+e*p*h+c*n*_-e*a*_)*C,t[12]=V*C,t[13]=(u*M*s-b*p*s+b*n*f-e*M*f-u*n*g+e*p*g)*C,t[14]=(b*a*s-c*M*s-b*n*l+e*M*l+c*n*g-e*a*g)*C,t[15]=(c*p*s-u*a*s+u*n*l-e*p*l-c*n*f+e*a*f)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,c=t.x,a=t.y,l=t.z,h=r*c,u=r*a;return this.set(h*c+n,h*a-s*l,h*l+s*a,0,h*a+s*l,u*a+n,u*l-s*c,0,h*l-s*a,u*l+s*c,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,c){return this.set(1,n,r,0,t,1,c,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,c=e._y,a=e._z,l=e._w,h=r+r,u=c+c,p=a+a,f=r*h,_=r*u,b=r*p,M=c*u,g=c*p,d=a*p,P=l*h,S=l*u,F=l*p,V=n.x,B=n.y,C=n.z;return s[0]=(1-(M+d))*V,s[1]=(_+F)*V,s[2]=(b-S)*V,s[3]=0,s[4]=(_-F)*B,s[5]=(1-(f+d))*B,s[6]=(g+P)*B,s[7]=0,s[8]=(b+S)*C,s[9]=(g-P)*C,s[10]=(1-(f+M))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ps.set(s[0],s[1],s[2]).length(),c=Ps.set(s[4],s[5],s[6]).length(),a=Ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Wn.copy(this);let h=1/r,u=1/c,p=1/a;return Wn.elements[0]*=h,Wn.elements[1]*=h,Wn.elements[2]*=h,Wn.elements[4]*=u,Wn.elements[5]*=u,Wn.elements[6]*=u,Wn.elements[8]*=p,Wn.elements[9]*=p,Wn.elements[10]*=p,e.setFromRotationMatrix(Wn),n.x=r,n.y=c,n.z=a,this}makePerspective(t,e,n,s,r,c,a=mi){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),p=(e+t)/(e-t),f=(n+s)/(n-s),_,b;if(a===mi)_=-(c+r)/(c-r),b=-2*c*r/(c-r);else if(a===Fa)_=-c/(c-r),b=-c*r/(c-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,c,a=mi){let l=this.elements,h=1/(e-t),u=1/(n-s),p=1/(c-r),f=(e+t)*h,_=(n+s)*u,b,M;if(a===mi)b=(c+r)*p,M=-2*p;else if(a===Fa)b=r*p,M=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-_,l[2]=0,l[6]=0,l[10]=M,l[14]=-b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ps=new Z,Wn=new Ve,_d=new Z(0,0,0),xd=new Z(1,1,1),Li=new Z,da=new Z,An=new Z,vh=new Ve,Mh=new Jn,Ks=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],c=s[4],a=s[8],l=s[1],h=s[5],u=s[9],p=s[2],f=s[6],_=s[10];switch(e){case"XYZ":this._y=Math.asin(bn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,_),this._z=Math.atan2(-c,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-bn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,_),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(bn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,_),this._z=Math.atan2(-c,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-bn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,_),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-c,h));break;case"YZX":this._z=Math.asin(bn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,_));break;case"XZY":this._z=Math.asin(-bn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mh.setFromEuler(this),this.setFromQuaternion(Mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ks.DEFAULT_ORDER="XYZ";var Ha=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yd=0,bh=new Z,Is=new Jn,hi=new Ve,pa=new Z,yr=new Z,vd=new Z,Md=new Jn,Sh=new Z(1,0,0),wh=new Z(0,1,0),Th=new Z(0,0,1),bd={type:"added"},Sd={type:"removed"},on=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new Ks,n=new Jn,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function c(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new ue}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(Sh,t)}rotateY(t){return this.rotateOnAxis(wh,t)}rotateZ(t){return this.rotateOnAxis(Th,t)}translateOnAxis(t,e){return bh.copy(t).applyQuaternion(this.quaternion),this.position.add(bh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sh,t)}translateY(t){return this.translateOnAxis(wh,t)}translateZ(t){return this.translateOnAxis(Th,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pa.copy(t):pa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(yr,pa,this.up):hi.lookAt(pa,yr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(hi),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(bd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sd)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let c=this.children[n].getObjectByProperty(t,e);if(c!==void 0)return c}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,c=s.length;r<c;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,t,vd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,Md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,c=s.length;r<c;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let p=l[h];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=c(t.geometries),l=c(t.materials),h=c(t.textures),u=c(t.images),p=c(t.shapes),f=c(t.skeletons),_=c(t.animations),b=c(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),_.length>0&&(n.animations=_),b.length>0&&(n.nodes=b)}return n.object=s,n;function c(a){let l=[];for(let h in a){let u=a[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};on.DEFAULT_UP=new Z(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new Z,fi=new Z,Qo=new Z,ui=new Z,Ls=new Z,Ds=new Z,Eh=new Z,tc=new Z,ec=new Z,nc=new Z,ma=!1,Hs=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xn.subVectors(s,e),fi.subVectors(n,e),Qo.subVectors(t,e);let c=Xn.dot(Xn),a=Xn.dot(fi),l=Xn.dot(Qo),h=fi.dot(fi),u=fi.dot(Qo),p=c*h-a*a;if(p===0)return r.set(0,0,0),null;let f=1/p,_=(h*l-a*u)*f,b=(c*u-a*l)*f;return r.set(1-_-b,b,_)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getUV(t,e,n,s,r,c,a,l){return ma===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ma=!0),this.getInterpolation(t,e,n,s,r,c,a,l)}static getInterpolation(t,e,n,s,r,c,a,l){return this.getBarycoord(t,e,n,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(c,ui.y),l.addScaledVector(a,ui.z),l)}static isFrontFacing(t,e,n,s){return Xn.subVectors(n,e),fi.subVectors(t,e),Xn.cross(fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Xn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return ma===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ma=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,c,a;Ls.subVectors(s,n),Ds.subVectors(r,n),tc.subVectors(t,n);let l=Ls.dot(tc),h=Ds.dot(tc);if(l<=0&&h<=0)return e.copy(n);ec.subVectors(t,s);let u=Ls.dot(ec),p=Ds.dot(ec);if(u>=0&&p<=u)return e.copy(s);let f=l*p-u*h;if(f<=0&&l>=0&&u<=0)return c=l/(l-u),e.copy(n).addScaledVector(Ls,c);nc.subVectors(t,r);let _=Ls.dot(nc),b=Ds.dot(nc);if(b>=0&&_<=b)return e.copy(r);let M=_*h-l*b;if(M<=0&&h>=0&&b<=0)return a=h/(h-b),e.copy(n).addScaledVector(Ds,a);let g=u*b-_*p;if(g<=0&&p-u>=0&&_-b>=0)return Eh.subVectors(r,s),a=(p-u)/(p-u+(_-b)),e.copy(s).addScaledVector(Eh,a);let d=1/(g+M+f);return c=M*d,a=f*d,e.copy(n).addScaledVector(Ls,c).addScaledVector(Ds,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},ga={h:0,s:0,l:0};function ic(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var de=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ce.workingColorSpace){if(t=fd(t,1),e=bn(e,0,1),n=bn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,c=2*n-r;this.r=ic(c,r,t+1/3),this.g=ic(c,r,t),this.b=ic(c,r,t-1/3)}return Ce.toWorkingColorSpace(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,c=s[1],a=s[2];switch(c){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],c=r.length;if(c===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(c===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=_f[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}copyLinearToSRGB(t){return this.r=Xo(t.r),this.g=Xo(t.g),this.b=Xo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return Ce.fromWorkingColorSpace(un.copy(this),t),Math.round(bn(un.r*255,0,255))*65536+Math.round(bn(un.g*255,0,255))*256+Math.round(bn(un.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.fromWorkingColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,c=Math.max(n,s,r),a=Math.min(n,s,r),l,h,u=(a+c)/2;if(a===c)l=0,h=0;else{let p=c-a;switch(h=u<=.5?p/(c+a):p/(2-c-a),c){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=Ce.workingColorSpace){return Ce.fromWorkingColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=rn){Ce.fromWorkingColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(ga);let n=Vo(Di.h,ga.h,e),s=Vo(Di.s,ga.s,e),r=Vo(Di.l,ga.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new de;de.NAMES=_f;var wd=0,hs=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Dr(),this.name="",this.type="Material",this.blending=Xs,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dc,this.blendDst=pc,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=Ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(n.blending=this.blending),this.side!==zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==dc&&(n.blendSrc=this.blendSrc),this.blendDst!==pc&&(n.blendDst=this.blendDst),this.blendEquation!==ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ia&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let c=[];for(let a in r){let l=r[a];delete l.metadata,c.push(l)}return c}if(e){let r=s(t.textures),c=s(t.images);r.length>0&&(n.textures=r),c.length>0&&(n.images=c)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},yi=class extends hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ye=new Z,_a=new me,an=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_a.fromBufferAttribute(this,e),_a.applyMatrix3(t),this.setXY(e,_a.x,_a.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array),s=Mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array),s=Mn(s,this.array),r=Mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==dh&&(t.usage=this.usage),t}};var Va=class extends an{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wa=class extends an{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Be=class extends an{constructor(t,e,n){super(new Float32Array(t),e,n)}};var Td=0,On=new Ve,sc=new on,Us=new Z,Rn=new xi,vr=new xi,Ke=new Z,Sn=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gf(t)?Wa:Va)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return sc.lookAt(t),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Be(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,c=e.length;r<c;r++){let a=e[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(Rn.min,vr.min),Rn.expandByPoint(Ke),Ke.addVectors(Rn.max,vr.max),Rn.expandByPoint(Ke)):(Rn.expandByPoint(vr.min),Rn.expandByPoint(vr.max))}Rn.getCenter(n);let s=0;for(let r=0,c=t.count;r<c;r++)Ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ke));if(e)for(let r=0,c=e.length;r<c;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)Ke.fromBufferAttribute(a,h),l&&(Us.fromBufferAttribute(t,h),Ke.add(Us)),s=Math.max(s,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,c=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,h=[],u=[];for(let D=0;D<a;D++)h[D]=new Z,u[D]=new Z;let p=new Z,f=new Z,_=new Z,b=new me,M=new me,g=new me,d=new Z,P=new Z;function S(D,z,$){p.fromArray(s,D*3),f.fromArray(s,z*3),_.fromArray(s,$*3),b.fromArray(c,D*2),M.fromArray(c,z*2),g.fromArray(c,$*2),f.sub(p),_.sub(p),M.sub(b),g.sub(b);let Y=1/(M.x*g.y-g.x*M.y);isFinite(Y)&&(d.copy(f).multiplyScalar(g.y).addScaledVector(_,-M.y).multiplyScalar(Y),P.copy(_).multiplyScalar(M.x).addScaledVector(f,-g.x).multiplyScalar(Y),h[D].add(d),h[z].add(d),h[$].add(d),u[D].add(P),u[z].add(P),u[$].add(P))}let F=this.groups;F.length===0&&(F=[{start:0,count:n.length}]);for(let D=0,z=F.length;D<z;++D){let $=F[D],Y=$.start,O=$.count;for(let X=Y,L=Y+O;X<L;X+=3)S(n[X+0],n[X+1],n[X+2])}let V=new Z,B=new Z,C=new Z,et=new Z;function w(D){C.fromArray(r,D*3),et.copy(C);let z=h[D];V.copy(z),V.sub(C.multiplyScalar(C.dot(z))).normalize(),B.crossVectors(et,z);let Y=B.dot(u[D])<0?-1:1;l[D*4]=V.x,l[D*4+1]=V.y,l[D*4+2]=V.z,l[D*4+3]=Y}for(let D=0,z=F.length;D<z;++D){let $=F[D],Y=$.start,O=$.count;for(let X=Y,L=Y+O;X<L;X+=3)w(n[X+0]),w(n[X+1]),w(n[X+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,_=n.count;f<_;f++)n.setXYZ(f,0,0,0);let s=new Z,r=new Z,c=new Z,a=new Z,l=new Z,h=new Z,u=new Z,p=new Z;if(t)for(let f=0,_=t.count;f<_;f+=3){let b=t.getX(f+0),M=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,b),r.fromBufferAttribute(e,M),c.fromBufferAttribute(e,g),u.subVectors(c,r),p.subVectors(s,r),u.cross(p),a.fromBufferAttribute(n,b),l.fromBufferAttribute(n,M),h.fromBufferAttribute(n,g),a.add(u),l.add(u),h.add(u),n.setXYZ(b,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,_=e.count;f<_;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),c.fromBufferAttribute(e,f+2),u.subVectors(c,r),p.subVectors(s,r),u.cross(p),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(a,l){let h=a.array,u=a.itemSize,p=a.normalized,f=new h.constructor(l.length*u),_=0,b=0;for(let M=0,g=l.length;M<g;M++){a.isInterleavedBufferAttribute?_=l[M]*a.data.stride+a.offset:_=l[M]*u;for(let d=0;d<u;d++)f[b++]=h[_++]}return new an(f,u,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let u=0,p=h.length;u<p;u++){let f=h[u],_=t(f,n);l.push(_)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let a=0,l=c.length;a<l;a++){let h=c[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let p=0,f=h.length;p<f;p++){let _=h[p];u.push(_.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],p=r[h];for(let f=0,_=p.length;f<_;f++)u.push(p[f].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let c=t.groups;for(let h=0,u=c.length;h<u;h++){let p=c[h];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ah=new Ve,es=new wc,xa=new ls,Rh=new Z,Ns=new Z,Os=new Z,Fs=new Z,rc=new Z,ya=new Z,va=new me,Ma=new me,ba=new me,Ch=new Z,Ph=new Z,Ih=new Z,Sa=new Z,wa=new Z,Ge=class extends on{constructor(t=new Sn,e=new yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,c=s.length;r<c;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,c=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ya.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let u=a[l],p=r[l];u!==0&&(rc.fromBufferAttribute(p,t),c?ya.addScaledVector(rc,u):ya.addScaledVector(rc.sub(e),u))}e.add(ya)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(xa.containsPoint(es.origin)===!1&&(es.intersectSphere(xa,Rh)===null||es.origin.distanceToSquared(Rh)>(t.far-t.near)**2))&&(Ah.copy(r).invert(),es.copy(t.ray).applyMatrix4(Ah),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,r=this.geometry,c=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,f=r.groups,_=r.drawRange;if(a!==null)if(Array.isArray(c))for(let b=0,M=f.length;b<M;b++){let g=f[b],d=c[g.materialIndex],P=Math.max(g.start,_.start),S=Math.min(a.count,Math.min(g.start+g.count,_.start+_.count));for(let F=P,V=S;F<V;F+=3){let B=a.getX(F),C=a.getX(F+1),et=a.getX(F+2);s=Ta(this,d,t,n,h,u,p,B,C,et),s&&(s.faceIndex=Math.floor(F/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let b=Math.max(0,_.start),M=Math.min(a.count,_.start+_.count);for(let g=b,d=M;g<d;g+=3){let P=a.getX(g),S=a.getX(g+1),F=a.getX(g+2);s=Ta(this,c,t,n,h,u,p,P,S,F),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(c))for(let b=0,M=f.length;b<M;b++){let g=f[b],d=c[g.materialIndex],P=Math.max(g.start,_.start),S=Math.min(l.count,Math.min(g.start+g.count,_.start+_.count));for(let F=P,V=S;F<V;F+=3){let B=F,C=F+1,et=F+2;s=Ta(this,d,t,n,h,u,p,B,C,et),s&&(s.faceIndex=Math.floor(F/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let b=Math.max(0,_.start),M=Math.min(l.count,_.start+_.count);for(let g=b,d=M;g<d;g+=3){let P=g,S=g+1,F=g+2;s=Ta(this,c,t,n,h,u,p,P,S,F),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Ed(i,t,e,n,s,r,c,a){let l;if(t.side===dn?l=n.intersectTriangle(c,r,s,!0,a):l=n.intersectTriangle(s,r,c,t.side===zi,a),l===null)return null;wa.copy(a),wa.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(wa);return h<e.near||h>e.far?null:{distance:h,point:wa.clone(),object:i}}function Ta(i,t,e,n,s,r,c,a,l,h){i.getVertexPosition(a,Ns),i.getVertexPosition(l,Os),i.getVertexPosition(h,Fs);let u=Ed(i,t,e,n,Ns,Os,Fs,Sa);if(u){s&&(va.fromBufferAttribute(s,a),Ma.fromBufferAttribute(s,l),ba.fromBufferAttribute(s,h),u.uv=Hs.getInterpolation(Sa,Ns,Os,Fs,va,Ma,ba,new me)),r&&(va.fromBufferAttribute(r,a),Ma.fromBufferAttribute(r,l),ba.fromBufferAttribute(r,h),u.uv1=Hs.getInterpolation(Sa,Ns,Os,Fs,va,Ma,ba,new me),u.uv2=u.uv1),c&&(Ch.fromBufferAttribute(c,a),Ph.fromBufferAttribute(c,l),Ih.fromBufferAttribute(c,h),u.normal=Hs.getInterpolation(Sa,Ns,Os,Fs,Ch,Ph,Ih,new Z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c:h,normal:new Z,materialIndex:0};Hs.getNormal(Ns,Os,Fs,p.normal),u.face=p}return u}var fs=class i extends Sn{constructor(t=1,e=1,n=1,s=1,r=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:c};let a=this;s=Math.floor(s),r=Math.floor(r),c=Math.floor(c);let l=[],h=[],u=[],p=[],f=0,_=0;b("z","y","x",-1,-1,n,e,t,c,r,0),b("z","y","x",1,-1,n,e,-t,c,r,1),b("x","z","y",1,1,t,n,e,s,c,2),b("x","z","y",1,-1,t,n,-e,s,c,3),b("x","y","z",1,-1,t,e,n,s,r,4),b("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Be(h,3)),this.setAttribute("normal",new Be(u,3)),this.setAttribute("uv",new Be(p,2));function b(M,g,d,P,S,F,V,B,C,et,w){let D=F/C,z=V/et,$=F/2,Y=V/2,O=B/2,X=C+1,L=et+1,j=0,ct=0,nt=new Z;for(let W=0;W<L;W++){let ft=W*z-Y;for(let Mt=0;Mt<X;Mt++){let tt=Mt*D-$;nt[M]=tt*P,nt[g]=ft*S,nt[d]=O,h.push(nt.x,nt.y,nt.z),nt[M]=0,nt[g]=0,nt[d]=B>0?1:-1,u.push(nt.x,nt.y,nt.z),p.push(Mt/C),p.push(1-W/et),j+=1}}for(let W=0;W<et;W++)for(let ft=0;ft<C;ft++){let Mt=f+ft+X*W,tt=f+ft+X*(W+1),dt=f+(ft+1)+X*(W+1),bt=f+(ft+1)+X*W;l.push(Mt,tt,bt),l.push(tt,dt,bt),ct+=6}a.addGroup(_,ct,w),_+=ct,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function js(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=js(i[e]);for(let s in n)t[s]=n[s]}return t}function Ad(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xf(i){return i.getRenderTarget()===null?i.outputColorSpace:Ce.workingColorSpace}var Rd={clone:js,merge:mn},Cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vi=class extends hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cd,this.fragmentShader=Pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=Ad(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let c=this.uniforms[s].value;c&&c.isTexture?e.uniforms[s]={type:"t",value:c.toJSON(t).uuid}:c&&c.isColor?e.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?e.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?e.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?e.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?e.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?e.uniforms[s]={type:"m4",value:c.toArray()}:e.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Xa=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_n=class extends Xa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ho*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vc*2*Math.atan(Math.tan(Ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,c){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ho*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,c=this.view;if(this.view!==null&&this.view.enabled){let l=c.fullWidth,h=c.fullHeight;r+=c.offsetX*s/l,e-=c.offsetY*n/h,s*=c.width/l,n*=c.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bs=-90,zs=1,Tc=class extends on{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(Bs,zs,t,e);s.layers=this.layers,this.add(s);let r=new _n(Bs,zs,t,e);r.layers=this.layers,this.add(r);let c=new _n(Bs,zs,t,e);c.layers=this.layers,this.add(c);let a=new _n(Bs,zs,t,e);a.layers=this.layers,this.add(a);let l=new _n(Bs,zs,t,e);l.layers=this.layers,this.add(l);let h=new _n(Bs,zs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,c,a,l]=e;for(let h of e)this.remove(h);if(t===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,c,a,l,h,u]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,c),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(p,f,_),t.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},qa=class extends Zn{constructor(t,e,n,s,r,c,a,l,h,u){t=t!==void 0?t:[],e=e!==void 0?e:$s,super(t,e,n,s,r,c,a,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ec=class extends _i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Sr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===cs?rn:Bn),this.texture=new qa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fs(5,5,5),r=new vi({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Oi});r.uniforms.tEquirect.value=e;let c=new Ge(s,r),a=e.minFilter;return e.minFilter===Tr&&(e.minFilter=Fn),new Tc(1,10,this).update(t,c),e.minFilter=a,c.geometry.dispose(),c.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let c=0;c<6;c++)t.setRenderTarget(this,c),t.clear(e,n,s);t.setRenderTarget(r)}},ac=new Z,Id=new Z,Ld=new ue,pi=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ac.subVectors(n,e).cross(Id.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ac),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ld.getNormalMatrix(t),s=this.coplanarPoint(ac).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new ls,Ea=new Z,Ar=class{constructor(t=new pi,e=new pi,n=new pi,s=new pi,r=new pi,c=new pi){this.planes=[t,e,n,s,r,c]}set(t,e,n,s,r,c){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(c),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mi){let n=this.planes,s=t.elements,r=s[0],c=s[1],a=s[2],l=s[3],h=s[4],u=s[5],p=s[6],f=s[7],_=s[8],b=s[9],M=s[10],g=s[11],d=s[12],P=s[13],S=s[14],F=s[15];if(n[0].setComponents(l-r,f-h,g-_,F-d).normalize(),n[1].setComponents(l+r,f+h,g+_,F+d).normalize(),n[2].setComponents(l+c,f+u,g+b,F+P).normalize(),n[3].setComponents(l-c,f-u,g-b,F-P).normalize(),n[4].setComponents(l-a,f-p,g-M,F-S).normalize(),e===mi)n[5].setComponents(l+a,f+p,g+M,F+S).normalize();else if(e===Fa)n[5].setComponents(a,p,M,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ea.x=s.normal.x>0?t.max.x:t.min.x,Ea.y=s.normal.y>0?t.max.y:t.min.y,Ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yf(){let i=null,t=!1,e=null,n=null;function s(r,c){e(r,c),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Dd(i,t){let e=t.isWebGL2,n=new WeakMap;function s(h,u){let p=h.array,f=h.usage,_=p.byteLength,b=i.createBuffer();i.bindBuffer(u,b),i.bufferData(u,p,f),h.onUploadCallback();let M;if(p instanceof Float32Array)M=i.FLOAT;else if(p instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(e)M=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else M=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)M=i.SHORT;else if(p instanceof Uint32Array)M=i.UNSIGNED_INT;else if(p instanceof Int32Array)M=i.INT;else if(p instanceof Int8Array)M=i.BYTE;else if(p instanceof Uint8Array)M=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)M=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:b,type:M,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:_}}function r(h,u,p){let f=u.array,_=u._updateRange,b=u.updateRanges;if(i.bindBuffer(p,h),_.count===-1&&b.length===0&&i.bufferSubData(p,0,f),b.length!==0){for(let M=0,g=b.length;M<g;M++){let d=b[M];e?i.bufferSubData(p,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):i.bufferSubData(p,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}u.clearUpdateRanges()}_.count!==-1&&(e?i.bufferSubData(p,_.offset*f.BYTES_PER_ELEMENT,f,_.offset,_.count):i.bufferSubData(p,_.offset*f.BYTES_PER_ELEMENT,f.subarray(_.offset,_.offset+_.count)),_.count=-1),u.onUploadCallback()}function c(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let u=n.get(h);u&&(i.deleteBuffer(u.buffer),n.delete(h))}function l(h,u){if(h.isGLBufferAttribute){let f=n.get(h);(!f||f.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let p=n.get(h);if(p===void 0)n.set(h,s(h,u));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,h,u),p.version=h.version}}return{get:c,remove:a,update:l}}var Rr=class i extends Sn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,c=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,u=l+1,p=t/a,f=e/l,_=[],b=[],M=[],g=[];for(let d=0;d<u;d++){let P=d*f-c;for(let S=0;S<h;S++){let F=S*p-r;b.push(F,-P,0),M.push(0,0,1),g.push(S/a),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let P=0;P<a;P++){let S=P+h*d,F=P+h*(d+1),V=P+1+h*(d+1),B=P+1+h*d;_.push(S,F,B),_.push(F,V,B)}this.setIndex(_),this.setAttribute("position",new Be(b,3)),this.setAttribute("normal",new Be(M,3)),this.setAttribute("uv",new Be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ud=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nd=`#ifdef USE_ALPHAHASH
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
#endif`,Od=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kd=`#ifdef USE_AOMAP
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
#endif`,Gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hd=`#ifdef USE_BATCHING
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
#endif`,Vd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Wd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yd=`#ifdef USE_IRIDESCENCE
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
#endif`,$d=`#ifdef USE_BUMPMAP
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
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,ip=`#define PI 3.141592653589793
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
} // validated`,sp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rp=`vec3 transformedNormal = objectNormal;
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
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",fp=`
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
}`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mp=`#ifdef USE_GRADIENTMAP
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
}`,bp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ep=`uniform bool receiveShadow;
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
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lp=`PhysicalMaterial material;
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
#endif`,Dp=`struct PhysicalMaterial {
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
}`,Up=`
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
#endif`,Np=`#if defined( RE_IndirectDiffuse )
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
#endif`,Op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,kp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Gp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wp=`#if defined( USE_POINTS_UV )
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
#endif`,Xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$p=`#ifdef USE_MORPHNORMALS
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
#endif`,Zp=`#ifdef USE_MORPHTARGETS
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
#endif`,Jp=`#ifdef USE_MORPHTARGETS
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
#endif`,Kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nm=`#ifdef USE_NORMALMAP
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
#endif`,im=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,am=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,om=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xm=`float getShadowMask() {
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
}`,ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,Mm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,Sm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Em=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,Rm=`#ifdef USE_TRANSMISSION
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Um=`uniform sampler2D t2D;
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Om=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`#include <common>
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
}`,km=`#if DEPTH_PACKING == 3200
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
}`,Gm=`#define DISTANCE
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
}`,Hm=`#define DISTANCE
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`uniform float scale;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,$m=`uniform vec3 diffuse;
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
}`,Zm=`#define LAMBERT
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
}`,Jm=`#define LAMBERT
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
}`,Km=`#define MATCAP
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
}`,jm=`#define MATCAP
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
}`,Qm=`#define NORMAL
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
}`,t0=`#define NORMAL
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
}`,e0=`#define PHONG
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
}`,n0=`#define PHONG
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
}`,i0=`#define STANDARD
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
}`,s0=`#define STANDARD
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
}`,r0=`#define TOON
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
}`,a0=`#define TOON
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
}`,o0=`uniform float size;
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
}`,c0=`uniform vec3 diffuse;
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
}`,l0=`#include <common>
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
}`,h0=`uniform vec3 color;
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
}`,f0=`uniform float rotation;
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
}`,u0=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Ud,alphahash_pars_fragment:Nd,alphamap_fragment:Od,alphamap_pars_fragment:Fd,alphatest_fragment:Bd,alphatest_pars_fragment:zd,aomap_fragment:kd,aomap_pars_fragment:Gd,batching_pars_vertex:Hd,batching_vertex:Vd,begin_vertex:Wd,beginnormal_vertex:Xd,bsdfs:qd,iridescence_fragment:Yd,bumpmap_pars_fragment:$d,clipping_planes_fragment:Zd,clipping_planes_pars_fragment:Jd,clipping_planes_pars_vertex:Kd,clipping_planes_vertex:jd,color_fragment:Qd,color_pars_fragment:tp,color_pars_vertex:ep,color_vertex:np,common:ip,cube_uv_reflection_fragment:sp,defaultnormal_vertex:rp,displacementmap_pars_vertex:ap,displacementmap_vertex:op,emissivemap_fragment:cp,emissivemap_pars_fragment:lp,colorspace_fragment:hp,colorspace_pars_fragment:fp,envmap_fragment:up,envmap_common_pars_fragment:dp,envmap_pars_fragment:pp,envmap_pars_vertex:mp,envmap_physical_pars_fragment:Ap,envmap_vertex:gp,fog_vertex:_p,fog_pars_vertex:xp,fog_fragment:yp,fog_pars_fragment:vp,gradientmap_pars_fragment:Mp,lightmap_fragment:bp,lightmap_pars_fragment:Sp,lights_lambert_fragment:wp,lights_lambert_pars_fragment:Tp,lights_pars_begin:Ep,lights_toon_fragment:Rp,lights_toon_pars_fragment:Cp,lights_phong_fragment:Pp,lights_phong_pars_fragment:Ip,lights_physical_fragment:Lp,lights_physical_pars_fragment:Dp,lights_fragment_begin:Up,lights_fragment_maps:Np,lights_fragment_end:Op,logdepthbuf_fragment:Fp,logdepthbuf_pars_fragment:Bp,logdepthbuf_pars_vertex:zp,logdepthbuf_vertex:kp,map_fragment:Gp,map_pars_fragment:Hp,map_particle_fragment:Vp,map_particle_pars_fragment:Wp,metalnessmap_fragment:Xp,metalnessmap_pars_fragment:qp,morphcolor_vertex:Yp,morphnormal_vertex:$p,morphtarget_pars_vertex:Zp,morphtarget_vertex:Jp,normal_fragment_begin:Kp,normal_fragment_maps:jp,normal_pars_fragment:Qp,normal_pars_vertex:tm,normal_vertex:em,normalmap_pars_fragment:nm,clearcoat_normal_fragment_begin:im,clearcoat_normal_fragment_maps:sm,clearcoat_pars_fragment:rm,iridescence_pars_fragment:am,opaque_fragment:om,packing:cm,premultiplied_alpha_fragment:lm,project_vertex:hm,dithering_fragment:fm,dithering_pars_fragment:um,roughnessmap_fragment:dm,roughnessmap_pars_fragment:pm,shadowmap_pars_fragment:mm,shadowmap_pars_vertex:gm,shadowmap_vertex:_m,shadowmask_pars_fragment:xm,skinbase_vertex:ym,skinning_pars_vertex:vm,skinning_vertex:Mm,skinnormal_vertex:bm,specularmap_fragment:Sm,specularmap_pars_fragment:wm,tonemapping_fragment:Tm,tonemapping_pars_fragment:Em,transmission_fragment:Am,transmission_pars_fragment:Rm,uv_pars_fragment:Cm,uv_pars_vertex:Pm,uv_vertex:Im,worldpos_vertex:Lm,background_vert:Dm,background_frag:Um,backgroundCube_vert:Nm,backgroundCube_frag:Om,cube_vert:Fm,cube_frag:Bm,depth_vert:zm,depth_frag:km,distanceRGBA_vert:Gm,distanceRGBA_frag:Hm,equirect_vert:Vm,equirect_frag:Wm,linedashed_vert:Xm,linedashed_frag:qm,meshbasic_vert:Ym,meshbasic_frag:$m,meshlambert_vert:Zm,meshlambert_frag:Jm,meshmatcap_vert:Km,meshmatcap_frag:jm,meshnormal_vert:Qm,meshnormal_frag:t0,meshphong_vert:e0,meshphong_frag:n0,meshphysical_vert:i0,meshphysical_frag:s0,meshtoon_vert:r0,meshtoon_frag:a0,points_vert:o0,points_frag:c0,shadow_vert:l0,shadow_frag:h0,sprite_vert:f0,sprite_frag:u0},At={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},ni={basic:{uniforms:mn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:mn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new de(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:mn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:mn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:mn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new de(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:mn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:mn([At.points,At.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:mn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:mn([At.common,At.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:mn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:mn([At.sprite,At.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:mn([At.common,At.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:mn([At.lights,At.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};ni.physical={uniforms:mn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Aa={r:0,b:0,g:0};function d0(i,t,e,n,s,r,c){let a=new de(0),l=r===!0?0:1,h,u,p=null,f=0,_=null;function b(g,d){let P=!1,S=d.isScene===!0?d.background:null;S&&S.isTexture&&(S=(d.backgroundBlurriness>0?e:t).get(S)),S===null?M(a,l):S&&S.isColor&&(M(S,1),P=!0);let F=i.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,c):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,c),(i.autoClear||P)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),S&&(S.isCubeTexture||S.mapping===no)?(u===void 0&&(u=new Ge(new fs(1,1,1),new vi({name:"BackgroundCubeMaterial",uniforms:js(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(V,B,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,u.material.toneMapped=Ce.getTransfer(S.colorSpace)!==Fe,(p!==S||f!==S.version||_!==i.toneMapping)&&(u.material.needsUpdate=!0,p=S,f=S.version,_=i.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(h===void 0&&(h=new Ge(new Rr(2,2),new vi({name:"BackgroundMaterial",uniforms:js(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=S,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=Ce.getTransfer(S.colorSpace)!==Fe,S.matrixAutoUpdate===!0&&S.updateMatrix(),h.material.uniforms.uvTransform.value.copy(S.matrix),(p!==S||f!==S.version||_!==i.toneMapping)&&(h.material.needsUpdate=!0,p=S,f=S.version,_=i.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null))}function M(g,d){g.getRGB(Aa,xf(i)),n.buffers.color.setClear(Aa.r,Aa.g,Aa.b,d,c)}return{getClearColor:function(){return a},setClearColor:function(g,d=1){a.set(g),l=d,M(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,M(a,l)},render:b}}function p0(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),c=n.isWebGL2||r!==null,a={},l=g(null),h=l,u=!1;function p(O,X,L,j,ct){let nt=!1;if(c){let W=M(j,L,X);h!==W&&(h=W,_(h.object)),nt=d(O,j,L,ct),nt&&P(O,j,L,ct)}else{let W=X.wireframe===!0;(h.geometry!==j.id||h.program!==L.id||h.wireframe!==W)&&(h.geometry=j.id,h.program=L.id,h.wireframe=W,nt=!0)}ct!==null&&e.update(ct,i.ELEMENT_ARRAY_BUFFER),(nt||u)&&(u=!1,et(O,X,L,j),ct!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ct).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function _(O){return n.isWebGL2?i.bindVertexArray(O):r.bindVertexArrayOES(O)}function b(O){return n.isWebGL2?i.deleteVertexArray(O):r.deleteVertexArrayOES(O)}function M(O,X,L){let j=L.wireframe===!0,ct=a[O.id];ct===void 0&&(ct={},a[O.id]=ct);let nt=ct[X.id];nt===void 0&&(nt={},ct[X.id]=nt);let W=nt[j];return W===void 0&&(W=g(f()),nt[j]=W),W}function g(O){let X=[],L=[],j=[];for(let ct=0;ct<s;ct++)X[ct]=0,L[ct]=0,j[ct]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:L,attributeDivisors:j,object:O,attributes:{},index:null}}function d(O,X,L,j){let ct=h.attributes,nt=X.attributes,W=0,ft=L.getAttributes();for(let Mt in ft)if(ft[Mt].location>=0){let dt=ct[Mt],bt=nt[Mt];if(bt===void 0&&(Mt==="instanceMatrix"&&O.instanceMatrix&&(bt=O.instanceMatrix),Mt==="instanceColor"&&O.instanceColor&&(bt=O.instanceColor)),dt===void 0||dt.attribute!==bt||bt&&dt.data!==bt.data)return!0;W++}return h.attributesNum!==W||h.index!==j}function P(O,X,L,j){let ct={},nt=X.attributes,W=0,ft=L.getAttributes();for(let Mt in ft)if(ft[Mt].location>=0){let dt=nt[Mt];dt===void 0&&(Mt==="instanceMatrix"&&O.instanceMatrix&&(dt=O.instanceMatrix),Mt==="instanceColor"&&O.instanceColor&&(dt=O.instanceColor));let bt={};bt.attribute=dt,dt&&dt.data&&(bt.data=dt.data),ct[Mt]=bt,W++}h.attributes=ct,h.attributesNum=W,h.index=j}function S(){let O=h.newAttributes;for(let X=0,L=O.length;X<L;X++)O[X]=0}function F(O){V(O,0)}function V(O,X){let L=h.newAttributes,j=h.enabledAttributes,ct=h.attributeDivisors;L[O]=1,j[O]===0&&(i.enableVertexAttribArray(O),j[O]=1),ct[O]!==X&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](O,X),ct[O]=X)}function B(){let O=h.newAttributes,X=h.enabledAttributes;for(let L=0,j=X.length;L<j;L++)X[L]!==O[L]&&(i.disableVertexAttribArray(L),X[L]=0)}function C(O,X,L,j,ct,nt,W){W===!0?i.vertexAttribIPointer(O,X,L,ct,nt):i.vertexAttribPointer(O,X,L,j,ct,nt)}function et(O,X,L,j){if(n.isWebGL2===!1&&(O.isInstancedMesh||j.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;S();let ct=j.attributes,nt=L.getAttributes(),W=X.defaultAttributeValues;for(let ft in nt){let Mt=nt[ft];if(Mt.location>=0){let tt=ct[ft];if(tt===void 0&&(ft==="instanceMatrix"&&O.instanceMatrix&&(tt=O.instanceMatrix),ft==="instanceColor"&&O.instanceColor&&(tt=O.instanceColor)),tt!==void 0){let dt=tt.normalized,bt=tt.itemSize,Lt=e.get(tt);if(Lt===void 0)continue;let Nt=Lt.buffer,ne=Lt.type,ie=Lt.bytesPerElement,Yt=n.isWebGL2===!0&&(ne===i.INT||ne===i.UNSIGNED_INT||tt.gpuType===af);if(tt.isInterleavedBufferAttribute){let ge=tt.data,rt=ge.stride,Qe=tt.offset;if(ge.isInstancedInterleavedBuffer){for(let Wt=0;Wt<Mt.locationSize;Wt++)V(Mt.location+Wt,ge.meshPerAttribute);O.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Wt=0;Wt<Mt.locationSize;Wt++)F(Mt.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let Wt=0;Wt<Mt.locationSize;Wt++)C(Mt.location+Wt,bt/Mt.locationSize,ne,dt,rt*ie,(Qe+bt/Mt.locationSize*Wt)*ie,Yt)}else{if(tt.isInstancedBufferAttribute){for(let ge=0;ge<Mt.locationSize;ge++)V(Mt.location+ge,tt.meshPerAttribute);O.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ge=0;ge<Mt.locationSize;ge++)F(Mt.location+ge);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let ge=0;ge<Mt.locationSize;ge++)C(Mt.location+ge,bt/Mt.locationSize,ne,dt,bt*ie,bt/Mt.locationSize*ge*ie,Yt)}}else if(W!==void 0){let dt=W[ft];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(Mt.location,dt);break;case 3:i.vertexAttrib3fv(Mt.location,dt);break;case 4:i.vertexAttrib4fv(Mt.location,dt);break;default:i.vertexAttrib1fv(Mt.location,dt)}}}}B()}function w(){$();for(let O in a){let X=a[O];for(let L in X){let j=X[L];for(let ct in j)b(j[ct].object),delete j[ct];delete X[L]}delete a[O]}}function D(O){if(a[O.id]===void 0)return;let X=a[O.id];for(let L in X){let j=X[L];for(let ct in j)b(j[ct].object),delete j[ct];delete X[L]}delete a[O.id]}function z(O){for(let X in a){let L=a[X];if(L[O.id]===void 0)continue;let j=L[O.id];for(let ct in j)b(j[ct].object),delete j[ct];delete L[O.id]}}function $(){Y(),u=!0,h!==l&&(h=l,_(h.object))}function Y(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:p,reset:$,resetDefaultState:Y,dispose:w,releaseStatesOfGeometry:D,releaseStatesOfProgram:z,initAttributes:S,enableAttribute:F,disableUnusedAttributes:B}}function m0(i,t,e,n){let s=n.isWebGL2,r;function c(u){r=u}function a(u,p){i.drawArrays(r,u,p),e.update(p,r,1)}function l(u,p,f){if(f===0)return;let _,b;if(s)_=i,b="drawArraysInstanced";else if(_=t.get("ANGLE_instanced_arrays"),b="drawArraysInstancedANGLE",_===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}_[b](r,u,p,f),e.update(p,r,f)}function h(u,p,f){if(f===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let b=0;b<f;b++)this.render(u[b],p[b]);else{_.multiDrawArraysWEBGL(r,u,0,p,0,f);let b=0;for(let M=0;M<f;M++)b+=p[M];e.update(b,r,1)}}this.setMode=c,this.render=a,this.renderInstances=l,this.renderMultiDraw=h}function g0(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let h=c||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),b=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),M=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),P=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=f>0,F=c||t.has("OES_texture_float"),V=S&&F,B=c?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:c,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:_,maxCubemapSize:b,maxAttributes:M,maxVertexUniforms:g,maxVaryings:d,maxFragmentUniforms:P,vertexTextures:S,floatFragmentTextures:F,floatVertexTextures:V,maxSamples:B}}function _0(i){let t=this,e=null,n=0,s=!1,r=!1,c=new pi,a=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let _=p.length!==0||f||n!==0||s;return s=f,n=p.length,_},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=u(p,f,0)},this.setState=function(p,f,_){let b=p.clippingPlanes,M=p.clipIntersection,g=p.clipShadows,d=i.get(p);if(!s||b===null||b.length===0||r&&!g)r?u(null):h();else{let P=r?0:n,S=P*4,F=d.clippingState||null;l.value=F,F=u(b,f,S,_);for(let V=0;V!==S;++V)F[V]=e[V];d.clippingState=F,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=P}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(p,f,_,b){let M=p!==null?p.length:0,g=null;if(M!==0){if(g=l.value,b!==!0||g===null){let d=_+M*4,P=f.matrixWorldInverse;a.getNormalMatrix(P),(g===null||g.length<d)&&(g=new Float32Array(d));for(let S=0,F=_;S!==M;++S,F+=4)c.copy(p[S]).applyMatrix4(P,a),c.normal.toArray(g,F),g[F+3]=c.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}function x0(i){let t=new WeakMap;function e(c,a){return a===mc?c.mapping=$s:a===gc&&(c.mapping=Zs),c}function n(c){if(c&&c.isTexture){let a=c.mapping;if(a===mc||a===gc)if(t.has(c)){let l=t.get(c).texture;return e(l,c.mapping)}else{let l=c.image;if(l&&l.height>0){let h=new Ec(l.height/2);return h.fromEquirectangularTexture(i,c),t.set(c,h),c.addEventListener("dispose",s),e(h.texture,c.mapping)}else return null}}return c}function s(c){let a=c.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ya=class extends Xa{constructor(t=-1,e=1,n=1,s=-1,r=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=c,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,c=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,c=r+h*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,c,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vs=4,Lh=[.125,.215,.35,.446,.526,.582],rs=20,oc=new Ya,Dh=new de,cc=null,lc=0,hc=0,is=(1+Math.sqrt(5))/2,ks=1/is,Uh=[new Z(1,1,1),new Z(-1,1,1),new Z(1,1,-1),new Z(-1,1,-1),new Z(0,is,ks),new Z(0,is,-ks),new Z(ks,0,is),new Z(-ks,0,is),new Z(is,ks,0),new Z(-is,ks,0)],$a=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){cc=this._renderer.getRenderTarget(),lc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Oh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(cc,lc,hc),t.scissorTest=!1,Ra(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$s||t.mapping===Zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),cc=this._renderer.getRenderTarget(),lc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:Er,format:$n,colorSpace:gi,depthBuffer:!1},s=Nh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=y0(r)),this._blurMaterial=v0(r,t,e)}return s}_compileMaterial(t){let e=new Ge(this._lodPlanes[0],t);this._renderer.compile(e,oc)}_sceneToCubeUV(t,e,n,s){let a=new _n(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,f=u.toneMapping;u.getClearColor(Dh),u.toneMapping=Fi,u.autoClear=!1;let _=new yi({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),b=new Ge(new fs,_),M=!1,g=t.background;g?g.isColor&&(_.color.copy(g),t.background=null,M=!0):(_.color.copy(Dh),M=!0);for(let d=0;d<6;d++){let P=d%3;P===0?(a.up.set(0,l[d],0),a.lookAt(h[d],0,0)):P===1?(a.up.set(0,0,l[d]),a.lookAt(0,h[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,h[d]));let S=this._cubeSize;Ra(s,P*S,d>2?S:0,S,S),u.setRenderTarget(s),M&&u.render(b,a),u.render(t,a)}b.geometry.dispose(),b.material.dispose(),u.toneMapping=f,u.autoClear=p,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===$s||t.mapping===Zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Oh());let r=s?this._cubemapMaterial:this._equirectMaterial,c=new Ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ra(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(c,oc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),c=Uh[(s-1)%Uh.length];this._blur(t,s-1,s,r,c)}e.autoClear=n}_blur(t,e,n,s,r){let c=this._pingPongRenderTarget;this._halfBlur(t,c,e,n,s,"latitudinal",r),this._halfBlur(c,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,c,a){let l=this._renderer,h=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,p=new Ge(this._lodPlanes[s],h),f=h.uniforms,_=this._sizeLods[n]-1,b=isFinite(r)?Math.PI/(2*_):2*Math.PI/(2*rs-1),M=r/b,g=isFinite(r)?1+Math.floor(u*M):rs;g>rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${rs}`);let d=[],P=0;for(let C=0;C<rs;++C){let et=C/M,w=Math.exp(-et*et/2);d.push(w),C===0?P+=w:C<g&&(P+=2*w)}for(let C=0;C<d.length;C++)d[C]=d[C]/P;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=c==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=b,f.mipInt.value=S-n;let F=this._sizeLods[s],V=3*F*(s>S-Vs?s-S+Vs:0),B=4*(this._cubeSize-F);Ra(e,V,B,3*F,2*F),l.setRenderTarget(e),l.render(p,oc)}};function y0(i){let t=[],e=[],n=[],s=i,r=i-Vs+1+Lh.length;for(let c=0;c<r;c++){let a=Math.pow(2,s);e.push(a);let l=1/a;c>i-Vs?l=Lh[c-i+Vs-1]:c===0&&(l=0),n.push(l);let h=1/(a-2),u=-h,p=1+h,f=[u,u,p,u,p,p,u,u,p,p,u,p],_=6,b=6,M=3,g=2,d=1,P=new Float32Array(M*b*_),S=new Float32Array(g*b*_),F=new Float32Array(d*b*_);for(let B=0;B<_;B++){let C=B%3*2/3-1,et=B>2?0:-1,w=[C,et,0,C+2/3,et,0,C+2/3,et+1,0,C,et,0,C+2/3,et+1,0,C,et+1,0];P.set(w,M*b*B),S.set(f,g*b*B);let D=[B,B,B,B,B,B];F.set(D,d*b*B)}let V=new Sn;V.setAttribute("position",new an(P,M)),V.setAttribute("uv",new an(S,g)),V.setAttribute("faceIndex",new an(F,d)),t.push(V),s>Vs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Nh(i,t,e){let n=new _i(i,t,e);return n.texture.mapping=no,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ra(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function v0(i,t,e){let n=new Float32Array(rs),s=new Z(0,1,0);return new vi({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:el(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Oh(){return new vi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:el(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Fh(){return new vi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:el(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function el(){return`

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
	`}function M0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,h=l===mc||l===gc,u=l===$s||l===Zs;if(h||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let p=t.get(a);return e===null&&(e=new $a(i)),p=h?e.fromEquirectangular(a,p):e.fromCubemap(a,p),t.set(a,p),p.texture}else{if(t.has(a))return t.get(a).texture;{let p=a.image;if(h&&p&&p.height>0||u&&p&&s(p)){e===null&&(e=new $a(i));let f=h?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let l=0,h=6;for(let u=0;u<h;u++)a[u]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function c(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:c}}function b0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function S0(i,t,e,n){let s={},r=new WeakMap;function c(p){let f=p.target;f.index!==null&&t.remove(f.index);for(let b in f.attributes)t.remove(f.attributes[b]);for(let b in f.morphAttributes){let M=f.morphAttributes[b];for(let g=0,d=M.length;g<d;g++)t.remove(M[g])}f.removeEventListener("dispose",c),delete s[f.id];let _=r.get(f);_&&(t.remove(_),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(p,f){return s[f.id]===!0||(f.addEventListener("dispose",c),s[f.id]=!0,e.memory.geometries++),f}function l(p){let f=p.attributes;for(let b in f)t.update(f[b],i.ARRAY_BUFFER);let _=p.morphAttributes;for(let b in _){let M=_[b];for(let g=0,d=M.length;g<d;g++)t.update(M[g],i.ARRAY_BUFFER)}}function h(p){let f=[],_=p.index,b=p.attributes.position,M=0;if(_!==null){let P=_.array;M=_.version;for(let S=0,F=P.length;S<F;S+=3){let V=P[S+0],B=P[S+1],C=P[S+2];f.push(V,B,B,C,C,V)}}else if(b!==void 0){let P=b.array;M=b.version;for(let S=0,F=P.length/3-1;S<F;S+=3){let V=S+0,B=S+1,C=S+2;f.push(V,B,B,C,C,V)}}else return;let g=new(gf(f)?Wa:Va)(f,1);g.version=M;let d=r.get(p);d&&t.remove(d),r.set(p,g)}function u(p){let f=r.get(p);if(f){let _=p.index;_!==null&&f.version<_.version&&h(p)}else h(p);return r.get(p)}return{get:a,update:l,getWireframeAttribute:u}}function w0(i,t,e,n){let s=n.isWebGL2,r;function c(_){r=_}let a,l;function h(_){a=_.type,l=_.bytesPerElement}function u(_,b){i.drawElements(r,b,a,_*l),e.update(b,r,1)}function p(_,b,M){if(M===0)return;let g,d;if(s)g=i,d="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[d](r,b,a,_*l,M),e.update(b,r,M)}function f(_,b,M){if(M===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<M;d++)this.render(_[d]/l,b[d]);else{g.multiDrawElementsWEBGL(r,b,0,a,_,0,M);let d=0;for(let P=0;P<M;P++)d+=b[P];e.update(d,r,1)}}this.setMode=c,this.setIndex=h,this.render=u,this.renderInstances=p,this.renderMultiDraw=f}function T0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,c,a){switch(e.calls++,c){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function E0(i,t){return i[0]-t[0]}function A0(i,t){return Math.abs(t[1])-Math.abs(i[1])}function R0(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,c=new je,a=[];for(let h=0;h<8;h++)a[h]=[h,0];function l(h,u,p){let f=h.morphTargetInfluences;if(t.isWebGL2===!0){let _=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,b=_!==void 0?_.length:0,M=r.get(u);if(M===void 0||M.count!==b){let O=function(){$.dispose(),r.delete(u),u.removeEventListener("dispose",O)};M!==void 0&&M.texture.dispose();let P=u.morphAttributes.position!==void 0,S=u.morphAttributes.normal!==void 0,F=u.morphAttributes.color!==void 0,V=u.morphAttributes.position||[],B=u.morphAttributes.normal||[],C=u.morphAttributes.color||[],et=0;P===!0&&(et=1),S===!0&&(et=2),F===!0&&(et=3);let w=u.attributes.position.count*et,D=1;w>t.maxTextureSize&&(D=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let z=new Float32Array(w*D*4*b),$=new Ga(z,w,D,b);$.type=Ni,$.needsUpdate=!0;let Y=et*4;for(let X=0;X<b;X++){let L=V[X],j=B[X],ct=C[X],nt=w*D*4*X;for(let W=0;W<L.count;W++){let ft=W*Y;P===!0&&(c.fromBufferAttribute(L,W),z[nt+ft+0]=c.x,z[nt+ft+1]=c.y,z[nt+ft+2]=c.z,z[nt+ft+3]=0),S===!0&&(c.fromBufferAttribute(j,W),z[nt+ft+4]=c.x,z[nt+ft+5]=c.y,z[nt+ft+6]=c.z,z[nt+ft+7]=0),F===!0&&(c.fromBufferAttribute(ct,W),z[nt+ft+8]=c.x,z[nt+ft+9]=c.y,z[nt+ft+10]=c.z,z[nt+ft+11]=ct.itemSize===4?c.w:1)}}M={count:b,texture:$,size:new me(w,D)},r.set(u,M),u.addEventListener("dispose",O)}let g=0;for(let P=0;P<f.length;P++)g+=f[P];let d=u.morphTargetsRelative?1:1-g;p.getUniforms().setValue(i,"morphTargetBaseInfluence",d),p.getUniforms().setValue(i,"morphTargetInfluences",f),p.getUniforms().setValue(i,"morphTargetsTexture",M.texture,e),p.getUniforms().setValue(i,"morphTargetsTextureSize",M.size)}else{let _=f===void 0?0:f.length,b=n[u.id];if(b===void 0||b.length!==_){b=[];for(let S=0;S<_;S++)b[S]=[S,0];n[u.id]=b}for(let S=0;S<_;S++){let F=b[S];F[0]=S,F[1]=f[S]}b.sort(A0);for(let S=0;S<8;S++)S<_&&b[S][1]?(a[S][0]=b[S][0],a[S][1]=b[S][1]):(a[S][0]=Number.MAX_SAFE_INTEGER,a[S][1]=0);a.sort(E0);let M=u.morphAttributes.position,g=u.morphAttributes.normal,d=0;for(let S=0;S<8;S++){let F=a[S],V=F[0],B=F[1];V!==Number.MAX_SAFE_INTEGER&&B?(M&&u.getAttribute("morphTarget"+S)!==M[V]&&u.setAttribute("morphTarget"+S,M[V]),g&&u.getAttribute("morphNormal"+S)!==g[V]&&u.setAttribute("morphNormal"+S,g[V]),s[S]=B,d+=B):(M&&u.hasAttribute("morphTarget"+S)===!0&&u.deleteAttribute("morphTarget"+S),g&&u.hasAttribute("morphNormal"+S)===!0&&u.deleteAttribute("morphNormal"+S),s[S]=0)}let P=u.morphTargetsRelative?1:1-d;p.getUniforms().setValue(i,"morphTargetBaseInfluence",P),p.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function C0(i,t,e,n){let s=new WeakMap;function r(l){let h=n.render.frame,u=l.geometry,p=t.get(l,u);if(s.get(p)!==h&&(t.update(p),s.set(p,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return p}function c(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:c}}var Za=class extends Zn{constructor(t,e,n,s,r,c,a,l,h,u){if(u=u!==void 0?u:os,u!==os&&u!==Js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===os&&(n=Ui),n===void 0&&u===Js&&(n=as),super(null,s,r,c,a,l,u,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:gn,this.minFilter=l!==void 0?l:gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},vf=new Zn,Mf=new Za(1,1);Mf.compareFunction=mf;var bf=new Ga,Sf=new Sc,wf=new qa,Bh=[],zh=[],kh=new Float32Array(16),Gh=new Float32Array(9),Hh=new Float32Array(4);function nr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bh[s];if(r===void 0&&(r=new Float32Array(s),Bh[s]=r),t!==0){n.toArray(r,0);for(let c=1,a=0;c!==t;++c)a+=e,i[c].toArray(r,a)}return r}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function so(i,t){let e=zh[t];e===void 0&&(e=new Int32Array(t),zh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function P0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function I0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function L0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function D0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function U0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Hh.set(n),i.uniformMatrix2fv(this.addr,!1,Hh),Je(e,n)}}function N0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Gh.set(n),i.uniformMatrix3fv(this.addr,!1,Gh),Je(e,n)}}function O0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;kh.set(n),i.uniformMatrix4fv(this.addr,!1,kh),Je(e,n)}}function F0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function B0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function k0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function G0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function H0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function V0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function W0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function X0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Mf:vf;e.setTexture2D(t||r,s)}function q0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Sf,s)}function Y0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||wf,s)}function $0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bf,s)}function Z0(i){switch(i){case 5126:return P0;case 35664:return I0;case 35665:return L0;case 35666:return D0;case 35674:return U0;case 35675:return N0;case 35676:return O0;case 5124:case 35670:return F0;case 35667:case 35671:return B0;case 35668:case 35672:return z0;case 35669:case 35673:return k0;case 5125:return G0;case 36294:return H0;case 36295:return V0;case 36296:return W0;case 35678:case 36198:case 36298:case 36306:case 35682:return X0;case 35679:case 36299:case 36307:return q0;case 35680:case 36300:case 36308:case 36293:return Y0;case 36289:case 36303:case 36311:case 36292:return $0}}function J0(i,t){i.uniform1fv(this.addr,t)}function K0(i,t){let e=nr(t,this.size,2);i.uniform2fv(this.addr,e)}function j0(i,t){let e=nr(t,this.size,3);i.uniform3fv(this.addr,e)}function Q0(i,t){let e=nr(t,this.size,4);i.uniform4fv(this.addr,e)}function tg(i,t){let e=nr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function eg(i,t){let e=nr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ng(i,t){let e=nr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ig(i,t){i.uniform1iv(this.addr,t)}function sg(i,t){i.uniform2iv(this.addr,t)}function rg(i,t){i.uniform3iv(this.addr,t)}function ag(i,t){i.uniform4iv(this.addr,t)}function og(i,t){i.uniform1uiv(this.addr,t)}function cg(i,t){i.uniform2uiv(this.addr,t)}function lg(i,t){i.uniform3uiv(this.addr,t)}function hg(i,t){i.uniform4uiv(this.addr,t)}function fg(i,t,e){let n=this.cache,s=t.length,r=so(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let c=0;c!==s;++c)e.setTexture2D(t[c]||vf,r[c])}function ug(i,t,e){let n=this.cache,s=t.length,r=so(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let c=0;c!==s;++c)e.setTexture3D(t[c]||Sf,r[c])}function dg(i,t,e){let n=this.cache,s=t.length,r=so(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let c=0;c!==s;++c)e.setTextureCube(t[c]||wf,r[c])}function pg(i,t,e){let n=this.cache,s=t.length,r=so(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let c=0;c!==s;++c)e.setTexture2DArray(t[c]||bf,r[c])}function mg(i){switch(i){case 5126:return J0;case 35664:return K0;case 35665:return j0;case 35666:return Q0;case 35674:return tg;case 35675:return eg;case 35676:return ng;case 5124:case 35670:return ig;case 35667:case 35671:return sg;case 35668:case 35672:return rg;case 35669:case 35673:return ag;case 5125:return og;case 36294:return cg;case 36295:return lg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return pg}}var Ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Z0(e.type)}},Rc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mg(e.type)}},Cc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,c=s.length;r!==c;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},fc=/(\w+)(\])?(\[|\.)?/g;function Vh(i,t){i.seq.push(t),i.map[t.id]=t}function gg(i,t,e){let n=i.name,s=n.length;for(fc.lastIndex=0;;){let r=fc.exec(n),c=fc.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&c+2===s){Vh(e,h===void 0?new Ac(a,i,t):new Rc(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new Cc(a),Vh(e,p)),e=p}}}var Ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),c=t.getUniformLocation(e,r.name);gg(r,c,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,c=e.length;r!==c;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let c=t[s];c.id in e&&n.push(c)}return n}};function Wh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var _g=37297,xg=0;function yg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let c=s;c<r;c++){let a=c+1;n.push(`${a===t?">":" "} ${a}: ${e[c]}`)}return n.join(`
`)}function vg(i){let t=Ce.getPrimaries(Ce.workingColorSpace),e=Ce.getPrimaries(i),n;switch(t===e?n="":t===Oa&&e===Na?n="LinearDisplayP3ToLinearSRGB":t===Na&&e===Oa&&(n="LinearSRGBToLinearDisplayP3"),i){case gi:case io:return[n,"LinearTransferOETF"];case rn:case tl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Xh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let c=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+yg(i.getShaderSource(t),c)}else return s}function Mg(i,t){let e=vg(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function bg(i,t){let e;switch(t){case ku:e="Linear";break;case Gu:e="Reinhard";break;case Hu:e="OptimizedCineon";break;case Vu:e="ACESFilmic";break;case Xu:e="AgX";break;case Wu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Sg(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ws).join(`
`)}function wg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ws).join(`
`)}function Tg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Eg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),c=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[c]={type:r.type,location:i.getAttribLocation(t,c),locationSize:a}}return e}function Ws(i){return i!==""}function qh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pc(i){return i.replace(Ag,Cg)}var Rg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Cg(i,t){let e=he[t];if(e===void 0){let n=Rg.get(t);if(n!==void 0)e=he[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Pc(e)}var Pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $h(i){return i.replace(Pg,Ig)}function Ig(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zh(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Lg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===sf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function Dg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $s:case Zs:t="ENVMAP_TYPE_CUBE";break;case no:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ug(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Zs&&(t="ENVMAP_MODE_REFRACTION"),t}function Ng(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case jc:t="ENVMAP_BLENDING_MULTIPLY";break;case Bu:t="ENVMAP_BLENDING_MIX";break;case zu:t="ENVMAP_BLENDING_ADD";break}return t}function Og(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Fg(i,t,e,n){let s=i.getContext(),r=e.defines,c=e.vertexShader,a=e.fragmentShader,l=Lg(e),h=Dg(e),u=Ug(e),p=Ng(e),f=Og(e),_=e.isWebGL2?"":Sg(e),b=wg(e),M=Tg(r),g=s.createProgram(),d,P,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(Ws).join(`
`),d.length>0&&(d+=`
`),P=[_,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(Ws).join(`
`),P.length>0&&(P+=`
`)):(d=[Zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),P=[_,Zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?he.tonemapping_pars_fragment:"",e.toneMapping!==Fi?bg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Mg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ws).join(`
`)),c=Pc(c),c=qh(c,e),c=Yh(c,e),a=Pc(a),a=qh(a,e),a=Yh(a,e),c=$h(c),a=$h(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,d=[b,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,P=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+P);let F=S+d+c,V=S+P+a,B=Wh(s,s.VERTEX_SHADER,F),C=Wh(s,s.FRAGMENT_SHADER,V);s.attachShader(g,B),s.attachShader(g,C),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function et($){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(g).trim(),O=s.getShaderInfoLog(B).trim(),X=s.getShaderInfoLog(C).trim(),L=!0,j=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,B,C);else{let ct=Xh(s,B,"vertex"),nt=Xh(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+Y+`
`+ct+`
`+nt)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(O===""||X==="")&&(j=!1);j&&($.diagnostics={runnable:L,programLog:Y,vertexShader:{log:O,prefix:d},fragmentShader:{log:X,prefix:P}})}s.deleteShader(B),s.deleteShader(C),w=new Ys(s,g),D=Eg(s,g)}let w;this.getUniforms=function(){return w===void 0&&et(this),w};let D;this.getAttributes=function(){return D===void 0&&et(this),D};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(g,_g)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=B,this.fragmentShader=C,this}var Bg=0,Ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),c=this._getShaderCacheForMaterial(t);return c.has(s)===!1&&(c.add(s),s.usedTimes++),c.has(r)===!1&&(c.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Lc(t),e.set(t,n)),n}},Lc=class{constructor(t){this.id=Bg++,this.code=t,this.usedTimes=0}};function zg(i,t,e,n,s,r,c){let a=new Ha,l=new Ic,h=[],u=s.isWebGL2,p=s.logarithmicDepthBuffer,f=s.vertexTextures,_=s.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(w){return w===0?"uv":`uv${w}`}function g(w,D,z,$,Y){let O=$.fog,X=Y.geometry,L=w.isMeshStandardMaterial?$.environment:null,j=(w.isMeshStandardMaterial?e:t).get(w.envMap||L),ct=j&&j.mapping===no?j.image.height:null,nt=b[w.type];w.precision!==null&&(_=s.getMaxPrecision(w.precision),_!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",_,"instead."));let W=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ft=W!==void 0?W.length:0,Mt=0;X.morphAttributes.position!==void 0&&(Mt=1),X.morphAttributes.normal!==void 0&&(Mt=2),X.morphAttributes.color!==void 0&&(Mt=3);let tt,dt,bt,Lt;if(nt){let tn=ni[nt];tt=tn.vertexShader,dt=tn.fragmentShader}else tt=w.vertexShader,dt=w.fragmentShader,l.update(w),bt=l.getVertexShaderID(w),Lt=l.getFragmentShaderID(w);let Nt=i.getRenderTarget(),ne=Y.isInstancedMesh===!0,ie=Y.isBatchedMesh===!0,Yt=!!w.map,ge=!!w.matcap,rt=!!j,Qe=!!w.aoMap,Wt=!!w.lightMap,Qt=!!w.bumpMap,Bt=!!w.normalMap,Ue=!!w.displacementMap,ae=!!w.emissiveMap,U=!!w.metalnessMap,E=!!w.roughnessMap,st=w.anisotropy>0,yt=w.clearcoat>0,gt=w.iridescence>0,vt=w.sheen>0,zt=w.transmission>0,St=st&&!!w.anisotropyMap,Dt=yt&&!!w.clearcoatMap,Ht=yt&&!!w.clearcoatNormalMap,Jt=yt&&!!w.clearcoatRoughnessMap,_t=gt&&!!w.iridescenceMap,Me=gt&&!!w.iridescenceThicknessMap,ce=vt&&!!w.sheenColorMap,$t=vt&&!!w.sheenRoughnessMap,kt=!!w.specularMap,Tt=!!w.specularColorMap,re=!!w.specularIntensityMap,be=zt&&!!w.transmissionMap,ze=zt&&!!w.thicknessMap,le=!!w.gradientMap,Et=!!w.alphaMap,q=w.alphaTest>0,Pt=!!w.alphaHash,It=!!w.extensions,Zt=!!X.attributes.uv1,Xt=!!X.attributes.uv2,Te=!!X.attributes.uv3,Ee=Fi;return w.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(Ee=i.toneMapping),{isWebGL2:u,shaderID:nt,shaderType:w.type,shaderName:w.name,vertexShader:tt,fragmentShader:dt,defines:w.defines,customVertexShaderID:bt,customFragmentShaderID:Lt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:_,batching:ie,instancing:ne,instancingColor:ne&&Y.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Nt===null?i.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:gi,map:Yt,matcap:ge,envMap:rt,envMapMode:rt&&j.mapping,envMapCubeUVHeight:ct,aoMap:Qe,lightMap:Wt,bumpMap:Qt,normalMap:Bt,displacementMap:f&&Ue,emissiveMap:ae,normalMapObjectSpace:Bt&&w.normalMapType===id,normalMapTangentSpace:Bt&&w.normalMapType===pf,metalnessMap:U,roughnessMap:E,anisotropy:st,anisotropyMap:St,clearcoat:yt,clearcoatMap:Dt,clearcoatNormalMap:Ht,clearcoatRoughnessMap:Jt,iridescence:gt,iridescenceMap:_t,iridescenceThicknessMap:Me,sheen:vt,sheenColorMap:ce,sheenRoughnessMap:$t,specularMap:kt,specularColorMap:Tt,specularIntensityMap:re,transmission:zt,transmissionMap:be,thicknessMap:ze,gradientMap:le,opaque:w.transparent===!1&&w.blending===Xs,alphaMap:Et,alphaTest:q,alphaHash:Pt,combine:w.combine,mapUv:Yt&&M(w.map.channel),aoMapUv:Qe&&M(w.aoMap.channel),lightMapUv:Wt&&M(w.lightMap.channel),bumpMapUv:Qt&&M(w.bumpMap.channel),normalMapUv:Bt&&M(w.normalMap.channel),displacementMapUv:Ue&&M(w.displacementMap.channel),emissiveMapUv:ae&&M(w.emissiveMap.channel),metalnessMapUv:U&&M(w.metalnessMap.channel),roughnessMapUv:E&&M(w.roughnessMap.channel),anisotropyMapUv:St&&M(w.anisotropyMap.channel),clearcoatMapUv:Dt&&M(w.clearcoatMap.channel),clearcoatNormalMapUv:Ht&&M(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Jt&&M(w.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&M(w.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&M(w.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&M(w.sheenColorMap.channel),sheenRoughnessMapUv:$t&&M(w.sheenRoughnessMap.channel),specularMapUv:kt&&M(w.specularMap.channel),specularColorMapUv:Tt&&M(w.specularColorMap.channel),specularIntensityMapUv:re&&M(w.specularIntensityMap.channel),transmissionMapUv:be&&M(w.transmissionMap.channel),thicknessMapUv:ze&&M(w.thicknessMap.channel),alphaMapUv:Et&&M(w.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Bt||st),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,vertexUv1s:Zt,vertexUv2s:Xt,vertexUv3s:Te,pointsUvs:Y.isPoints===!0&&!!X.attributes.uv&&(Yt||Et),fog:!!O,useFog:w.fog===!0,fogExp2:O&&O.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:Y.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Mt,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Yt&&w.map.isVideoTexture===!0&&Ce.getTransfer(w.map.colorSpace)===Fe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===qn,flipSided:w.side===dn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:It&&w.extensions.derivatives===!0,extensionFragDepth:It&&w.extensions.fragDepth===!0,extensionDrawBuffers:It&&w.extensions.drawBuffers===!0,extensionShaderTextureLOD:It&&w.extensions.shaderTextureLOD===!0,extensionClipCullDistance:It&&w.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()}}function d(w){let D=[];if(w.shaderID?D.push(w.shaderID):(D.push(w.customVertexShaderID),D.push(w.customFragmentShaderID)),w.defines!==void 0)for(let z in w.defines)D.push(z),D.push(w.defines[z]);return w.isRawShaderMaterial===!1&&(P(D,w),S(D,w),D.push(i.outputColorSpace)),D.push(w.customProgramCacheKey),D.join()}function P(w,D){w.push(D.precision),w.push(D.outputColorSpace),w.push(D.envMapMode),w.push(D.envMapCubeUVHeight),w.push(D.mapUv),w.push(D.alphaMapUv),w.push(D.lightMapUv),w.push(D.aoMapUv),w.push(D.bumpMapUv),w.push(D.normalMapUv),w.push(D.displacementMapUv),w.push(D.emissiveMapUv),w.push(D.metalnessMapUv),w.push(D.roughnessMapUv),w.push(D.anisotropyMapUv),w.push(D.clearcoatMapUv),w.push(D.clearcoatNormalMapUv),w.push(D.clearcoatRoughnessMapUv),w.push(D.iridescenceMapUv),w.push(D.iridescenceThicknessMapUv),w.push(D.sheenColorMapUv),w.push(D.sheenRoughnessMapUv),w.push(D.specularMapUv),w.push(D.specularColorMapUv),w.push(D.specularIntensityMapUv),w.push(D.transmissionMapUv),w.push(D.thicknessMapUv),w.push(D.combine),w.push(D.fogExp2),w.push(D.sizeAttenuation),w.push(D.morphTargetsCount),w.push(D.morphAttributeCount),w.push(D.numDirLights),w.push(D.numPointLights),w.push(D.numSpotLights),w.push(D.numSpotLightMaps),w.push(D.numHemiLights),w.push(D.numRectAreaLights),w.push(D.numDirLightShadows),w.push(D.numPointLightShadows),w.push(D.numSpotLightShadows),w.push(D.numSpotLightShadowsWithMaps),w.push(D.numLightProbes),w.push(D.shadowMapType),w.push(D.toneMapping),w.push(D.numClippingPlanes),w.push(D.numClipIntersection),w.push(D.depthPacking)}function S(w,D){a.disableAll(),D.isWebGL2&&a.enable(0),D.supportsVertexTextures&&a.enable(1),D.instancing&&a.enable(2),D.instancingColor&&a.enable(3),D.matcap&&a.enable(4),D.envMap&&a.enable(5),D.normalMapObjectSpace&&a.enable(6),D.normalMapTangentSpace&&a.enable(7),D.clearcoat&&a.enable(8),D.iridescence&&a.enable(9),D.alphaTest&&a.enable(10),D.vertexColors&&a.enable(11),D.vertexAlphas&&a.enable(12),D.vertexUv1s&&a.enable(13),D.vertexUv2s&&a.enable(14),D.vertexUv3s&&a.enable(15),D.vertexTangents&&a.enable(16),D.anisotropy&&a.enable(17),D.alphaHash&&a.enable(18),D.batching&&a.enable(19),w.push(a.mask),a.disableAll(),D.fog&&a.enable(0),D.useFog&&a.enable(1),D.flatShading&&a.enable(2),D.logarithmicDepthBuffer&&a.enable(3),D.skinning&&a.enable(4),D.morphTargets&&a.enable(5),D.morphNormals&&a.enable(6),D.morphColors&&a.enable(7),D.premultipliedAlpha&&a.enable(8),D.shadowMapEnabled&&a.enable(9),D.useLegacyLights&&a.enable(10),D.doubleSided&&a.enable(11),D.flipSided&&a.enable(12),D.useDepthPacking&&a.enable(13),D.dithering&&a.enable(14),D.transmission&&a.enable(15),D.sheen&&a.enable(16),D.opaque&&a.enable(17),D.pointsUvs&&a.enable(18),D.decodeVideoTexture&&a.enable(19),w.push(a.mask)}function F(w){let D=b[w.type],z;if(D){let $=ni[D];z=Rd.clone($.uniforms)}else z=w.uniforms;return z}function V(w,D){let z;for(let $=0,Y=h.length;$<Y;$++){let O=h[$];if(O.cacheKey===D){z=O,++z.usedTimes;break}}return z===void 0&&(z=new Fg(i,D,w,r),h.push(z)),z}function B(w){if(--w.usedTimes===0){let D=h.indexOf(w);h[D]=h[h.length-1],h.pop(),w.destroy()}}function C(w){l.remove(w)}function et(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:F,acquireProgram:V,releaseProgram:B,releaseShaderCache:C,programs:h,dispose:et}}function kg(){let i=new WeakMap;function t(r){let c=i.get(r);return c===void 0&&(c={},i.set(r,c)),c}function e(r){i.delete(r)}function n(r,c,a){i.get(r)[c]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function Gg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Jh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Kh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function c(p,f,_,b,M,g){let d=i[t];return d===void 0?(d={id:p.id,object:p,geometry:f,material:_,groupOrder:b,renderOrder:p.renderOrder,z:M,group:g},i[t]=d):(d.id=p.id,d.object=p,d.geometry=f,d.material=_,d.groupOrder=b,d.renderOrder=p.renderOrder,d.z=M,d.group=g),t++,d}function a(p,f,_,b,M,g){let d=c(p,f,_,b,M,g);_.transmission>0?n.push(d):_.transparent===!0?s.push(d):e.push(d)}function l(p,f,_,b,M,g){let d=c(p,f,_,b,M,g);_.transmission>0?n.unshift(d):_.transparent===!0?s.unshift(d):e.unshift(d)}function h(p,f){e.length>1&&e.sort(p||Gg),n.length>1&&n.sort(f||Jh),s.length>1&&s.sort(f||Jh)}function u(){for(let p=t,f=i.length;p<f;p++){let _=i[p];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:h}}function Hg(){let i=new WeakMap;function t(n,s){let r=i.get(n),c;return r===void 0?(c=new Kh,i.set(n,[c])):s>=r.length?(c=new Kh,r.push(c)):c=r[s],c}function e(){i=new WeakMap}return{get:t,dispose:e}}function Vg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Z,color:new de};break;case"SpotLight":e={position:new Z,direction:new Z,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new de,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new de,groundColor:new de};break;case"RectAreaLight":e={color:new de,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function Wg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Xg=0;function qg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Yg(i,t){let e=new Vg,n=Wg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new Z);let r=new Z,c=new Ve,a=new Ve;function l(u,p){let f=0,_=0,b=0;for(let $=0;$<9;$++)s.probe[$].set(0,0,0);let M=0,g=0,d=0,P=0,S=0,F=0,V=0,B=0,C=0,et=0,w=0;u.sort(qg);let D=p===!0?Math.PI:1;for(let $=0,Y=u.length;$<Y;$++){let O=u[$],X=O.color,L=O.intensity,j=O.distance,ct=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)f+=X.r*L*D,_+=X.g*L*D,b+=X.b*L*D;else if(O.isLightProbe){for(let nt=0;nt<9;nt++)s.probe[nt].addScaledVector(O.sh.coefficients[nt],L);w++}else if(O.isDirectionalLight){let nt=e.get(O);if(nt.color.copy(O.color).multiplyScalar(O.intensity*D),O.castShadow){let W=O.shadow,ft=n.get(O);ft.shadowBias=W.bias,ft.shadowNormalBias=W.normalBias,ft.shadowRadius=W.radius,ft.shadowMapSize=W.mapSize,s.directionalShadow[M]=ft,s.directionalShadowMap[M]=ct,s.directionalShadowMatrix[M]=O.shadow.matrix,F++}s.directional[M]=nt,M++}else if(O.isSpotLight){let nt=e.get(O);nt.position.setFromMatrixPosition(O.matrixWorld),nt.color.copy(X).multiplyScalar(L*D),nt.distance=j,nt.coneCos=Math.cos(O.angle),nt.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),nt.decay=O.decay,s.spot[d]=nt;let W=O.shadow;if(O.map&&(s.spotLightMap[C]=O.map,C++,W.updateMatrices(O),O.castShadow&&et++),s.spotLightMatrix[d]=W.matrix,O.castShadow){let ft=n.get(O);ft.shadowBias=W.bias,ft.shadowNormalBias=W.normalBias,ft.shadowRadius=W.radius,ft.shadowMapSize=W.mapSize,s.spotShadow[d]=ft,s.spotShadowMap[d]=ct,B++}d++}else if(O.isRectAreaLight){let nt=e.get(O);nt.color.copy(X).multiplyScalar(L),nt.halfWidth.set(O.width*.5,0,0),nt.halfHeight.set(0,O.height*.5,0),s.rectArea[P]=nt,P++}else if(O.isPointLight){let nt=e.get(O);if(nt.color.copy(O.color).multiplyScalar(O.intensity*D),nt.distance=O.distance,nt.decay=O.decay,O.castShadow){let W=O.shadow,ft=n.get(O);ft.shadowBias=W.bias,ft.shadowNormalBias=W.normalBias,ft.shadowRadius=W.radius,ft.shadowMapSize=W.mapSize,ft.shadowCameraNear=W.camera.near,ft.shadowCameraFar=W.camera.far,s.pointShadow[g]=ft,s.pointShadowMap[g]=ct,s.pointShadowMatrix[g]=O.shadow.matrix,V++}s.point[g]=nt,g++}else if(O.isHemisphereLight){let nt=e.get(O);nt.skyColor.copy(O.color).multiplyScalar(L*D),nt.groundColor.copy(O.groundColor).multiplyScalar(L*D),s.hemi[S]=nt,S++}}P>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=At.LTC_FLOAT_1,s.rectAreaLTC2=At.LTC_FLOAT_2):(s.rectAreaLTC1=At.LTC_HALF_1,s.rectAreaLTC2=At.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=At.LTC_FLOAT_1,s.rectAreaLTC2=At.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=At.LTC_HALF_1,s.rectAreaLTC2=At.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=_,s.ambient[2]=b;let z=s.hash;(z.directionalLength!==M||z.pointLength!==g||z.spotLength!==d||z.rectAreaLength!==P||z.hemiLength!==S||z.numDirectionalShadows!==F||z.numPointShadows!==V||z.numSpotShadows!==B||z.numSpotMaps!==C||z.numLightProbes!==w)&&(s.directional.length=M,s.spot.length=d,s.rectArea.length=P,s.point.length=g,s.hemi.length=S,s.directionalShadow.length=F,s.directionalShadowMap.length=F,s.pointShadow.length=V,s.pointShadowMap.length=V,s.spotShadow.length=B,s.spotShadowMap.length=B,s.directionalShadowMatrix.length=F,s.pointShadowMatrix.length=V,s.spotLightMatrix.length=B+C-et,s.spotLightMap.length=C,s.numSpotLightShadowsWithMaps=et,s.numLightProbes=w,z.directionalLength=M,z.pointLength=g,z.spotLength=d,z.rectAreaLength=P,z.hemiLength=S,z.numDirectionalShadows=F,z.numPointShadows=V,z.numSpotShadows=B,z.numSpotMaps=C,z.numLightProbes=w,s.version=Xg++)}function h(u,p){let f=0,_=0,b=0,M=0,g=0,d=p.matrixWorldInverse;for(let P=0,S=u.length;P<S;P++){let F=u[P];if(F.isDirectionalLight){let V=s.directional[f];V.direction.setFromMatrixPosition(F.matrixWorld),r.setFromMatrixPosition(F.target.matrixWorld),V.direction.sub(r),V.direction.transformDirection(d),f++}else if(F.isSpotLight){let V=s.spot[b];V.position.setFromMatrixPosition(F.matrixWorld),V.position.applyMatrix4(d),V.direction.setFromMatrixPosition(F.matrixWorld),r.setFromMatrixPosition(F.target.matrixWorld),V.direction.sub(r),V.direction.transformDirection(d),b++}else if(F.isRectAreaLight){let V=s.rectArea[M];V.position.setFromMatrixPosition(F.matrixWorld),V.position.applyMatrix4(d),a.identity(),c.copy(F.matrixWorld),c.premultiply(d),a.extractRotation(c),V.halfWidth.set(F.width*.5,0,0),V.halfHeight.set(0,F.height*.5,0),V.halfWidth.applyMatrix4(a),V.halfHeight.applyMatrix4(a),M++}else if(F.isPointLight){let V=s.point[_];V.position.setFromMatrixPosition(F.matrixWorld),V.position.applyMatrix4(d),_++}else if(F.isHemisphereLight){let V=s.hemi[g];V.direction.setFromMatrixPosition(F.matrixWorld),V.direction.transformDirection(d),g++}}}return{setup:l,setupView:h,state:s}}function jh(i,t){let e=new Yg(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function c(p){n.push(p)}function a(p){s.push(p)}function l(p){e.setup(n,p)}function h(p){e.setupView(n,p)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:h,pushLight:c,pushShadow:a}}function $g(i,t){let e=new WeakMap;function n(r,c=0){let a=e.get(r),l;return a===void 0?(l=new jh(i,t),e.set(r,[l])):c>=a.length?(l=new jh(i,t),a.push(l)):l=a[c],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var Dc=class extends hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uc=class extends hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Zg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jg=`uniform sampler2D shadow_pass;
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
}`;function Kg(i,t,e){let n=new Ar,s=new me,r=new me,c=new je,a=new Dc({depthPacking:nd}),l=new Uc,h={},u=e.maxTextureSize,p={[zi]:dn,[dn]:zi,[qn]:qn},f=new vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:Zg,fragmentShader:Jg}),_=f.clone();_.defines.HORIZONTAL_PASS=1;let b=new Sn;b.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ge(b,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sf;let d=this.type;this.render=function(B,C,et){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||B.length===0)return;let w=i.getRenderTarget(),D=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),$=i.state;$.setBlending(Oi),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let Y=d!==di&&this.type===di,O=d===di&&this.type!==di;for(let X=0,L=B.length;X<L;X++){let j=B[X],ct=j.shadow;if(ct===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(ct.autoUpdate===!1&&ct.needsUpdate===!1)continue;s.copy(ct.mapSize);let nt=ct.getFrameExtents();if(s.multiply(nt),r.copy(ct.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/nt.x),s.x=r.x*nt.x,ct.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/nt.y),s.y=r.y*nt.y,ct.mapSize.y=r.y)),ct.map===null||Y===!0||O===!0){let ft=this.type!==di?{minFilter:gn,magFilter:gn}:{};ct.map!==null&&ct.map.dispose(),ct.map=new _i(s.x,s.y,ft),ct.map.texture.name=j.name+".shadowMap",ct.camera.updateProjectionMatrix()}i.setRenderTarget(ct.map),i.clear();let W=ct.getViewportCount();for(let ft=0;ft<W;ft++){let Mt=ct.getViewport(ft);c.set(r.x*Mt.x,r.y*Mt.y,r.x*Mt.z,r.y*Mt.w),$.viewport(c),ct.updateMatrices(j,ft),n=ct.getFrustum(),F(C,et,ct.camera,j,this.type)}ct.isPointLightShadow!==!0&&this.type===di&&P(ct,et),ct.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(w,D,z)};function P(B,C){let et=t.update(M);f.defines.VSM_SAMPLES!==B.blurSamples&&(f.defines.VSM_SAMPLES=B.blurSamples,_.defines.VSM_SAMPLES=B.blurSamples,f.needsUpdate=!0,_.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new _i(s.x,s.y)),f.uniforms.shadow_pass.value=B.map.texture,f.uniforms.resolution.value=B.mapSize,f.uniforms.radius.value=B.radius,i.setRenderTarget(B.mapPass),i.clear(),i.renderBufferDirect(C,null,et,f,M,null),_.uniforms.shadow_pass.value=B.mapPass.texture,_.uniforms.resolution.value=B.mapSize,_.uniforms.radius.value=B.radius,i.setRenderTarget(B.map),i.clear(),i.renderBufferDirect(C,null,et,_,M,null)}function S(B,C,et,w){let D=null,z=et.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(z!==void 0)D=z;else if(D=et.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let $=D.uuid,Y=C.uuid,O=h[$];O===void 0&&(O={},h[$]=O);let X=O[Y];X===void 0&&(X=D.clone(),O[Y]=X,C.addEventListener("dispose",V)),D=X}if(D.visible=C.visible,D.wireframe=C.wireframe,w===di?D.side=C.shadowSide!==null?C.shadowSide:C.side:D.side=C.shadowSide!==null?C.shadowSide:p[C.side],D.alphaMap=C.alphaMap,D.alphaTest=C.alphaTest,D.map=C.map,D.clipShadows=C.clipShadows,D.clippingPlanes=C.clippingPlanes,D.clipIntersection=C.clipIntersection,D.displacementMap=C.displacementMap,D.displacementScale=C.displacementScale,D.displacementBias=C.displacementBias,D.wireframeLinewidth=C.wireframeLinewidth,D.linewidth=C.linewidth,et.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let $=i.properties.get(D);$.light=et}return D}function F(B,C,et,w,D){if(B.visible===!1)return;if(B.layers.test(C.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&D===di)&&(!B.frustumCulled||n.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,B.matrixWorld);let Y=t.update(B),O=B.material;if(Array.isArray(O)){let X=Y.groups;for(let L=0,j=X.length;L<j;L++){let ct=X[L],nt=O[ct.materialIndex];if(nt&&nt.visible){let W=S(B,nt,w,D);B.onBeforeShadow(i,B,C,et,Y,W,ct),i.renderBufferDirect(et,null,Y,W,B,ct),B.onAfterShadow(i,B,C,et,Y,W,ct)}}}else if(O.visible){let X=S(B,O,w,D);B.onBeforeShadow(i,B,C,et,Y,X,null),i.renderBufferDirect(et,null,Y,X,B,null),B.onAfterShadow(i,B,C,et,Y,X,null)}}let $=B.children;for(let Y=0,O=$.length;Y<O;Y++)F($[Y],C,et,w,D)}function V(B){B.target.removeEventListener("dispose",V);for(let et in h){let w=h[et],D=B.target.uuid;D in w&&(w[D].dispose(),delete w[D])}}}function jg(i,t,e){let n=e.isWebGL2;function s(){let q=!1,Pt=new je,It=null,Zt=new je(0,0,0,0);return{setMask:function(Xt){It!==Xt&&!q&&(i.colorMask(Xt,Xt,Xt,Xt),It=Xt)},setLocked:function(Xt){q=Xt},setClear:function(Xt,Te,Ee,ye,tn){tn===!0&&(Xt*=ye,Te*=ye,Ee*=ye),Pt.set(Xt,Te,Ee,ye),Zt.equals(Pt)===!1&&(i.clearColor(Xt,Te,Ee,ye),Zt.copy(Pt))},reset:function(){q=!1,It=null,Zt.set(-1,0,0,0)}}}function r(){let q=!1,Pt=null,It=null,Zt=null;return{setTest:function(Xt){Xt?ie(i.DEPTH_TEST):Yt(i.DEPTH_TEST)},setMask:function(Xt){Pt!==Xt&&!q&&(i.depthMask(Xt),Pt=Xt)},setFunc:function(Xt){if(It!==Xt){switch(Xt){case Iu:i.depthFunc(i.NEVER);break;case Lu:i.depthFunc(i.ALWAYS);break;case Du:i.depthFunc(i.LESS);break;case Ia:i.depthFunc(i.LEQUAL);break;case Uu:i.depthFunc(i.EQUAL);break;case Nu:i.depthFunc(i.GEQUAL);break;case Ou:i.depthFunc(i.GREATER);break;case Fu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=Xt}},setLocked:function(Xt){q=Xt},setClear:function(Xt){Zt!==Xt&&(i.clearDepth(Xt),Zt=Xt)},reset:function(){q=!1,Pt=null,It=null,Zt=null}}}function c(){let q=!1,Pt=null,It=null,Zt=null,Xt=null,Te=null,Ee=null,ye=null,tn=null;return{setTest:function(Ae){q||(Ae?ie(i.STENCIL_TEST):Yt(i.STENCIL_TEST))},setMask:function(Ae){Pt!==Ae&&!q&&(i.stencilMask(Ae),Pt=Ae)},setFunc:function(Ae,Ne,In){(It!==Ae||Zt!==Ne||Xt!==In)&&(i.stencilFunc(Ae,Ne,In),It=Ae,Zt=Ne,Xt=In)},setOp:function(Ae,Ne,In){(Te!==Ae||Ee!==Ne||ye!==In)&&(i.stencilOp(Ae,Ne,In),Te=Ae,Ee=Ne,ye=In)},setLocked:function(Ae){q=Ae},setClear:function(Ae){tn!==Ae&&(i.clearStencil(Ae),tn=Ae)},reset:function(){q=!1,Pt=null,It=null,Zt=null,Xt=null,Te=null,Ee=null,ye=null,tn=null}}}let a=new s,l=new r,h=new c,u=new WeakMap,p=new WeakMap,f={},_={},b=new WeakMap,M=[],g=null,d=!1,P=null,S=null,F=null,V=null,B=null,C=null,et=null,w=new de(0,0,0),D=0,z=!1,$=null,Y=null,O=null,X=null,L=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ct=!1,nt=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(W)[1]),ct=nt>=1):W.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),ct=nt>=2);let ft=null,Mt={},tt=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),bt=new je().fromArray(tt),Lt=new je().fromArray(dt);function Nt(q,Pt,It,Zt){let Xt=new Uint8Array(4),Te=i.createTexture();i.bindTexture(q,Te),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<It;Ee++)n&&(q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY)?i.texImage3D(Pt,0,i.RGBA,1,1,Zt,0,i.RGBA,i.UNSIGNED_BYTE,Xt):i.texImage2D(Pt+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Xt);return Te}let ne={};ne[i.TEXTURE_2D]=Nt(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=Nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(ne[i.TEXTURE_2D_ARRAY]=Nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=Nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),h.setClear(0),ie(i.DEPTH_TEST),l.setFunc(Ia),ae(!1),U(Il),ie(i.CULL_FACE),Bt(Oi);function ie(q){f[q]!==!0&&(i.enable(q),f[q]=!0)}function Yt(q){f[q]!==!1&&(i.disable(q),f[q]=!1)}function ge(q,Pt){return _[q]!==Pt?(i.bindFramebuffer(q,Pt),_[q]=Pt,n&&(q===i.DRAW_FRAMEBUFFER&&(_[i.FRAMEBUFFER]=Pt),q===i.FRAMEBUFFER&&(_[i.DRAW_FRAMEBUFFER]=Pt)),!0):!1}function rt(q,Pt){let It=M,Zt=!1;if(q)if(It=b.get(Pt),It===void 0&&(It=[],b.set(Pt,It)),q.isWebGLMultipleRenderTargets){let Xt=q.texture;if(It.length!==Xt.length||It[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,Ee=Xt.length;Te<Ee;Te++)It[Te]=i.COLOR_ATTACHMENT0+Te;It.length=Xt.length,Zt=!0}}else It[0]!==i.COLOR_ATTACHMENT0&&(It[0]=i.COLOR_ATTACHMENT0,Zt=!0);else It[0]!==i.BACK&&(It[0]=i.BACK,Zt=!0);Zt&&(e.isWebGL2?i.drawBuffers(It):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(It))}function Qe(q){return g!==q?(i.useProgram(q),g=q,!0):!1}let Wt={[ss]:i.FUNC_ADD,[gu]:i.FUNC_SUBTRACT,[_u]:i.FUNC_REVERSE_SUBTRACT};if(n)Wt[Nl]=i.MIN,Wt[Ol]=i.MAX;else{let q=t.get("EXT_blend_minmax");q!==null&&(Wt[Nl]=q.MIN_EXT,Wt[Ol]=q.MAX_EXT)}let Qt={[xu]:i.ZERO,[yu]:i.ONE,[vu]:i.SRC_COLOR,[dc]:i.SRC_ALPHA,[Eu]:i.SRC_ALPHA_SATURATE,[wu]:i.DST_COLOR,[bu]:i.DST_ALPHA,[Mu]:i.ONE_MINUS_SRC_COLOR,[pc]:i.ONE_MINUS_SRC_ALPHA,[Tu]:i.ONE_MINUS_DST_COLOR,[Su]:i.ONE_MINUS_DST_ALPHA,[Au]:i.CONSTANT_COLOR,[Ru]:i.ONE_MINUS_CONSTANT_COLOR,[Cu]:i.CONSTANT_ALPHA,[Pu]:i.ONE_MINUS_CONSTANT_ALPHA};function Bt(q,Pt,It,Zt,Xt,Te,Ee,ye,tn,Ae){if(q===Oi){d===!0&&(Yt(i.BLEND),d=!1);return}if(d===!1&&(ie(i.BLEND),d=!0),q!==mu){if(q!==P||Ae!==z){if((S!==ss||B!==ss)&&(i.blendEquation(i.FUNC_ADD),S=ss,B=ss),Ae)switch(q){case Xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ll:i.blendFunc(i.ONE,i.ONE);break;case Dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ll:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ul:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}F=null,V=null,C=null,et=null,w.set(0,0,0),D=0,P=q,z=Ae}return}Xt=Xt||Pt,Te=Te||It,Ee=Ee||Zt,(Pt!==S||Xt!==B)&&(i.blendEquationSeparate(Wt[Pt],Wt[Xt]),S=Pt,B=Xt),(It!==F||Zt!==V||Te!==C||Ee!==et)&&(i.blendFuncSeparate(Qt[It],Qt[Zt],Qt[Te],Qt[Ee]),F=It,V=Zt,C=Te,et=Ee),(ye.equals(w)===!1||tn!==D)&&(i.blendColor(ye.r,ye.g,ye.b,tn),w.copy(ye),D=tn),P=q,z=!1}function Ue(q,Pt){q.side===qn?Yt(i.CULL_FACE):ie(i.CULL_FACE);let It=q.side===dn;Pt&&(It=!It),ae(It),q.blending===Xs&&q.transparent===!1?Bt(Oi):Bt(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),l.setFunc(q.depthFunc),l.setTest(q.depthTest),l.setMask(q.depthWrite),a.setMask(q.colorWrite);let Zt=q.stencilWrite;h.setTest(Zt),Zt&&(h.setMask(q.stencilWriteMask),h.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),h.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),st(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):Yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(q){$!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),$=q)}function U(q){q!==du?(ie(i.CULL_FACE),q!==Y&&(q===Il?i.cullFace(i.BACK):q===pu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Yt(i.CULL_FACE),Y=q}function E(q){q!==O&&(ct&&i.lineWidth(q),O=q)}function st(q,Pt,It){q?(ie(i.POLYGON_OFFSET_FILL),(X!==Pt||L!==It)&&(i.polygonOffset(Pt,It),X=Pt,L=It)):Yt(i.POLYGON_OFFSET_FILL)}function yt(q){q?ie(i.SCISSOR_TEST):Yt(i.SCISSOR_TEST)}function gt(q){q===void 0&&(q=i.TEXTURE0+j-1),ft!==q&&(i.activeTexture(q),ft=q)}function vt(q,Pt,It){It===void 0&&(ft===null?It=i.TEXTURE0+j-1:It=ft);let Zt=Mt[It];Zt===void 0&&(Zt={type:void 0,texture:void 0},Mt[It]=Zt),(Zt.type!==q||Zt.texture!==Pt)&&(ft!==It&&(i.activeTexture(It),ft=It),i.bindTexture(q,Pt||ne[q]),Zt.type=q,Zt.texture=Pt)}function zt(){let q=Mt[ft];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function St(){try{i.compressedTexImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ht(){try{i.texSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Jt(){try{i.texSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function _t(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Me(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ce(){try{i.texStorage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function $t(){try{i.texStorage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function kt(){try{i.texImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Tt(){try{i.texImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function re(q){bt.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),bt.copy(q))}function be(q){Lt.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),Lt.copy(q))}function ze(q,Pt){let It=p.get(Pt);It===void 0&&(It=new WeakMap,p.set(Pt,It));let Zt=It.get(q);Zt===void 0&&(Zt=i.getUniformBlockIndex(Pt,q.name),It.set(q,Zt))}function le(q,Pt){let Zt=p.get(Pt).get(q);u.get(Pt)!==Zt&&(i.uniformBlockBinding(Pt,Zt,q.__bindingPointIndex),u.set(Pt,Zt))}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},ft=null,Mt={},_={},b=new WeakMap,M=[],g=null,d=!1,P=null,S=null,F=null,V=null,B=null,C=null,et=null,w=new de(0,0,0),D=0,z=!1,$=null,Y=null,O=null,X=null,L=null,bt.set(0,0,i.canvas.width,i.canvas.height),Lt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),h.reset()}return{buffers:{color:a,depth:l,stencil:h},enable:ie,disable:Yt,bindFramebuffer:ge,drawBuffers:rt,useProgram:Qe,setBlending:Bt,setMaterial:Ue,setFlipSided:ae,setCullFace:U,setLineWidth:E,setPolygonOffset:st,setScissorTest:yt,activeTexture:gt,bindTexture:vt,unbindTexture:zt,compressedTexImage2D:St,compressedTexImage3D:Dt,texImage2D:kt,texImage3D:Tt,updateUBOMapping:ze,uniformBlockBinding:le,texStorage2D:ce,texStorage3D:$t,texSubImage2D:Ht,texSubImage3D:Jt,compressedTexSubImage2D:_t,compressedTexSubImage3D:Me,scissor:re,viewport:be,reset:Et}}function Qg(i,t,e,n,s,r,c){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,p,f=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(U,E){return _?new OffscreenCanvas(U,E):Ba("canvas")}function M(U,E,st,yt){let gt=1;if((U.width>yt||U.height>yt)&&(gt=yt/Math.max(U.width,U.height)),gt<1||E===!0)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap){let vt=E?Mc:Math.floor,zt=vt(gt*U.width),St=vt(gt*U.height);p===void 0&&(p=b(zt,St));let Dt=st?b(zt,St):p;return Dt.width=zt,Dt.height=St,Dt.getContext("2d").drawImage(U,0,0,zt,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+zt+"x"+St+")."),Dt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),U;return U}function g(U){return mh(U.width)&&mh(U.height)}function d(U){return a?!1:U.wrapS!==Yn||U.wrapT!==Yn||U.minFilter!==gn&&U.minFilter!==Fn}function P(U,E){return U.generateMipmaps&&E&&U.minFilter!==gn&&U.minFilter!==Fn}function S(U){i.generateMipmap(U)}function F(U,E,st,yt,gt=!1){if(a===!1)return E;if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let vt=E;if(E===i.RED&&(st===i.FLOAT&&(vt=i.R32F),st===i.HALF_FLOAT&&(vt=i.R16F),st===i.UNSIGNED_BYTE&&(vt=i.R8)),E===i.RED_INTEGER&&(st===i.UNSIGNED_BYTE&&(vt=i.R8UI),st===i.UNSIGNED_SHORT&&(vt=i.R16UI),st===i.UNSIGNED_INT&&(vt=i.R32UI),st===i.BYTE&&(vt=i.R8I),st===i.SHORT&&(vt=i.R16I),st===i.INT&&(vt=i.R32I)),E===i.RG&&(st===i.FLOAT&&(vt=i.RG32F),st===i.HALF_FLOAT&&(vt=i.RG16F),st===i.UNSIGNED_BYTE&&(vt=i.RG8)),E===i.RGBA){let zt=gt?Ua:Ce.getTransfer(yt);st===i.FLOAT&&(vt=i.RGBA32F),st===i.HALF_FLOAT&&(vt=i.RGBA16F),st===i.UNSIGNED_BYTE&&(vt=zt===Fe?i.SRGB8_ALPHA8:i.RGBA8),st===i.UNSIGNED_SHORT_4_4_4_4&&(vt=i.RGBA4),st===i.UNSIGNED_SHORT_5_5_5_1&&(vt=i.RGB5_A1)}return(vt===i.R16F||vt===i.R32F||vt===i.RG16F||vt===i.RG32F||vt===i.RGBA16F||vt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),vt}function V(U,E,st){return P(U,st)===!0||U.isFramebufferTexture&&U.minFilter!==gn&&U.minFilter!==Fn?Math.log2(Math.max(E.width,E.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?E.mipmaps.length:1}function B(U){return U===gn||U===Fl||U===No?i.NEAREST:i.LINEAR}function C(U){let E=U.target;E.removeEventListener("dispose",C),w(E),E.isVideoTexture&&u.delete(E)}function et(U){let E=U.target;E.removeEventListener("dispose",et),z(E)}function w(U){let E=n.get(U);if(E.__webglInit===void 0)return;let st=U.source,yt=f.get(st);if(yt){let gt=yt[E.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&D(U),Object.keys(yt).length===0&&f.delete(st)}n.remove(U)}function D(U){let E=n.get(U);i.deleteTexture(E.__webglTexture);let st=U.source,yt=f.get(st);delete yt[E.__cacheKey],c.memory.textures--}function z(U){let E=U.texture,st=n.get(U),yt=n.get(E);if(yt.__webglTexture!==void 0&&(i.deleteTexture(yt.__webglTexture),c.memory.textures--),U.depthTexture&&U.depthTexture.dispose(),U.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(st.__webglFramebuffer[gt]))for(let vt=0;vt<st.__webglFramebuffer[gt].length;vt++)i.deleteFramebuffer(st.__webglFramebuffer[gt][vt]);else i.deleteFramebuffer(st.__webglFramebuffer[gt]);st.__webglDepthbuffer&&i.deleteRenderbuffer(st.__webglDepthbuffer[gt])}else{if(Array.isArray(st.__webglFramebuffer))for(let gt=0;gt<st.__webglFramebuffer.length;gt++)i.deleteFramebuffer(st.__webglFramebuffer[gt]);else i.deleteFramebuffer(st.__webglFramebuffer);if(st.__webglDepthbuffer&&i.deleteRenderbuffer(st.__webglDepthbuffer),st.__webglMultisampledFramebuffer&&i.deleteFramebuffer(st.__webglMultisampledFramebuffer),st.__webglColorRenderbuffer)for(let gt=0;gt<st.__webglColorRenderbuffer.length;gt++)st.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(st.__webglColorRenderbuffer[gt]);st.__webglDepthRenderbuffer&&i.deleteRenderbuffer(st.__webglDepthRenderbuffer)}if(U.isWebGLMultipleRenderTargets)for(let gt=0,vt=E.length;gt<vt;gt++){let zt=n.get(E[gt]);zt.__webglTexture&&(i.deleteTexture(zt.__webglTexture),c.memory.textures--),n.remove(E[gt])}n.remove(E),n.remove(U)}let $=0;function Y(){$=0}function O(){let U=$;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),$+=1,U}function X(U){let E=[];return E.push(U.wrapS),E.push(U.wrapT),E.push(U.wrapR||0),E.push(U.magFilter),E.push(U.minFilter),E.push(U.anisotropy),E.push(U.internalFormat),E.push(U.format),E.push(U.type),E.push(U.generateMipmaps),E.push(U.premultiplyAlpha),E.push(U.flipY),E.push(U.unpackAlignment),E.push(U.colorSpace),E.join()}function L(U,E){let st=n.get(U);if(U.isVideoTexture&&Ue(U),U.isRenderTargetTexture===!1&&U.version>0&&st.__version!==U.version){let yt=U.image;if(yt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{bt(st,U,E);return}}e.bindTexture(i.TEXTURE_2D,st.__webglTexture,i.TEXTURE0+E)}function j(U,E){let st=n.get(U);if(U.version>0&&st.__version!==U.version){bt(st,U,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,st.__webglTexture,i.TEXTURE0+E)}function ct(U,E){let st=n.get(U);if(U.version>0&&st.__version!==U.version){bt(st,U,E);return}e.bindTexture(i.TEXTURE_3D,st.__webglTexture,i.TEXTURE0+E)}function nt(U,E){let st=n.get(U);if(U.version>0&&st.__version!==U.version){Lt(st,U,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture,i.TEXTURE0+E)}let W={[_c]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[xc]:i.MIRRORED_REPEAT},ft={[gn]:i.NEAREST,[Fl]:i.NEAREST_MIPMAP_NEAREST,[No]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[qu]:i.LINEAR_MIPMAP_NEAREST,[Tr]:i.LINEAR_MIPMAP_LINEAR},Mt={[sd]:i.NEVER,[hd]:i.ALWAYS,[rd]:i.LESS,[mf]:i.LEQUAL,[ad]:i.EQUAL,[ld]:i.GEQUAL,[od]:i.GREATER,[cd]:i.NOTEQUAL};function tt(U,E,st){if(st?(i.texParameteri(U,i.TEXTURE_WRAP_S,W[E.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,W[E.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,W[E.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,ft[E.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,ft[E.minFilter])):(i.texParameteri(U,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(U,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(E.wrapS!==Yn||E.wrapT!==Yn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(U,i.TEXTURE_MAG_FILTER,B(E.magFilter)),i.texParameteri(U,i.TEXTURE_MIN_FILTER,B(E.minFilter)),E.minFilter!==gn&&E.minFilter!==Fn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,Mt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let yt=t.get("EXT_texture_filter_anisotropic");if(E.magFilter===gn||E.minFilter!==No&&E.minFilter!==Tr||E.type===Ni&&t.has("OES_texture_float_linear")===!1||a===!1&&E.type===Er&&t.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||n.get(E).__currentAnisotropy)&&(i.texParameterf(U,yt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy)}}function dt(U,E){let st=!1;U.__webglInit===void 0&&(U.__webglInit=!0,E.addEventListener("dispose",C));let yt=E.source,gt=f.get(yt);gt===void 0&&(gt={},f.set(yt,gt));let vt=X(E);if(vt!==U.__cacheKey){gt[vt]===void 0&&(gt[vt]={texture:i.createTexture(),usedTimes:0},c.memory.textures++,st=!0),gt[vt].usedTimes++;let zt=gt[U.__cacheKey];zt!==void 0&&(gt[U.__cacheKey].usedTimes--,zt.usedTimes===0&&D(E)),U.__cacheKey=vt,U.__webglTexture=gt[vt].texture}return st}function bt(U,E,st){let yt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(yt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(yt=i.TEXTURE_3D);let gt=dt(U,E),vt=E.source;e.bindTexture(yt,U.__webglTexture,i.TEXTURE0+st);let zt=n.get(vt);if(vt.version!==zt.__version||gt===!0){e.activeTexture(i.TEXTURE0+st);let St=Ce.getPrimaries(Ce.workingColorSpace),Dt=E.colorSpace===Bn?null:Ce.getPrimaries(E.colorSpace),Ht=E.colorSpace===Bn||St===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let Jt=d(E)&&g(E.image)===!1,_t=M(E.image,Jt,!1,s.maxTextureSize);_t=ae(E,_t);let Me=g(_t)||a,ce=r.convert(E.format,E.colorSpace),$t=r.convert(E.type),kt=F(E.internalFormat,ce,$t,E.colorSpace,E.isVideoTexture);tt(yt,E,Me);let Tt,re=E.mipmaps,be=a&&E.isVideoTexture!==!0&&kt!==uf,ze=zt.__version===void 0||gt===!0,le=V(E,_t,Me);if(E.isDepthTexture)kt=i.DEPTH_COMPONENT,a?E.type===Ni?kt=i.DEPTH_COMPONENT32F:E.type===Ui?kt=i.DEPTH_COMPONENT24:E.type===as?kt=i.DEPTH24_STENCIL8:kt=i.DEPTH_COMPONENT16:E.type===Ni&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===os&&kt===i.DEPTH_COMPONENT&&E.type!==Qc&&E.type!==Ui&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=Ui,$t=r.convert(E.type)),E.format===Js&&kt===i.DEPTH_COMPONENT&&(kt=i.DEPTH_STENCIL,E.type!==as&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=as,$t=r.convert(E.type))),ze&&(be?e.texStorage2D(i.TEXTURE_2D,1,kt,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,kt,_t.width,_t.height,0,ce,$t,null));else if(E.isDataTexture)if(re.length>0&&Me){be&&ze&&e.texStorage2D(i.TEXTURE_2D,le,kt,re[0].width,re[0].height);for(let Et=0,q=re.length;Et<q;Et++)Tt=re[Et],be?e.texSubImage2D(i.TEXTURE_2D,Et,0,0,Tt.width,Tt.height,ce,$t,Tt.data):e.texImage2D(i.TEXTURE_2D,Et,kt,Tt.width,Tt.height,0,ce,$t,Tt.data);E.generateMipmaps=!1}else be?(ze&&e.texStorage2D(i.TEXTURE_2D,le,kt,_t.width,_t.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t.width,_t.height,ce,$t,_t.data)):e.texImage2D(i.TEXTURE_2D,0,kt,_t.width,_t.height,0,ce,$t,_t.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){be&&ze&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,kt,re[0].width,re[0].height,_t.depth);for(let Et=0,q=re.length;Et<q;Et++)Tt=re[Et],E.format!==$n?ce!==null?be?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,Tt.width,Tt.height,_t.depth,ce,Tt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Et,kt,Tt.width,Tt.height,_t.depth,0,Tt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?e.texSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,Tt.width,Tt.height,_t.depth,ce,$t,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Et,kt,Tt.width,Tt.height,_t.depth,0,ce,$t,Tt.data)}else{be&&ze&&e.texStorage2D(i.TEXTURE_2D,le,kt,re[0].width,re[0].height);for(let Et=0,q=re.length;Et<q;Et++)Tt=re[Et],E.format!==$n?ce!==null?be?e.compressedTexSubImage2D(i.TEXTURE_2D,Et,0,0,Tt.width,Tt.height,ce,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,Et,kt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?e.texSubImage2D(i.TEXTURE_2D,Et,0,0,Tt.width,Tt.height,ce,$t,Tt.data):e.texImage2D(i.TEXTURE_2D,Et,kt,Tt.width,Tt.height,0,ce,$t,Tt.data)}else if(E.isDataArrayTexture)be?(ze&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,kt,_t.width,_t.height,_t.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,ce,$t,_t.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,_t.width,_t.height,_t.depth,0,ce,$t,_t.data);else if(E.isData3DTexture)be?(ze&&e.texStorage3D(i.TEXTURE_3D,le,kt,_t.width,_t.height,_t.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,ce,$t,_t.data)):e.texImage3D(i.TEXTURE_3D,0,kt,_t.width,_t.height,_t.depth,0,ce,$t,_t.data);else if(E.isFramebufferTexture){if(ze)if(be)e.texStorage2D(i.TEXTURE_2D,le,kt,_t.width,_t.height);else{let Et=_t.width,q=_t.height;for(let Pt=0;Pt<le;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,kt,Et,q,0,ce,$t,null),Et>>=1,q>>=1}}else if(re.length>0&&Me){be&&ze&&e.texStorage2D(i.TEXTURE_2D,le,kt,re[0].width,re[0].height);for(let Et=0,q=re.length;Et<q;Et++)Tt=re[Et],be?e.texSubImage2D(i.TEXTURE_2D,Et,0,0,ce,$t,Tt):e.texImage2D(i.TEXTURE_2D,Et,kt,ce,$t,Tt);E.generateMipmaps=!1}else be?(ze&&e.texStorage2D(i.TEXTURE_2D,le,kt,_t.width,_t.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,$t,_t)):e.texImage2D(i.TEXTURE_2D,0,kt,ce,$t,_t);P(E,Me)&&S(yt),zt.__version=vt.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function Lt(U,E,st){if(E.image.length!==6)return;let yt=dt(U,E),gt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+st);let vt=n.get(gt);if(gt.version!==vt.__version||yt===!0){e.activeTexture(i.TEXTURE0+st);let zt=Ce.getPrimaries(Ce.workingColorSpace),St=E.colorSpace===Bn?null:Ce.getPrimaries(E.colorSpace),Dt=E.colorSpace===Bn||zt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let Ht=E.isCompressedTexture||E.image[0].isCompressedTexture,Jt=E.image[0]&&E.image[0].isDataTexture,_t=[];for(let Et=0;Et<6;Et++)!Ht&&!Jt?_t[Et]=M(E.image[Et],!1,!0,s.maxCubemapSize):_t[Et]=Jt?E.image[Et].image:E.image[Et],_t[Et]=ae(E,_t[Et]);let Me=_t[0],ce=g(Me)||a,$t=r.convert(E.format,E.colorSpace),kt=r.convert(E.type),Tt=F(E.internalFormat,$t,kt,E.colorSpace),re=a&&E.isVideoTexture!==!0,be=vt.__version===void 0||yt===!0,ze=V(E,Me,ce);tt(i.TEXTURE_CUBE_MAP,E,ce);let le;if(Ht){re&&be&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ze,Tt,Me.width,Me.height);for(let Et=0;Et<6;Et++){le=_t[Et].mipmaps;for(let q=0;q<le.length;q++){let Pt=le[q];E.format!==$n?$t!==null?re?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,q,0,0,Pt.width,Pt.height,$t,Pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,q,Tt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,q,0,0,Pt.width,Pt.height,$t,kt,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,q,Tt,Pt.width,Pt.height,0,$t,kt,Pt.data)}}}else{le=E.mipmaps,re&&be&&(le.length>0&&ze++,e.texStorage2D(i.TEXTURE_CUBE_MAP,ze,Tt,_t[0].width,_t[0].height));for(let Et=0;Et<6;Et++)if(Jt){re?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,_t[Et].width,_t[Et].height,$t,kt,_t[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Tt,_t[Et].width,_t[Et].height,0,$t,kt,_t[Et].data);for(let q=0;q<le.length;q++){let It=le[q].image[Et].image;re?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,q+1,0,0,It.width,It.height,$t,kt,It.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,q+1,Tt,It.width,It.height,0,$t,kt,It.data)}}else{re?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,$t,kt,_t[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Tt,$t,kt,_t[Et]);for(let q=0;q<le.length;q++){let Pt=le[q];re?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,q+1,0,0,$t,kt,Pt.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,q+1,Tt,$t,kt,Pt.image[Et])}}}P(E,ce)&&S(i.TEXTURE_CUBE_MAP),vt.__version=gt.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function Nt(U,E,st,yt,gt,vt){let zt=r.convert(st.format,st.colorSpace),St=r.convert(st.type),Dt=F(st.internalFormat,zt,St,st.colorSpace);if(!n.get(E).__hasExternalTextures){let Jt=Math.max(1,E.width>>vt),_t=Math.max(1,E.height>>vt);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,vt,Dt,Jt,_t,E.depth,0,zt,St,null):e.texImage2D(gt,vt,Dt,Jt,_t,0,zt,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),Bt(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,gt,n.get(st).__webglTexture,0,Qt(E)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,yt,gt,n.get(st).__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(U,E,st){if(i.bindRenderbuffer(i.RENDERBUFFER,U),E.depthBuffer&&!E.stencilBuffer){let yt=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(st||Bt(E)){let gt=E.depthTexture;gt&&gt.isDepthTexture&&(gt.type===Ni?yt=i.DEPTH_COMPONENT32F:gt.type===Ui&&(yt=i.DEPTH_COMPONENT24));let vt=Qt(E);Bt(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,yt,E.width,E.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,yt,E.width,E.height)}else i.renderbufferStorage(i.RENDERBUFFER,yt,E.width,E.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,U)}else if(E.depthBuffer&&E.stencilBuffer){let yt=Qt(E);st&&Bt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,i.DEPTH24_STENCIL8,E.width,E.height):Bt(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,i.DEPTH24_STENCIL8,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,U)}else{let yt=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let gt=0;gt<yt.length;gt++){let vt=yt[gt],zt=r.convert(vt.format,vt.colorSpace),St=r.convert(vt.type),Dt=F(vt.internalFormat,zt,St,vt.colorSpace),Ht=Qt(E);st&&Bt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,Dt,E.width,E.height):Bt(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht,Dt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ie(U,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),L(E.depthTexture,0);let yt=n.get(E.depthTexture).__webglTexture,gt=Qt(E);if(E.depthTexture.format===os)Bt(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,yt,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,yt,0);else if(E.depthTexture.format===Js)Bt(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,yt,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function Yt(U){let E=n.get(U),st=U.isWebGLCubeRenderTarget===!0;if(U.depthTexture&&!E.__autoAllocateDepthBuffer){if(st)throw new Error("target.depthTexture not supported in Cube render targets");ie(E.__webglFramebuffer,U)}else if(st){E.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[yt]),E.__webglDepthbuffer[yt]=i.createRenderbuffer(),ne(E.__webglDepthbuffer[yt],U,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=i.createRenderbuffer(),ne(E.__webglDepthbuffer,U,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(U,E,st){let yt=n.get(U);E!==void 0&&Nt(yt.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),st!==void 0&&Yt(U)}function rt(U){let E=U.texture,st=n.get(U),yt=n.get(E);U.addEventListener("dispose",et),U.isWebGLMultipleRenderTargets!==!0&&(yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture()),yt.__version=E.version,c.memory.textures++);let gt=U.isWebGLCubeRenderTarget===!0,vt=U.isWebGLMultipleRenderTargets===!0,zt=g(U)||a;if(gt){st.__webglFramebuffer=[];for(let St=0;St<6;St++)if(a&&E.mipmaps&&E.mipmaps.length>0){st.__webglFramebuffer[St]=[];for(let Dt=0;Dt<E.mipmaps.length;Dt++)st.__webglFramebuffer[St][Dt]=i.createFramebuffer()}else st.__webglFramebuffer[St]=i.createFramebuffer()}else{if(a&&E.mipmaps&&E.mipmaps.length>0){st.__webglFramebuffer=[];for(let St=0;St<E.mipmaps.length;St++)st.__webglFramebuffer[St]=i.createFramebuffer()}else st.__webglFramebuffer=i.createFramebuffer();if(vt)if(s.drawBuffers){let St=U.texture;for(let Dt=0,Ht=St.length;Dt<Ht;Dt++){let Jt=n.get(St[Dt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),c.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&U.samples>0&&Bt(U)===!1){let St=vt?E:[E];st.__webglMultisampledFramebuffer=i.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let Dt=0;Dt<St.length;Dt++){let Ht=St[Dt];st.__webglColorRenderbuffer[Dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,st.__webglColorRenderbuffer[Dt]);let Jt=r.convert(Ht.format,Ht.colorSpace),_t=r.convert(Ht.type),Me=F(Ht.internalFormat,Jt,_t,Ht.colorSpace,U.isXRRenderTarget===!0),ce=Qt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,Me,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,st.__webglColorRenderbuffer[Dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(st.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(st.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,yt.__webglTexture),tt(i.TEXTURE_CUBE_MAP,E,zt);for(let St=0;St<6;St++)if(a&&E.mipmaps&&E.mipmaps.length>0)for(let Dt=0;Dt<E.mipmaps.length;Dt++)Nt(st.__webglFramebuffer[St][Dt],U,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Dt);else Nt(st.__webglFramebuffer[St],U,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);P(E,zt)&&S(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){let St=U.texture;for(let Dt=0,Ht=St.length;Dt<Ht;Dt++){let Jt=St[Dt],_t=n.get(Jt);e.bindTexture(i.TEXTURE_2D,_t.__webglTexture),tt(i.TEXTURE_2D,Jt,zt),Nt(st.__webglFramebuffer,U,Jt,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,0),P(Jt,zt)&&S(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(a?St=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(St,yt.__webglTexture),tt(St,E,zt),a&&E.mipmaps&&E.mipmaps.length>0)for(let Dt=0;Dt<E.mipmaps.length;Dt++)Nt(st.__webglFramebuffer[Dt],U,E,i.COLOR_ATTACHMENT0,St,Dt);else Nt(st.__webglFramebuffer,U,E,i.COLOR_ATTACHMENT0,St,0);P(E,zt)&&S(St),e.unbindTexture()}U.depthBuffer&&Yt(U)}function Qe(U){let E=g(U)||a,st=U.isWebGLMultipleRenderTargets===!0?U.texture:[U.texture];for(let yt=0,gt=st.length;yt<gt;yt++){let vt=st[yt];if(P(vt,E)){let zt=U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,St=n.get(vt).__webglTexture;e.bindTexture(zt,St),S(zt),e.unbindTexture()}}}function Wt(U){if(a&&U.samples>0&&Bt(U)===!1){let E=U.isWebGLMultipleRenderTargets?U.texture:[U.texture],st=U.width,yt=U.height,gt=i.COLOR_BUFFER_BIT,vt=[],zt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(U),Dt=U.isWebGLMultipleRenderTargets===!0;if(Dt)for(let Ht=0;Ht<E.length;Ht++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Ht=0;Ht<E.length;Ht++){vt.push(i.COLOR_ATTACHMENT0+Ht),U.depthBuffer&&vt.push(zt);let Jt=St.__ignoreDepthValues!==void 0?St.__ignoreDepthValues:!1;if(Jt===!1&&(U.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),Dt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[Ht]),Jt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[zt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[zt])),Dt){let _t=n.get(E[Ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_t,0)}i.blitFramebuffer(0,0,st,yt,0,0,st,yt,gt,i.NEAREST),h&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Dt)for(let Ht=0;Ht<E.length;Ht++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.RENDERBUFFER,St.__webglColorRenderbuffer[Ht]);let Jt=n.get(E[Ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}}function Qt(U){return Math.min(s.maxSamples,U.samples)}function Bt(U){let E=n.get(U);return a&&U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ue(U){let E=c.render.frame;u.get(U)!==E&&(u.set(U,E),U.update())}function ae(U,E){let st=U.colorSpace,yt=U.format,gt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||U.format===yc||st!==gi&&st!==Bn&&(Ce.getTransfer(st)===Fe?a===!1?t.has("EXT_sRGB")===!0&&yt===$n?(U.format=yc,U.minFilter=Fn,U.generateMipmaps=!1):E=za.sRGBToLinear(E):(yt!==$n||gt!==Bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",st)),E}this.allocateTextureUnit=O,this.resetTextureUnits=Y,this.setTexture2D=L,this.setTexture2DArray=j,this.setTexture3D=ct,this.setTextureCube=nt,this.rebindTextures=ge,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=Qe,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=Bt}function t1(i,t,e){let n=e.isWebGL2;function s(r,c=Bn){let a,l=Ce.getTransfer(c);if(r===Bi)return i.UNSIGNED_BYTE;if(r===of)return i.UNSIGNED_SHORT_4_4_4_4;if(r===cf)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Yu)return i.BYTE;if(r===$u)return i.SHORT;if(r===Qc)return i.UNSIGNED_SHORT;if(r===af)return i.INT;if(r===Ui)return i.UNSIGNED_INT;if(r===Ni)return i.FLOAT;if(r===Er)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Zu)return i.ALPHA;if(r===$n)return i.RGBA;if(r===Ju)return i.LUMINANCE;if(r===Ku)return i.LUMINANCE_ALPHA;if(r===os)return i.DEPTH_COMPONENT;if(r===Js)return i.DEPTH_STENCIL;if(r===yc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===ju)return i.RED;if(r===lf)return i.RED_INTEGER;if(r===Qu)return i.RG;if(r===hf)return i.RG_INTEGER;if(r===ff)return i.RGBA_INTEGER;if(r===Oo||r===Fo||r===Bo||r===zo)if(l===Fe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Oo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Fo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Bo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===zo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Oo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Fo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Bo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===zo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Bl||r===zl||r===kl||r===Gl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Bl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===zl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===kl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Gl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===uf)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Hl||r===Vl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Hl)return l===Fe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Vl)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Wl||r===Xl||r===ql||r===Yl||r===$l||r===Zl||r===Jl||r===Kl||r===jl||r===Ql||r===th||r===eh||r===nh||r===ih)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Wl)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Xl)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ql)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Yl)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===$l)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Zl)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Jl)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Kl)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===jl)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ql)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===th)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===eh)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===nh)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ih)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ko||r===sh||r===rh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===ko)return l===Fe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===sh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===rh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===td||r===ah||r===oh||r===ch)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===ko)return a.COMPRESSED_RED_RGTC1_EXT;if(r===ah)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===oh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ch)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===as?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Nc=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},pe=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},e1={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,c=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){c=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,n),d=this._getHandJoint(h,M);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let u=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],f=u.position.distanceTo(p.position),_=.02,b=.005;h.inputState.pinching&&f>_+b?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=_-b&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(e1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=c!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Oc=class extends ki{constructor(t,e){super();let n=this,s=null,r=1,c=null,a="local-floor",l=1,h=null,u=null,p=null,f=null,_=null,b=null,M=e.getContextAttributes(),g=null,d=null,P=[],S=[],F=new me,V=null,B=new _n;B.layers.enable(1),B.viewport=new je;let C=new _n;C.layers.enable(2),C.viewport=new je;let et=[B,C],w=new Nc;w.layers.enable(1),w.layers.enable(2);let D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let dt=P[tt];return dt===void 0&&(dt=new wr,P[tt]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(tt){let dt=P[tt];return dt===void 0&&(dt=new wr,P[tt]=dt),dt.getGripSpace()},this.getHand=function(tt){let dt=P[tt];return dt===void 0&&(dt=new wr,P[tt]=dt),dt.getHandSpace()};function $(tt){let dt=S.indexOf(tt.inputSource);if(dt===-1)return;let bt=P[dt];bt!==void 0&&(bt.update(tt.inputSource,tt.frame,h||c),bt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function Y(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",O);for(let tt=0;tt<P.length;tt++){let dt=S[tt];dt!==null&&(S[tt]=null,P[tt].disconnect(dt))}D=null,z=null,t.setRenderTarget(g),_=null,f=null,p=null,s=null,d=null,Mt.stop(),n.isPresenting=!1,t.setPixelRatio(V),t.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||c},this.setReferenceSpace=function(tt){h=tt},this.getBaseLayer=function(){return f!==null?f:_},this.getBinding=function(){return p},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",O),M.xrCompatible!==!0&&await e.makeXRCompatible(),V=t.getPixelRatio(),t.getSize(F),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let dt={antialias:s.renderState.layers===void 0?M.antialias:!0,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),d=new _i(_.framebufferWidth,_.framebufferHeight,{format:$n,type:Bi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil})}else{let dt=null,bt=null,Lt=null;M.depth&&(Lt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=M.stencil?Js:os,bt=M.stencil?as:Ui);let Nt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};p=new XRWebGLBinding(s,e),f=p.createProjectionLayer(Nt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),d=new _i(f.textureWidth,f.textureHeight,{format:$n,type:Bi,depthTexture:new Za(f.textureWidth,f.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0});let ne=t.properties.get(d);ne.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(l),h=null,c=await s.requestReferenceSpace(a),Mt.setContext(s),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function O(tt){for(let dt=0;dt<tt.removed.length;dt++){let bt=tt.removed[dt],Lt=S.indexOf(bt);Lt>=0&&(S[Lt]=null,P[Lt].disconnect(bt))}for(let dt=0;dt<tt.added.length;dt++){let bt=tt.added[dt],Lt=S.indexOf(bt);if(Lt===-1){for(let ne=0;ne<P.length;ne++)if(ne>=S.length){S.push(bt),Lt=ne;break}else if(S[ne]===null){S[ne]=bt,Lt=ne;break}if(Lt===-1)break}let Nt=P[Lt];Nt&&Nt.connect(bt)}}let X=new Z,L=new Z;function j(tt,dt,bt){X.setFromMatrixPosition(dt.matrixWorld),L.setFromMatrixPosition(bt.matrixWorld);let Lt=X.distanceTo(L),Nt=dt.projectionMatrix.elements,ne=bt.projectionMatrix.elements,ie=Nt[14]/(Nt[10]-1),Yt=Nt[14]/(Nt[10]+1),ge=(Nt[9]+1)/Nt[5],rt=(Nt[9]-1)/Nt[5],Qe=(Nt[8]-1)/Nt[0],Wt=(ne[8]+1)/ne[0],Qt=ie*Qe,Bt=ie*Wt,Ue=Lt/(-Qe+Wt),ae=Ue*-Qe;dt.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(ae),tt.translateZ(Ue),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert();let U=ie+Ue,E=Yt+Ue,st=Qt-ae,yt=Bt+(Lt-ae),gt=ge*Yt/E*U,vt=rt*Yt/E*U;tt.projectionMatrix.makePerspective(st,yt,gt,vt,U,E),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}function ct(tt,dt){dt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(dt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;w.near=C.near=B.near=tt.near,w.far=C.far=B.far=tt.far,(D!==w.near||z!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),D=w.near,z=w.far);let dt=tt.parent,bt=w.cameras;ct(w,dt);for(let Lt=0;Lt<bt.length;Lt++)ct(bt[Lt],dt);bt.length===2?j(w,B,C):w.projectionMatrix.copy(B.projectionMatrix),nt(tt,w,dt)};function nt(tt,dt,bt){bt===null?tt.matrix.copy(dt.matrixWorld):(tt.matrix.copy(bt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(dt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(dt.projectionMatrix),tt.projectionMatrixInverse.copy(dt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=vc*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&_===null))return l},this.setFoveation=function(tt){l=tt,f!==null&&(f.fixedFoveation=tt),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=tt)};let W=null;function ft(tt,dt){if(u=dt.getViewerPose(h||c),b=dt,u!==null){let bt=u.views;_!==null&&(t.setRenderTargetFramebuffer(d,_.framebuffer),t.setRenderTarget(d));let Lt=!1;bt.length!==w.cameras.length&&(w.cameras.length=0,Lt=!0);for(let Nt=0;Nt<bt.length;Nt++){let ne=bt[Nt],ie=null;if(_!==null)ie=_.getViewport(ne);else{let ge=p.getViewSubImage(f,ne);ie=ge.viewport,Nt===0&&(t.setRenderTargetTextures(d,ge.colorTexture,f.ignoreDepthValues?void 0:ge.depthStencilTexture),t.setRenderTarget(d))}let Yt=et[Nt];Yt===void 0&&(Yt=new _n,Yt.layers.enable(Nt),Yt.viewport=new je,et[Nt]=Yt),Yt.matrix.fromArray(ne.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(ne.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(ie.x,ie.y,ie.width,ie.height),Nt===0&&(w.matrix.copy(Yt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Lt===!0&&w.cameras.push(Yt)}}for(let bt=0;bt<P.length;bt++){let Lt=S[bt],Nt=P[bt];Lt!==null&&Nt!==void 0&&Nt.update(Lt,dt,h||c)}W&&W(tt,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),b=null}let Mt=new yf;Mt.setAnimationLoop(ft),this.setAnimationLoop=function(tt){W=tt},this.dispose=function(){}}};function n1(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,xf(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,P,S,F){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),p(g,d)):d.isMeshPhongMaterial?(r(g,d),u(g,d)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&_(g,d,F)):d.isMeshMatcapMaterial?(r(g,d),b(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),M(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(c(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?l(g,d,P,S):d.isSpriteMaterial?h(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===dn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===dn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let P=t.get(d).envMap;if(P&&(g.envMap.value=P,g.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap){g.lightMap.value=d.lightMap;let S=i._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=d.lightMapIntensity*S,e(d.lightMap,g.lightMapTransform)}d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,P,S){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*P,g.scale.value=S*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function p(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),t.get(d).envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function _(g,d,P){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===dn&&g.clearcoatNormalScale.value.negate())),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=P.texture,g.transmissionSamplerSize.value.set(P.width,P.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function b(g,d){d.matcap&&(g.matcap.value=d.matcap)}function M(g,d){let P=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(P.matrixWorld),g.nearDistance.value=P.shadow.camera.near,g.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function i1(i,t,e,n){let s={},r={},c=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(P,S){let F=S.program;n.uniformBlockBinding(P,F)}function h(P,S){let F=s[P.id];F===void 0&&(b(P),F=u(P),s[P.id]=F,P.addEventListener("dispose",g));let V=S.program;n.updateUBOMapping(P,V);let B=t.render.frame;r[P.id]!==B&&(f(P),r[P.id]=B)}function u(P){let S=p();P.__bindingPointIndex=S;let F=i.createBuffer(),V=P.__size,B=P.usage;return i.bindBuffer(i.UNIFORM_BUFFER,F),i.bufferData(i.UNIFORM_BUFFER,V,B),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,F),F}function p(){for(let P=0;P<a;P++)if(c.indexOf(P)===-1)return c.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(P){let S=s[P.id],F=P.uniforms,V=P.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let B=0,C=F.length;B<C;B++){let et=Array.isArray(F[B])?F[B]:[F[B]];for(let w=0,D=et.length;w<D;w++){let z=et[w];if(_(z,B,w,V)===!0){let $=z.__offset,Y=Array.isArray(z.value)?z.value:[z.value],O=0;for(let X=0;X<Y.length;X++){let L=Y[X],j=M(L);typeof L=="number"||typeof L=="boolean"?(z.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,$+O,z.__data)):L.isMatrix3?(z.__data[0]=L.elements[0],z.__data[1]=L.elements[1],z.__data[2]=L.elements[2],z.__data[3]=0,z.__data[4]=L.elements[3],z.__data[5]=L.elements[4],z.__data[6]=L.elements[5],z.__data[7]=0,z.__data[8]=L.elements[6],z.__data[9]=L.elements[7],z.__data[10]=L.elements[8],z.__data[11]=0):(L.toArray(z.__data,O),O+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,$,z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function _(P,S,F,V){let B=P.value,C=S+"_"+F;if(V[C]===void 0)return typeof B=="number"||typeof B=="boolean"?V[C]=B:V[C]=B.clone(),!0;{let et=V[C];if(typeof B=="number"||typeof B=="boolean"){if(et!==B)return V[C]=B,!0}else if(et.equals(B)===!1)return et.copy(B),!0}return!1}function b(P){let S=P.uniforms,F=0,V=16;for(let C=0,et=S.length;C<et;C++){let w=Array.isArray(S[C])?S[C]:[S[C]];for(let D=0,z=w.length;D<z;D++){let $=w[D],Y=Array.isArray($.value)?$.value:[$.value];for(let O=0,X=Y.length;O<X;O++){let L=Y[O],j=M(L),ct=F%V;ct!==0&&V-ct<j.boundary&&(F+=V-ct),$.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=F,F+=j.storage}}}let B=F%V;return B>0&&(F+=V-B),P.__size=F,P.__cache={},this}function M(P){let S={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(S.boundary=4,S.storage=4):P.isVector2?(S.boundary=8,S.storage=8):P.isVector3||P.isColor?(S.boundary=16,S.storage=12):P.isVector4?(S.boundary=16,S.storage=16):P.isMatrix3?(S.boundary=48,S.storage=48):P.isMatrix4?(S.boundary=64,S.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),S}function g(P){let S=P.target;S.removeEventListener("dispose",g);let F=c.indexOf(S.__bindingPointIndex);c.splice(F,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let P in s)i.deleteBuffer(s[P]);c=[],s={},r={}}return{bind:l,update:h,dispose:d}}var Cr=class{constructor(t={}){let{canvas:e=ud(),context:n=null,depth:s=!0,stencil:r=!0,alpha:c=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=c;let _=new Uint32Array(4),b=new Int32Array(4),M=null,g=null,d=[],P=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this._useLegacyLights=!1,this.toneMapping=Fi,this.toneMappingExposure=1;let S=this,F=!1,V=0,B=0,C=null,et=-1,w=null,D=new je,z=new je,$=null,Y=new de(0),O=0,X=e.width,L=e.height,j=1,ct=null,nt=null,W=new je(0,0,X,L),ft=new je(0,0,X,L),Mt=!1,tt=new Ar,dt=!1,bt=!1,Lt=null,Nt=new Ve,ne=new me,ie=new Z,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ge(){return C===null?j:1}let rt=n;function Qe(I,J){for(let at=0;at<I.length;at++){let ot=I[at],K=e.getContext(ot,J);if(K!==null)return K}return null}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",q,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),rt===null){let J=["webgl2","webgl","experimental-webgl"];if(S.isWebGL1Renderer===!0&&J.shift(),rt=Qe(J,I),rt===null)throw Qe(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&rt instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),rt.getShaderPrecisionFormat===void 0&&(rt.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Wt,Qt,Bt,Ue,ae,U,E,st,yt,gt,vt,zt,St,Dt,Ht,Jt,_t,Me,ce,$t,kt,Tt,re,be;function ze(){Wt=new b0(rt),Qt=new g0(rt,Wt,t),Wt.init(Qt),Tt=new t1(rt,Wt,Qt),Bt=new jg(rt,Wt,Qt),Ue=new T0(rt),ae=new kg,U=new Qg(rt,Wt,Bt,ae,Qt,Tt,Ue),E=new x0(S),st=new M0(S),yt=new Dd(rt,Qt),re=new p0(rt,Wt,yt,Qt),gt=new S0(rt,yt,Ue,re),vt=new C0(rt,gt,yt,Ue),ce=new R0(rt,Qt,U),Jt=new _0(ae),zt=new zg(S,E,st,Wt,Qt,re,Jt),St=new n1(S,ae),Dt=new Hg,Ht=new $g(Wt,Qt),Me=new d0(S,E,st,Bt,vt,f,l),_t=new Kg(S,vt,Qt),be=new i1(rt,Ue,Qt,Bt),$t=new m0(rt,Wt,Ue,Qt),kt=new w0(rt,Wt,Ue,Qt),Ue.programs=zt.programs,S.capabilities=Qt,S.extensions=Wt,S.properties=ae,S.renderLists=Dt,S.shadowMap=_t,S.state=Bt,S.info=Ue}ze();let le=new Oc(S,rt);this.xr=le,this.getContext=function(){return rt},this.getContextAttributes=function(){return rt.getContextAttributes()},this.forceContextLoss=function(){let I=Wt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Wt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(I){I!==void 0&&(j=I,this.setSize(X,L,!1))},this.getSize=function(I){return I.set(X,L)},this.setSize=function(I,J,at=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=I,L=J,e.width=Math.floor(I*j),e.height=Math.floor(J*j),at===!0&&(e.style.width=I+"px",e.style.height=J+"px"),this.setViewport(0,0,I,J)},this.getDrawingBufferSize=function(I){return I.set(X*j,L*j).floor()},this.setDrawingBufferSize=function(I,J,at){X=I,L=J,j=at,e.width=Math.floor(I*at),e.height=Math.floor(J*at),this.setViewport(0,0,I,J)},this.getCurrentViewport=function(I){return I.copy(D)},this.getViewport=function(I){return I.copy(W)},this.setViewport=function(I,J,at,ot){I.isVector4?W.set(I.x,I.y,I.z,I.w):W.set(I,J,at,ot),Bt.viewport(D.copy(W).multiplyScalar(j).floor())},this.getScissor=function(I){return I.copy(ft)},this.setScissor=function(I,J,at,ot){I.isVector4?ft.set(I.x,I.y,I.z,I.w):ft.set(I,J,at,ot),Bt.scissor(z.copy(ft).multiplyScalar(j).floor())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(I){Bt.setScissorTest(Mt=I)},this.setOpaqueSort=function(I){ct=I},this.setTransparentSort=function(I){nt=I},this.getClearColor=function(I){return I.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor.apply(Me,arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha.apply(Me,arguments)},this.clear=function(I=!0,J=!0,at=!0){let ot=0;if(I){let K=!1;if(C!==null){let Ct=C.texture.format;K=Ct===ff||Ct===hf||Ct===lf}if(K){let Ct=C.texture.type,Ft=Ct===Bi||Ct===Ui||Ct===Qc||Ct===as||Ct===of||Ct===cf,Gt=Me.getClearColor(),qt=Me.getClearAlpha(),te=Gt.r,jt=Gt.g,ee=Gt.b;Ft?(_[0]=te,_[1]=jt,_[2]=ee,_[3]=qt,rt.clearBufferuiv(rt.COLOR,0,_)):(b[0]=te,b[1]=jt,b[2]=ee,b[3]=qt,rt.clearBufferiv(rt.COLOR,0,b))}else ot|=rt.COLOR_BUFFER_BIT}J&&(ot|=rt.DEPTH_BUFFER_BIT),at&&(ot|=rt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",q,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Dt.dispose(),Ht.dispose(),ae.dispose(),E.dispose(),st.dispose(),vt.dispose(),re.dispose(),be.dispose(),zt.dispose(),le.dispose(),le.removeEventListener("sessionstart",tn),le.removeEventListener("sessionend",Ae),Lt&&(Lt.dispose(),Lt=null),Ne.stop()};function Et(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function q(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let I=Ue.autoReset,J=_t.enabled,at=_t.autoUpdate,ot=_t.needsUpdate,K=_t.type;ze(),Ue.autoReset=I,_t.enabled=J,_t.autoUpdate=at,_t.needsUpdate=ot,_t.type=K}function Pt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function It(I){let J=I.target;J.removeEventListener("dispose",It),Zt(J)}function Zt(I){Xt(I),ae.remove(I)}function Xt(I){let J=ae.get(I).programs;J!==void 0&&(J.forEach(function(at){zt.releaseProgram(at)}),I.isShaderMaterial&&zt.releaseShaderCache(I))}this.renderBufferDirect=function(I,J,at,ot,K,Ct){J===null&&(J=Yt);let Ft=K.isMesh&&K.matrixWorld.determinant()<0,Gt=wn(I,J,at,ot,K);Bt.setMaterial(ot,Ft);let qt=at.index,te=1;if(ot.wireframe===!0){if(qt=gt.getWireframeAttribute(at),qt===void 0)return;te=2}let jt=at.drawRange,ee=at.attributes.position,_e=jt.start*te,we=(jt.start+jt.count)*te;Ct!==null&&(_e=Math.max(_e,Ct.start*te),we=Math.min(we,(Ct.start+Ct.count)*te)),qt!==null?(_e=Math.max(_e,0),we=Math.min(we,qt.count)):ee!=null&&(_e=Math.max(_e,0),we=Math.min(we,ee.count));let fe=we-_e;if(fe<0||fe===1/0)return;re.setup(K,ot,Gt,at,qt);let Tn,Pe=$t;if(qt!==null&&(Tn=yt.get(qt),Pe=kt,Pe.setIndex(Tn)),K.isMesh)ot.wireframe===!0?(Bt.setLineWidth(ot.wireframeLinewidth*ge()),Pe.setMode(rt.LINES)):Pe.setMode(rt.TRIANGLES);else if(K.isLine){let se=ot.linewidth;se===void 0&&(se=1),Bt.setLineWidth(se*ge()),K.isLineSegments?Pe.setMode(rt.LINES):K.isLineLoop?Pe.setMode(rt.LINE_LOOP):Pe.setMode(rt.LINE_STRIP)}else K.isPoints?Pe.setMode(rt.POINTS):K.isSprite&&Pe.setMode(rt.TRIANGLES);if(K.isBatchedMesh)Pe.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else if(K.isInstancedMesh)Pe.renderInstances(_e,fe,K.count);else if(at.isInstancedBufferGeometry){let se=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Re=Math.min(at.instanceCount,se);Pe.renderInstances(_e,fe,Re)}else Pe.render(_e,fe)};function Te(I,J,at){I.transparent===!0&&I.side===qn&&I.forceSinglePass===!1?(I.side=dn,I.needsUpdate=!0,ii(I,J,at),I.side=zi,I.needsUpdate=!0,ii(I,J,at),I.side=qn):ii(I,J,at)}this.compile=function(I,J,at=null){at===null&&(at=I),g=Ht.get(at),g.init(),P.push(g),at.traverseVisible(function(K){K.isLight&&K.layers.test(J.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),I!==at&&I.traverseVisible(function(K){K.isLight&&K.layers.test(J.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),g.setupLights(S._useLegacyLights);let ot=new Set;return I.traverse(function(K){let Ct=K.material;if(Ct)if(Array.isArray(Ct))for(let Ft=0;Ft<Ct.length;Ft++){let Gt=Ct[Ft];Te(Gt,at,K),ot.add(Gt)}else Te(Ct,at,K),ot.add(Ct)}),P.pop(),g=null,ot},this.compileAsync=function(I,J,at=null){let ot=this.compile(I,J,at);return new Promise(K=>{function Ct(){if(ot.forEach(function(Ft){ae.get(Ft).currentProgram.isReady()&&ot.delete(Ft)}),ot.size===0){K(I);return}setTimeout(Ct,10)}Wt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Ee=null;function ye(I){Ee&&Ee(I)}function tn(){Ne.stop()}function Ae(){Ne.start()}let Ne=new yf;Ne.setAnimationLoop(ye),typeof self<"u"&&Ne.setContext(self),this.setAnimationLoop=function(I){Ee=I,le.setAnimationLoop(I),I===null?Ne.stop():Ne.start()},le.addEventListener("sessionstart",tn),le.addEventListener("sessionend",Ae),this.render=function(I,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(J),J=le.getCamera()),I.isScene===!0&&I.onBeforeRender(S,I,J,C),g=Ht.get(I,P.length),g.init(),P.push(g),Nt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),tt.setFromProjectionMatrix(Nt),bt=this.localClippingEnabled,dt=Jt.init(this.clippingPlanes,bt),M=Dt.get(I,d.length),M.init(),d.push(M),In(I,J,0,S.sortObjects),M.finish(),S.sortObjects===!0&&M.sort(ct,nt),this.info.render.frame++,dt===!0&&Jt.beginShadows();let at=g.state.shadowsArray;if(_t.render(at,I,J),dt===!0&&Jt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Me.render(M,I),g.setupLights(S._useLegacyLights),J.isArrayCamera){let ot=J.cameras;for(let K=0,Ct=ot.length;K<Ct;K++){let Ft=ot[K];zn(M,I,Ft,Ft.viewport)}}else zn(M,I,J);C!==null&&(U.updateMultisampleRenderTarget(C),U.updateRenderTargetMipmap(C)),I.isScene===!0&&I.onAfterRender(S,I,J),re.resetDefaultState(),et=-1,w=null,P.pop(),P.length>0?g=P[P.length-1]:g=null,d.pop(),d.length>0?M=d[d.length-1]:M=null};function In(I,J,at,ot){if(I.visible===!1)return;if(I.layers.test(J.layers)){if(I.isGroup)at=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(J);else if(I.isLight)g.pushLight(I),I.castShadow&&g.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||tt.intersectsSprite(I)){ot&&ie.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Nt);let Ft=vt.update(I),Gt=I.material;Gt.visible&&M.push(I,Ft,Gt,at,ie.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||tt.intersectsObject(I))){let Ft=vt.update(I),Gt=I.material;if(ot&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),ie.copy(I.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),ie.copy(Ft.boundingSphere.center)),ie.applyMatrix4(I.matrixWorld).applyMatrix4(Nt)),Array.isArray(Gt)){let qt=Ft.groups;for(let te=0,jt=qt.length;te<jt;te++){let ee=qt[te],_e=Gt[ee.materialIndex];_e&&_e.visible&&M.push(I,Ft,_e,at,ie.z,ee)}}else Gt.visible&&M.push(I,Ft,Gt,at,ie.z,null)}}let Ct=I.children;for(let Ft=0,Gt=Ct.length;Ft<Gt;Ft++)In(Ct[Ft],J,at,ot)}function zn(I,J,at,ot){let K=I.opaque,Ct=I.transmissive,Ft=I.transparent;g.setupLightsView(at),dt===!0&&Jt.setGlobalState(S.clippingPlanes,at),Ct.length>0&&fo(K,Ct,J,at),ot&&Bt.viewport(D.copy(ot)),K.length>0&&Mi(K,J,at),Ct.length>0&&Mi(Ct,J,at),Ft.length>0&&Mi(Ft,J,at),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function fo(I,J,at,ot){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;let Ct=Qt.isWebGL2;Lt===null&&(Lt=new _i(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")?Er:Bi,minFilter:Tr,samples:Ct?4:0})),S.getDrawingBufferSize(ne),Ct?Lt.setSize(ne.x,ne.y):Lt.setSize(Mc(ne.x),Mc(ne.y));let Ft=S.getRenderTarget();S.setRenderTarget(Lt),S.getClearColor(Y),O=S.getClearAlpha(),O<1&&S.setClearColor(16777215,.5),S.clear();let Gt=S.toneMapping;S.toneMapping=Fi,Mi(I,at,ot),U.updateMultisampleRenderTarget(Lt),U.updateRenderTargetMipmap(Lt);let qt=!1;for(let te=0,jt=J.length;te<jt;te++){let ee=J[te],_e=ee.object,we=ee.geometry,fe=ee.material,Tn=ee.group;if(fe.side===qn&&_e.layers.test(ot.layers)){let Pe=fe.side;fe.side=dn,fe.needsUpdate=!0,jn(_e,at,ot,we,fe,Tn),fe.side=Pe,fe.needsUpdate=!0,qt=!0}}qt===!0&&(U.updateMultisampleRenderTarget(Lt),U.updateRenderTargetMipmap(Lt)),S.setRenderTarget(Ft),S.setClearColor(Y,O),S.toneMapping=Gt}function Mi(I,J,at){let ot=J.isScene===!0?J.overrideMaterial:null;for(let K=0,Ct=I.length;K<Ct;K++){let Ft=I[K],Gt=Ft.object,qt=Ft.geometry,te=ot===null?Ft.material:ot,jt=Ft.group;Gt.layers.test(at.layers)&&jn(Gt,J,at,qt,te,jt)}}function jn(I,J,at,ot,K,Ct){I.onBeforeRender(S,J,at,ot,K,Ct),I.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),K.onBeforeRender(S,J,at,ot,I,Ct),K.transparent===!0&&K.side===qn&&K.forceSinglePass===!1?(K.side=dn,K.needsUpdate=!0,S.renderBufferDirect(at,J,ot,K,I,Ct),K.side=zi,K.needsUpdate=!0,S.renderBufferDirect(at,J,ot,K,I,Ct),K.side=qn):S.renderBufferDirect(at,J,ot,K,I,Ct),I.onAfterRender(S,J,at,ot,K,Ct)}function ii(I,J,at){J.isScene!==!0&&(J=Yt);let ot=ae.get(I),K=g.state.lights,Ct=g.state.shadowsArray,Ft=K.state.version,Gt=zt.getParameters(I,K.state,Ct,J,at),qt=zt.getProgramCacheKey(Gt),te=ot.programs;ot.environment=I.isMeshStandardMaterial?J.environment:null,ot.fog=J.fog,ot.envMap=(I.isMeshStandardMaterial?st:E).get(I.envMap||ot.environment),te===void 0&&(I.addEventListener("dispose",It),te=new Map,ot.programs=te);let jt=te.get(qt);if(jt!==void 0){if(ot.currentProgram===jt&&ot.lightsStateVersion===Ft)return bi(I,Gt),jt}else Gt.uniforms=zt.getUniforms(I),I.onBuild(at,Gt,S),I.onBeforeCompile(Gt,S),jt=zt.acquireProgram(Gt,qt),te.set(qt,jt),ot.uniforms=Gt.uniforms;let ee=ot.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(ee.clippingPlanes=Jt.uniform),bi(I,Gt),ot.needsLights=Ln(I),ot.lightsStateVersion=Ft,ot.needsLights&&(ee.ambientLightColor.value=K.state.ambient,ee.lightProbe.value=K.state.probe,ee.directionalLights.value=K.state.directional,ee.directionalLightShadows.value=K.state.directionalShadow,ee.spotLights.value=K.state.spot,ee.spotLightShadows.value=K.state.spotShadow,ee.rectAreaLights.value=K.state.rectArea,ee.ltc_1.value=K.state.rectAreaLTC1,ee.ltc_2.value=K.state.rectAreaLTC2,ee.pointLights.value=K.state.point,ee.pointLightShadows.value=K.state.pointShadow,ee.hemisphereLights.value=K.state.hemi,ee.directionalShadowMap.value=K.state.directionalShadowMap,ee.directionalShadowMatrix.value=K.state.directionalShadowMatrix,ee.spotShadowMap.value=K.state.spotShadowMap,ee.spotLightMatrix.value=K.state.spotLightMatrix,ee.spotLightMap.value=K.state.spotLightMap,ee.pointShadowMap.value=K.state.pointShadowMap,ee.pointShadowMatrix.value=K.state.pointShadowMatrix),ot.currentProgram=jt,ot.uniformsList=null,jt}function Or(I){if(I.uniformsList===null){let J=I.currentProgram.getUniforms();I.uniformsList=Ys.seqWithValue(J.seq,I.uniforms)}return I.uniformsList}function bi(I,J){let at=ae.get(I);at.outputColorSpace=J.outputColorSpace,at.batching=J.batching,at.instancing=J.instancing,at.instancingColor=J.instancingColor,at.skinning=J.skinning,at.morphTargets=J.morphTargets,at.morphNormals=J.morphNormals,at.morphColors=J.morphColors,at.morphTargetsCount=J.morphTargetsCount,at.numClippingPlanes=J.numClippingPlanes,at.numIntersection=J.numClipIntersection,at.vertexAlphas=J.vertexAlphas,at.vertexTangents=J.vertexTangents,at.toneMapping=J.toneMapping}function wn(I,J,at,ot,K){J.isScene!==!0&&(J=Yt),U.resetTextureUnits();let Ct=J.fog,Ft=ot.isMeshStandardMaterial?J.environment:null,Gt=C===null?S.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:gi,qt=(ot.isMeshStandardMaterial?st:E).get(ot.envMap||Ft),te=ot.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,jt=!!at.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),ee=!!at.morphAttributes.position,_e=!!at.morphAttributes.normal,we=!!at.morphAttributes.color,fe=Fi;ot.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(fe=S.toneMapping);let Tn=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Pe=Tn!==void 0?Tn.length:0,se=ae.get(ot),Re=g.state.lights;if(dt===!0&&(bt===!0||I!==w)){let $e=I===w&&ot.id===et;Jt.setState(ot,I,$e)}let Ie=!1;ot.version===se.__version?(se.needsLights&&se.lightsStateVersion!==Re.state.version||se.outputColorSpace!==Gt||K.isBatchedMesh&&se.batching===!1||!K.isBatchedMesh&&se.batching===!0||K.isInstancedMesh&&se.instancing===!1||!K.isInstancedMesh&&se.instancing===!0||K.isSkinnedMesh&&se.skinning===!1||!K.isSkinnedMesh&&se.skinning===!0||K.isInstancedMesh&&se.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&se.instancingColor===!1&&K.instanceColor!==null||se.envMap!==qt||ot.fog===!0&&se.fog!==Ct||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==Jt.numPlanes||se.numIntersection!==Jt.numIntersection)||se.vertexAlphas!==te||se.vertexTangents!==jt||se.morphTargets!==ee||se.morphNormals!==_e||se.morphColors!==we||se.toneMapping!==fe||Qt.isWebGL2===!0&&se.morphTargetsCount!==Pe)&&(Ie=!0):(Ie=!0,se.__version=ot.version);let cn=se.currentProgram;Ie===!0&&(cn=ii(ot,J,K));let Gn=!1,ln=!1,yn=!1,Le=cn.getUniforms(),En=se.uniforms;if(Bt.useProgram(cn.program)&&(Gn=!0,ln=!0,yn=!0),ot.id!==et&&(et=ot.id,ln=!0),Gn||w!==I){Le.setValue(rt,"projectionMatrix",I.projectionMatrix),Le.setValue(rt,"viewMatrix",I.matrixWorldInverse);let $e=Le.map.cameraPosition;$e!==void 0&&$e.setValue(rt,ie.setFromMatrixPosition(I.matrixWorld)),Qt.logarithmicDepthBuffer&&Le.setValue(rt,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Le.setValue(rt,"isOrthographic",I.isOrthographicCamera===!0),w!==I&&(w=I,ln=!0,yn=!0)}if(K.isSkinnedMesh){Le.setOptional(rt,K,"bindMatrix"),Le.setOptional(rt,K,"bindMatrixInverse");let $e=K.skeleton;$e&&(Qt.floatVertexTextures?($e.boneTexture===null&&$e.computeBoneTexture(),Le.setValue(rt,"boneTexture",$e.boneTexture,U)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}K.isBatchedMesh&&(Le.setOptional(rt,K,"batchingTexture"),Le.setValue(rt,"batchingTexture",K._matricesTexture,U));let Qn=at.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0&&Qt.isWebGL2===!0)&&ce.update(K,at,cn),(ln||se.receiveShadow!==K.receiveShadow)&&(se.receiveShadow=K.receiveShadow,Le.setValue(rt,"receiveShadow",K.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(En.envMap.value=qt,En.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),ln&&(Le.setValue(rt,"toneMappingExposure",S.toneMappingExposure),se.needsLights&&kn(En,yn),Ct&&ot.fog===!0&&St.refreshFogUniforms(En,Ct),St.refreshMaterialUniforms(En,ot,j,L,Lt),Ys.upload(rt,Or(se),En,U)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Ys.upload(rt,Or(se),En,U),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Le.setValue(rt,"center",K.center),Le.setValue(rt,"modelViewMatrix",K.modelViewMatrix),Le.setValue(rt,"normalMatrix",K.normalMatrix),Le.setValue(rt,"modelMatrix",K.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){let $e=ot.uniformsGroups;for(let Vi=0,gs=$e.length;Vi<gs;Vi++)if(Qt.isWebGL2){let Wi=$e[Vi];be.update(Wi,cn),be.bind(Wi,cn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return cn}function kn(I,J){I.ambientLightColor.needsUpdate=J,I.lightProbe.needsUpdate=J,I.directionalLights.needsUpdate=J,I.directionalLightShadows.needsUpdate=J,I.pointLights.needsUpdate=J,I.pointLightShadows.needsUpdate=J,I.spotLights.needsUpdate=J,I.spotLightShadows.needsUpdate=J,I.rectAreaLights.needsUpdate=J,I.hemisphereLights.needsUpdate=J}function Ln(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,J,at){ae.get(I.texture).__webglTexture=J,ae.get(I.depthTexture).__webglTexture=at;let ot=ae.get(I);ot.__hasExternalTextures=!0,ot.__hasExternalTextures&&(ot.__autoAllocateDepthBuffer=at===void 0,ot.__autoAllocateDepthBuffer||Wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(I,J){let at=ae.get(I);at.__webglFramebuffer=J,at.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(I,J=0,at=0){C=I,V=J,B=at;let ot=!0,K=null,Ct=!1,Ft=!1;if(I){let qt=ae.get(I);qt.__useDefaultFramebuffer!==void 0?(Bt.bindFramebuffer(rt.FRAMEBUFFER,null),ot=!1):qt.__webglFramebuffer===void 0?U.setupRenderTarget(I):qt.__hasExternalTextures&&U.rebindTextures(I,ae.get(I.texture).__webglTexture,ae.get(I.depthTexture).__webglTexture);let te=I.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Ft=!0);let jt=ae.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(jt[J])?K=jt[J][at]:K=jt[J],Ct=!0):Qt.isWebGL2&&I.samples>0&&U.useMultisampledRTT(I)===!1?K=ae.get(I).__webglMultisampledFramebuffer:Array.isArray(jt)?K=jt[at]:K=jt,D.copy(I.viewport),z.copy(I.scissor),$=I.scissorTest}else D.copy(W).multiplyScalar(j).floor(),z.copy(ft).multiplyScalar(j).floor(),$=Mt;if(Bt.bindFramebuffer(rt.FRAMEBUFFER,K)&&Qt.drawBuffers&&ot&&Bt.drawBuffers(I,K),Bt.viewport(D),Bt.scissor(z),Bt.setScissorTest($),Ct){let qt=ae.get(I.texture);rt.framebufferTexture2D(rt.FRAMEBUFFER,rt.COLOR_ATTACHMENT0,rt.TEXTURE_CUBE_MAP_POSITIVE_X+J,qt.__webglTexture,at)}else if(Ft){let qt=ae.get(I.texture),te=J||0;rt.framebufferTextureLayer(rt.FRAMEBUFFER,rt.COLOR_ATTACHMENT0,qt.__webglTexture,at||0,te)}et=-1},this.readRenderTargetPixels=function(I,J,at,ot,K,Ct,Ft){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=ae.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ft!==void 0&&(Gt=Gt[Ft]),Gt){Bt.bindFramebuffer(rt.FRAMEBUFFER,Gt);try{let qt=I.texture,te=qt.format,jt=qt.type;if(te!==$n&&Tt.convert(te)!==rt.getParameter(rt.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ee=jt===Er&&(Wt.has("EXT_color_buffer_half_float")||Qt.isWebGL2&&Wt.has("EXT_color_buffer_float"));if(jt!==Bi&&Tt.convert(jt)!==rt.getParameter(rt.IMPLEMENTATION_COLOR_READ_TYPE)&&!(jt===Ni&&(Qt.isWebGL2||Wt.has("OES_texture_float")||Wt.has("WEBGL_color_buffer_float")))&&!ee){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=I.width-ot&&at>=0&&at<=I.height-K&&rt.readPixels(J,at,ot,K,Tt.convert(te),Tt.convert(jt),Ct)}finally{let qt=C!==null?ae.get(C).__webglFramebuffer:null;Bt.bindFramebuffer(rt.FRAMEBUFFER,qt)}}},this.copyFramebufferToTexture=function(I,J,at=0){let ot=Math.pow(2,-at),K=Math.floor(J.image.width*ot),Ct=Math.floor(J.image.height*ot);U.setTexture2D(J,0),rt.copyTexSubImage2D(rt.TEXTURE_2D,at,0,0,I.x,I.y,K,Ct),Bt.unbindTexture()},this.copyTextureToTexture=function(I,J,at,ot=0){let K=J.image.width,Ct=J.image.height,Ft=Tt.convert(at.format),Gt=Tt.convert(at.type);U.setTexture2D(at,0),rt.pixelStorei(rt.UNPACK_FLIP_Y_WEBGL,at.flipY),rt.pixelStorei(rt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,at.premultiplyAlpha),rt.pixelStorei(rt.UNPACK_ALIGNMENT,at.unpackAlignment),J.isDataTexture?rt.texSubImage2D(rt.TEXTURE_2D,ot,I.x,I.y,K,Ct,Ft,Gt,J.image.data):J.isCompressedTexture?rt.compressedTexSubImage2D(rt.TEXTURE_2D,ot,I.x,I.y,J.mipmaps[0].width,J.mipmaps[0].height,Ft,J.mipmaps[0].data):rt.texSubImage2D(rt.TEXTURE_2D,ot,I.x,I.y,Ft,Gt,J.image),ot===0&&at.generateMipmaps&&rt.generateMipmap(rt.TEXTURE_2D),Bt.unbindTexture()},this.copyTextureToTexture3D=function(I,J,at,ot,K=0){if(S.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ct=I.max.x-I.min.x+1,Ft=I.max.y-I.min.y+1,Gt=I.max.z-I.min.z+1,qt=Tt.convert(ot.format),te=Tt.convert(ot.type),jt;if(ot.isData3DTexture)U.setTexture3D(ot,0),jt=rt.TEXTURE_3D;else if(ot.isDataArrayTexture||ot.isCompressedArrayTexture)U.setTexture2DArray(ot,0),jt=rt.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}rt.pixelStorei(rt.UNPACK_FLIP_Y_WEBGL,ot.flipY),rt.pixelStorei(rt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ot.premultiplyAlpha),rt.pixelStorei(rt.UNPACK_ALIGNMENT,ot.unpackAlignment);let ee=rt.getParameter(rt.UNPACK_ROW_LENGTH),_e=rt.getParameter(rt.UNPACK_IMAGE_HEIGHT),we=rt.getParameter(rt.UNPACK_SKIP_PIXELS),fe=rt.getParameter(rt.UNPACK_SKIP_ROWS),Tn=rt.getParameter(rt.UNPACK_SKIP_IMAGES),Pe=at.isCompressedTexture?at.mipmaps[K]:at.image;rt.pixelStorei(rt.UNPACK_ROW_LENGTH,Pe.width),rt.pixelStorei(rt.UNPACK_IMAGE_HEIGHT,Pe.height),rt.pixelStorei(rt.UNPACK_SKIP_PIXELS,I.min.x),rt.pixelStorei(rt.UNPACK_SKIP_ROWS,I.min.y),rt.pixelStorei(rt.UNPACK_SKIP_IMAGES,I.min.z),at.isDataTexture||at.isData3DTexture?rt.texSubImage3D(jt,K,J.x,J.y,J.z,Ct,Ft,Gt,qt,te,Pe.data):at.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),rt.compressedTexSubImage3D(jt,K,J.x,J.y,J.z,Ct,Ft,Gt,qt,Pe.data)):rt.texSubImage3D(jt,K,J.x,J.y,J.z,Ct,Ft,Gt,qt,te,Pe),rt.pixelStorei(rt.UNPACK_ROW_LENGTH,ee),rt.pixelStorei(rt.UNPACK_IMAGE_HEIGHT,_e),rt.pixelStorei(rt.UNPACK_SKIP_PIXELS,we),rt.pixelStorei(rt.UNPACK_SKIP_ROWS,fe),rt.pixelStorei(rt.UNPACK_SKIP_IMAGES,Tn),K===0&&ot.generateMipmaps&&rt.generateMipmap(jt),Bt.unbindTexture()},this.initTexture=function(I){I.isCubeTexture?U.setTextureCube(I,0):I.isData3DTexture?U.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?U.setTexture2DArray(I,0):U.setTexture2D(I,0),Bt.unbindTexture()},this.resetState=function(){V=0,B=0,C=null,Bt.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===tl?"display-p3":"srgb",e.unpackColorSpace=Ce.workingColorSpace===io?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===rn?cs:df}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===cs?rn:gi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Fc=class extends Cr{};Fc.prototype.isWebGL1Renderer=!0;var Ja=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new de(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ka=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Pr=class extends an{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gs=new Ve,Qh=new Ve,Ca=[],tf=new xi,s1=new Ve,Mr=new Ge,br=new ls,Qs=class extends Ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,s1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),tf.copy(t.boundingBox).applyMatrix4(Gs),this.boundingBox.union(tf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ls),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),br.copy(t.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(n),t.ray.intersectsSphere(br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gs),Qh.multiplyMatrices(n,Gs),Mr.matrixWorld=Qh,Mr.raycast(t,Ca);for(let c=0,a=Ca.length;c<a;c++){let l=Ca[c];l.instanceId=r,l.object=this,e.push(l)}Ca.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Pr(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ja=class i extends Sn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],c=[],a=[],l=[],h=new Z,u=new me;c.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,f=3;p<=e;p++,f+=3){let _=n+p/e*s;h.x=t*Math.cos(_),h.y=t*Math.sin(_),c.push(h.x,h.y,h.z),a.push(0,0,1),u.x=(c[f]/t+1)/2,u.y=(c[f+1]/t+1)/2,l.push(u.x,u.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(a,3)),this.setAttribute("uv",new Be(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cn=class i extends Sn{constructor(t=1,e=1,n=1,s=32,r=1,c=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:c,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],p=[],f=[],_=[],b=0,M=[],g=n/2,d=0;P(),c===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Be(p,3)),this.setAttribute("normal",new Be(f,3)),this.setAttribute("uv",new Be(_,2));function P(){let F=new Z,V=new Z,B=0,C=(e-t)/n;for(let et=0;et<=r;et++){let w=[],D=et/r,z=D*(e-t)+t;for(let $=0;$<=s;$++){let Y=$/s,O=Y*l+a,X=Math.sin(O),L=Math.cos(O);V.x=z*X,V.y=-D*n+g,V.z=z*L,p.push(V.x,V.y,V.z),F.set(X,C,L).normalize(),f.push(F.x,F.y,F.z),_.push(Y,1-D),w.push(b++)}M.push(w)}for(let et=0;et<s;et++)for(let w=0;w<r;w++){let D=M[w][et],z=M[w+1][et],$=M[w+1][et+1],Y=M[w][et+1];u.push(D,z,Y),u.push(z,$,Y),B+=6}h.addGroup(d,B,0),d+=B}function S(F){let V=b,B=new me,C=new Z,et=0,w=F===!0?t:e,D=F===!0?1:-1;for(let $=1;$<=s;$++)p.push(0,g*D,0),f.push(0,D,0),_.push(.5,.5),b++;let z=b;for(let $=0;$<=s;$++){let O=$/s*l+a,X=Math.cos(O),L=Math.sin(O);C.x=w*L,C.y=g*D,C.z=w*X,p.push(C.x,C.y,C.z),f.push(0,D,0),B.x=X*.5+.5,B.y=L*.5*D+.5,_.push(B.x,B.y),b++}for(let $=0;$<s;$++){let Y=V+$,O=z+$;F===!0?u.push(O,O+1,Y):u.push(O+1,O,Y),et+=3}h.addGroup(d,et,F===!0?1:2),d+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ir=class i extends Cn{constructor(t=1,e=1,n=32,s=1,r=!1,c=0,a=Math.PI*2){super(0,t,e,n,s,r,c,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:c,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bc=class i extends Sn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],c=[];a(s),h(n),u(),this.setAttribute("position",new Be(r,3)),this.setAttribute("normal",new Be(r.slice(),3)),this.setAttribute("uv",new Be(c,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(P){let S=new Z,F=new Z,V=new Z;for(let B=0;B<e.length;B+=3)_(e[B+0],S),_(e[B+1],F),_(e[B+2],V),l(S,F,V,P)}function l(P,S,F,V){let B=V+1,C=[];for(let et=0;et<=B;et++){C[et]=[];let w=P.clone().lerp(F,et/B),D=S.clone().lerp(F,et/B),z=B-et;for(let $=0;$<=z;$++)$===0&&et===B?C[et][$]=w:C[et][$]=w.clone().lerp(D,$/z)}for(let et=0;et<B;et++)for(let w=0;w<2*(B-et)-1;w++){let D=Math.floor(w/2);w%2===0?(f(C[et][D+1]),f(C[et+1][D]),f(C[et][D])):(f(C[et][D+1]),f(C[et+1][D+1]),f(C[et+1][D]))}}function h(P){let S=new Z;for(let F=0;F<r.length;F+=3)S.x=r[F+0],S.y=r[F+1],S.z=r[F+2],S.normalize().multiplyScalar(P),r[F+0]=S.x,r[F+1]=S.y,r[F+2]=S.z}function u(){let P=new Z;for(let S=0;S<r.length;S+=3){P.x=r[S+0],P.y=r[S+1],P.z=r[S+2];let F=g(P)/2/Math.PI+.5,V=d(P)/Math.PI+.5;c.push(F,1-V)}b(),p()}function p(){for(let P=0;P<c.length;P+=6){let S=c[P+0],F=c[P+2],V=c[P+4],B=Math.max(S,F,V),C=Math.min(S,F,V);B>.9&&C<.1&&(S<.2&&(c[P+0]+=1),F<.2&&(c[P+2]+=1),V<.2&&(c[P+4]+=1))}}function f(P){r.push(P.x,P.y,P.z)}function _(P,S){let F=P*3;S.x=t[F+0],S.y=t[F+1],S.z=t[F+2]}function b(){let P=new Z,S=new Z,F=new Z,V=new Z,B=new me,C=new me,et=new me;for(let w=0,D=0;w<r.length;w+=9,D+=6){P.set(r[w+0],r[w+1],r[w+2]),S.set(r[w+3],r[w+4],r[w+5]),F.set(r[w+6],r[w+7],r[w+8]),B.set(c[D+0],c[D+1]),C.set(c[D+2],c[D+3]),et.set(c[D+4],c[D+5]),V.copy(P).add(S).add(F).divideScalar(3);let z=g(V);M(B,D+0,P,z),M(C,D+2,S,z),M(et,D+4,F,z)}}function M(P,S,F,V){V<0&&P.x===1&&(c[S]=P.x-1),F.x===0&&F.z===0&&(c[S]=V/2/Math.PI+.5)}function g(P){return Math.atan2(P.z,-P.x)}function d(P){return Math.atan2(-P.y,Math.sqrt(P.x*P.x+P.z*P.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var tr=class i extends Bc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var us=class i extends Sn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,c=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:c,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(c+a,Math.PI),h=0,u=[],p=new Z,f=new Z,_=[],b=[],M=[],g=[];for(let d=0;d<=n;d++){let P=[],S=d/n,F=0;d===0&&c===0?F=.5/e:d===n&&l===Math.PI&&(F=-.5/e);for(let V=0;V<=e;V++){let B=V/e;p.x=-t*Math.cos(s+B*r)*Math.sin(c+S*a),p.y=t*Math.cos(c+S*a),p.z=t*Math.sin(s+B*r)*Math.sin(c+S*a),b.push(p.x,p.y,p.z),f.copy(p).normalize(),M.push(f.x,f.y,f.z),g.push(B+F,1-S),P.push(h++)}u.push(P)}for(let d=0;d<n;d++)for(let P=0;P<e;P++){let S=u[d][P+1],F=u[d][P],V=u[d+1][P],B=u[d+1][P+1];(d!==0||c>0)&&_.push(S,F,B),(d!==n-1||l<Math.PI)&&_.push(F,V,B)}this.setIndex(_),this.setAttribute("position",new Be(b,3)),this.setAttribute("normal",new Be(M,3)),this.setAttribute("uv",new Be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Pn=class i extends Sn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let c=[],a=[],l=[],h=[],u=new Z,p=new Z,f=new Z;for(let _=0;_<=n;_++)for(let b=0;b<=s;b++){let M=b/s*r,g=_/n*Math.PI*2;p.x=(t+e*Math.cos(g))*Math.cos(M),p.y=(t+e*Math.cos(g))*Math.sin(M),p.z=e*Math.sin(g),a.push(p.x,p.y,p.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),f.subVectors(p,u).normalize(),l.push(f.x,f.y,f.z),h.push(b/s),h.push(_/n)}for(let _=1;_<=n;_++)for(let b=1;b<=s;b++){let M=(s+1)*_+b-1,g=(s+1)*(_-1)+b-1,d=(s+1)*(_-1)+b,P=(s+1)*_+b;c.push(M,g,P),c.push(g,d,P)}this.setIndex(c),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(l,3)),this.setAttribute("uv",new Be(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ds=class extends hs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pf,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Pa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function r1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var er=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let c;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}c=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}c=n,n=0;break e}break n}for(;n<c;){let a=n+c>>>1;t<e[a]?c=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let c=0;c!==s;++c)e[c]=n[r+c];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zc=class extends er{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lh,endingEnd:lh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,c=t+1,a=s[r],l=s[c];if(a===void 0)switch(this.getSettings_().endingStart){case hh:r=t,a=2*e-n;break;case fh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case hh:c=t,l=2*n-e;break;case fh:c=1,l=n+s[1]-s[0];break;default:c=t-1,l=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*u,this._offsetNext=c*u}interpolate_(t,e,n,s){let r=this.resultBuffer,c=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,u=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,_=this._weightNext,b=(n-e)/(s-e),M=b*b,g=M*b,d=-f*g+2*f*M-f*b,P=(1+f)*g+(-1.5-2*f)*M+(-.5+f)*b+1,S=(-1-_)*g+(1.5+_)*M+.5*b,F=_*g-_*M;for(let V=0;V!==a;++V)r[V]=d*c[u+V]+P*c[h+V]+S*c[l+V]+F*c[p+V];return r}},kc=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,c=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,u=(n-e)/(s-e),p=1-u;for(let f=0;f!==a;++f)r[f]=c[h+f]*p+c[l+f]*u;return r}},Gc=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pa(e,this.TimeBufferType),this.values=Pa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Pa(t.times,Array),values:Pa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case La:e=this.InterpolantFactoryMethodDiscrete;break;case Da:e=this.InterpolantFactoryMethodLinear;break;case Go:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return La;case this.InterpolantFactoryMethodLinear:return Da;case this.InterpolantFactoryMethodSmooth:return Go}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,c=s-1;for(;r!==s&&n[r]<t;)++r;for(;c!==-1&&n[c]>e;)--c;if(++c,r!==0||c!==s){r>=c&&(c=Math.max(c,1),r=c-1);let a=this.getValueSize();this.times=n.slice(r,c),this.values=this.values.slice(r*a,c*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let c=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(c!==null&&c>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,c),t=!1;break}c=l}if(s!==void 0&&r1(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Go,r=t.length-1,c=1;for(let a=1;a<r;++a){let l=!1,h=t[a],u=t[a+1];if(h!==u&&(a!==1||h!==t[0]))if(s)l=!0;else{let p=a*n,f=p-n,_=p+n;for(let b=0;b!==n;++b){let M=e[p+b];if(M!==e[f+b]||M!==e[_+b]){l=!0;break}}}if(l){if(a!==c){t[c]=t[a];let p=a*n,f=c*n;for(let _=0;_!==n;++_)e[f+_]=e[p+_]}++c}}if(r>0){t[c]=t[r];for(let a=r*n,l=c*n,h=0;h!==n;++h)e[l+h]=e[a+h];++c}return c!==t.length?(this.times=t.slice(0,c),this.values=e.slice(0,c*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=Da;var ps=class extends Kn{};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=La;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends Kn{};Hc.prototype.ValueTypeName="color";var Vc=class extends Kn{};Vc.prototype.ValueTypeName="number";var Wc=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,c=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),h=t*a;for(let u=h+a;h!==u;h+=4)Jn.slerpFlat(r,0,c,h-a,c,h,l);return r}},Lr=class extends Kn{InterpolantFactoryMethodLinear(t){return new Wc(this.times,this.values,this.getValueSize(),t)}};Lr.prototype.ValueTypeName="quaternion";Lr.prototype.DefaultInterpolation=Da;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Kn{};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=La;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends Kn{};Xc.prototype.ValueTypeName="vector";var qc=class{constructor(t,e,n){let s=this,r=!1,c=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,c,a),r=!0},this.itemEnd=function(u){c++,s.onProgress!==void 0&&s.onProgress(u,c,a),c===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return h.push(u,p),this},this.removeHandler=function(u){let p=h.indexOf(u);return p!==-1&&h.splice(p,2),this},this.getHandler=function(u){for(let p=0,f=h.length;p<f;p+=2){let _=h[p],b=h[p+1];if(_.global&&(_.lastIndex=0),_.test(u))return b}return null}}},a1=new qc,Yc=class{constructor(t){this.manager=t!==void 0?t:a1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Yc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qa=class extends on{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new de(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},to=class extends Qa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},uc=new Ve,ef=new Z,nf=new Z,$c=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ef.setFromMatrixPosition(t.matrixWorld),e.position.copy(ef),nf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nf),e.updateMatrixWorld(),uc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(uc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Zc=class extends $c{constructor(){super(new Ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},eo=class extends Qa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new Zc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var nl="\\[\\]\\.:\\/",o1=new RegExp("["+nl+"]","g"),il="[^"+nl+"]",c1="[^"+nl.replace("\\.","")+"]",l1=/((?:WC+[\/:])*)/.source.replace("WC",il),h1=/(WCOD+)?/.source.replace("WCOD",c1),f1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",il),u1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",il),d1=new RegExp("^"+l1+h1+f1+u1+"$"),p1=["material","materials","bones","map"],Jc=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(o1,"")}static parseTrackName(t){let e=d1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);p1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let c=0;c<r.length;c++){let a=r[c];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let c=t[s];if(c===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=r}else c.fromArray!==void 0&&c.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(l=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Jc;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function sl(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},c={},a=i[0].morphTargetsRelative,l=new Sn,h=0;for(let u=0;u<i.length;++u){let p=i[u],f=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in p.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(p.attributes[_]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in p.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;c[_]===void 0&&(c[_]=[]),c[_].push(p.morphAttributes[_])}if(t){let _;if(e)_=p.index.count;else if(p.attributes.position!==void 0)_=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,_,u),h+=_}}if(e){let u=0,p=[];for(let f=0;f<i.length;++f){let _=i[f].index;for(let b=0;b<_.count;++b)p.push(_.getX(b)+u);u+=i[f].attributes.position.count}l.setIndex(p)}for(let u in r){let p=Tf(r[u]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,p)}for(let u in c){let p=c[u][0].length;if(p===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<p;++f){let _=[];for(let M=0;M<c[u].length;++M)_.push(c[u][M][f]);let b=Tf(_);if(!b)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(b)}}return l}function Tf(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let u=i[h];if(u.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.array.length}let c=new t(r),a=0;for(let h=0;h<i.length;++h)c.set(i[h].array,a),a+=i[h].array.length;let l=new an(c,e,n);return s!==void 0&&(l.gpuType=s),l}var rl=(i,t,e)=>i+(t-i)*e;function Ef(){let n=[[-12,30,3.2,0],[33,58,3.2,0],[58,66,3.2,.8],[66,74,3.2,1.6],[74,84,3.2,2.4],[86.5,110,3.2,.8],[116,136,3.2,0],[139,165,3.2,0],[185.5,205,3.2,0],[207.5,214,1.2,0],[216.5,226,1.1,0],[228,285,3.2,0],[288,312,3.2,0],[315,345,3.2,0],[348,400,3.2,0]],s=[[169,0],[175,1],[181,2]].map(([g,d])=>({s:g,ph:d,x:0,hw:1.4,hl:2})),r=[],c=[],a=[],l=[],h=[[0,108.4,.8],[0,155,0]],u=[[2.2,47,0],[-2.2,200,0],[0,240,0]],p=[[-2.6,90,.8],[-2.6,119,0],[-2.6,162,0],[-2.6,188,0],[-2.6,238,0],[0,320,0]],f=(g,d,P=0,S=1)=>{for(let F=0;F<S;F++)r.push([g,P+F*1.1,d])},_=(g,d,P,S,F,V=0,B=0)=>{for(let C=0;C<F;C++){let et=F>1?C/(F-1):0;c.push([rl(g,P,et),V+.75+Math.sin(et*Math.PI)*B,rl(d,S,et)])}},b=(g,d,P,S,F,V,B)=>{for(let C=0;C<B;C++){let et=rl(F,V,B>1?C/(B-1):0),w=(et-g)/P,D=S/27;c.push([0,d+.75+(w<D?S*w-13.5*w*w:S*S/54-17*(w-D)**2),et,1])}};_(0,5,0,11,4),f(-1.2,16),f(0,16,0,2),f(1.2,16),b(29.4,0,7.3,10.6,30.4,33,3),a.push([0,42,0,2],[0,52,0,2.2]),_(-2,38,2,48,5),f(-2.3,55,0,2),f(2.3,55),_(0,60,0,82,8,1.4),f(2.2,70,1.6),f(-2.2,79,2.4,2),b(83.4,2.4,7.3,10.6,84.4,87.2,3),l.push([-1.6,96,.8],[1.6,103,.8]),_(1.6,93.5,1.6,97.5,3,.8),_(-1.6,101.5,-1.6,105,3,.8),b(107.6,1.7,7.3,16.2,109,115,5),f(-1.2,126,0,2),f(1.2,126,0,2),a.push([0,131,0,2]),b(135.4,0,9,10.6,136.4,138.8,3),a.push([-1,145,0,1.6],[1,150,0,1.8]),f(-2.4,143,0,3),f(2.4,148,0,2),b(154.2,.9,7.3,16.2,155.6,161.4,6),l.push([-2,159.5,0],[2,159.5,0]),s.forEach((g,d)=>c.push([0,.8,g.s+.8,0,d]));for(let g of[-2.75,-1.65,-.55,.55,1.65,2.75])f(g,194,0,2);_(0,189,0,192,3),a.push([0,201,0,2]),_(0,209,0,213,3),b(213.4,0,7.3,10.6,214.4,216.6,2),_(0,219.5,0,224.5,3),b(225.4,0,7.3,10.6,226.4,228.4,2),_(0,231,0,236,3),f(2.3,234,0,2),_(0,254,0,262,5),l.push([-1.9,268,0]),_(1.6,265.5,1.6,270,4),l.push([1.9,277,0]),_(-1.6,276,-1.6,280.5,4),b(284.4,0,8.2,10.6,285.4,288.2,3);for(let g of[-2.75,-1.65,-.55,.55,1.65,2.75])f(g,298);l.push([0,306,0]),_(-2.2,303,-2.2,308,4),b(311.4,0,8.2,10.6,312.4,315.2,3),l.push([-2.1,328,0],[-.3,328,0]),_(2.1,323.5,2.1,328,4),l.push([2.1,337,0],[.3,337,0]),_(-2.1,335.5,-2.1,340,4),b(344.4,0,8.2,10.6,345.4,348.4,3);for(let g of[-2.75,-1.65,-.55,.55,1.65,2.75])f(g,357,0,2);l.push([-1.9,366,0]),_(0,368,0,377,6);let M=[[0,36,0],[0,118,0],[0,318.5,0]];for(let g of[-.55,.55])f(g,47);for(let g of c)if(!g[3]&&g[4]==null)for(let d of n)g[2]>d[0]-.5&&g[2]<d[1]+.5&&Math.abs(g[0])<=d[2]&&(g[1]=Math.max(g[1],d[3]+.75));return{W:3.2,END:380,CHASE:250,seg:n,plats:s,crateDef:r,simitDef:c,geeseDef:a,thornDef:l,drumDef:h,nazarDef:u,bellDef:p,pepDef:M,awnDef:[],dolDef:[],tabDef:[],AY:.9,AV:13,keyDef:[2.7,112.6,6.7]}}var Gi=(i,t,e)=>i+(t-i)*e;function Af(){let n=[[-12,60,3.2,0],[63,84,3.2,0],[84,88,3.2,.8],[88,94,3.2,1.6],[120.5,172,3.2,0],[175,200,3.2,0],[220.5,296,3.2,0],[299,322,3.2,0],[325,362,3.2,0],[365.3,420,3.2,0]],s=[[204,0],[210,1],[216,2]].map(([z,$])=>({s:z,ph:$,x:0,hw:1.4,hl:2,d:0})),r=[[0,97.6,3.5],[-1.4,104.4,2],[1.4,111,2],[0,117.2,2]],c=.9,a=13,l=[],h=[],u=[],p=[],f=[],_=[],b=[[-2.1,181.5,0]],M=[[2.2,81,0],[0,255,0]],g=[[0,226,0]],d=[[-2.6,64.5,0],[-2.6,121.8,0],[-2.6,176,0],[-2.6,222,0],[-2.6,251,0],[0,327,0]],P=[-2.1,187,4.9],S=(z,$,Y=0,O=1,X=0)=>{for(let L=0;L<O;L++)l.push([z,Y+L*1.1,$,X])},F=(z,$=1)=>{for(let Y of[-2.75,-1.65,-.55,.55,1.65,2.75])S(Y,z,0,$)},V=(z,$=4)=>{for(let Y=0;Y<$;Y++)for(let O=0;O<=Y;O++)S((O-Y/2)*1.4,z+Y*1.35,0,1,1)},B=(z,$,Y,O,X,L=0)=>{for(let j=0;j<X;j++){let ct=X>1?j/(X-1):0;h.push([Gi(z,Y,ct),L+.75,Gi($,O,ct)])}},C=(z,$)=>{let Y=$/27;return z<Y?$*z-13.5*z*z:$*$/54-17*(z-Y)**2},et=(z,$,Y,O,X,L,j,ct=0,nt=ct)=>{for(let W=0;W<j;W++){let ft=Gi(X,L,j>1?W/(j-1):0);h.push([Gi(ct,nt,j>1?W/(j-1):0),$+.75+C((ft-z)/Y,O),ft,1])}},w=(z,$,Y,O=0)=>u.push([z,$,0,Y,0]),D=(z,$=1.9)=>u.push([0,z,0,$,1]);B(0,6,0,11,3),f.push([0,14],[1.5,18],[0,22]),V(27),w(-1,36,1.2),w(1,39,1.2),B(-1.8,34,1.8,42,5),F(46,2),B(0,49,0,54,4),et(59.4,0,7.3,10.6,60.4,63,3),D(71),D(79),B(0,66.2,0,67.6,2),B(0,74.4,0,75.8,2),B(0,82,0,83.4,2),B(0,85.5,0,92,3,1.6);for(let z=0;z<3;z++){let $=r[z],Y=r[z+1],O=a/27+Math.sqrt(a*a/27/34),X=z?$[1]:$[1]-1.5,L=(Y[1]-X)/O;et(X,c,L,a,Gi(X,Y[1],.25),Gi(X,Y[1],.75),3,Gi($[0],Y[0],.25),Gi($[0],Y[0],.75))}f.push([0,127],[-1.5,131],[0,135]),V(149),w(-1.5,159,.8),w(0,161,1),w(1.5,163,.8),F(145,1),B(0,154,0,157,2),B(0,165,0,170,3),et(171.4,0,7.3,10.6,172.4,175,3),D(186,1.8),D(194,1.9),B(0,178,0,180,2),B(0,190.4,0,191.6,2),B(0,197,0,198,2),s.forEach((z,$)=>h.push([0,.8,z.s+.8,0,$])),F(231,2),p.push([-1.6,236.5,0],[0,239.5,0]),w(0,243,2),B(1.7,235,1.7,240,3),B(0,246,0,250,3),B(0,266,0,269,3),_.push([-1.55,279,1],[0,288.3,0],[1.55,316.5,1],[0,338.5,1],[1.3,345,1],[0,353,0],[-1.4,383,1]),B(1.7,276.5,1.7,281,3),et(286.6,0,8.2,10.6,287.2,290,3),et(295.4,0,8.2,10.6,296.4,299.2,3),B(0,304,0,307,3),F(309),B(-1.7,314.5,-1.7,318,3),et(321.4,0,8.2,10.6,322.4,325.2,3),B(-2.1,343,-2.1,347,3),et(351.3,0,8.2,10.6,352,354.6,3),et(361.4,0,8.2,10.6,362.4,365.4,3),F(375,2),B(1.7,381,1.7,385,3),B(0,389,0,393,3);for(let z of h)if(!z[3]&&z[4]==null)for(let $ of n)z[2]>$[0]-.5&&z[2]<$[1]+.5&&(z[1]=Math.max(z[1],$[3]+.75));return{W:3.2,END:396,CHASE:262,seg:n,plats:s,crateDef:l,simitDef:h,geeseDef:u,thornDef:p,drumDef:b,nazarDef:M,bellDef:d,pepDef:g,awnDef:r,dolDef:f,tabDef:_,AY:c,AV:a,keyDef:P}}var ro=(i,t,e)=>i+(t-i)*e;function Rf(){let n=[[-12,58,3.2,0],[61,104,3.2,0],[107.5,150,3.2,0],[170.5,222,3.2,0],[225.5,292,3.2,0],[295,320,3.2,0],[323,352,3.2,0],[355.3,420,3.2,0]],s=[[154,0],[160,1],[166,2]].map(([Y,O])=>({s:Y,ph:O,x:0,hw:1.4,hl:2,d:0})),r=[[38,44,1.95,.95,3.4],[47,53,-1.95,.95,3.4],[180,186,-1.95,.95,3.4],[189,195,1.95,.95,3.4],[257,263,1.95,.95,3.4]],c=[[66,100],[198,220]],a=[67,199],l=[[1.2,32],[-.6,175.5],[0,252]],h=[],u=[],p=[],f=[],_=[],b=[],M=[],g=[[0,114,0]],d=[[2.2,110,0],[-1.8,254.5,0]],P=[[0,124.5,0]],S=[[-2.6,63,0],[-2.6,109,0],[-2.6,172,0],[-2.6,227,0],[-2.6,264.5,0],[0,325,0]],F=[1.95,193.5,4.5],V=(Y,O,X=0,L=1)=>{for(let j=0;j<L;j++)h.push([Y,X+j*1.1,O,0])},B=(Y,O=1)=>{for(let X of[-2.75,-1.65,-.55,.55,1.65,2.75])V(X,Y,0,O)},C=(Y,O,X,L,j,ct=0,nt)=>{for(let W=0;W<j;W++){let ft=j>1?W/(j-1):0;u.push([ro(Y,X,ft),ct+.75,ro(O,L,ft),nt])}},et=(Y,O)=>{let X=O/27;return Y<X?O*Y-13.5*Y*Y:O*O/54-17*(Y-X)**2},w=(Y,O,X,L,j,ct,nt,W=0,ft=W)=>{for(let Mt=0;Mt<nt;Mt++){let tt=ro(j,ct,nt>1?Mt/(nt-1):0);u.push([ro(W,ft,nt>1?Mt/(nt-1):0),O+.75+et((tt-Y)/X,L),tt,1])}},D=(Y,O,X)=>p.push([Y,O,0,X,0]),z=(Y,O=1.9)=>p.push([0,Y,0,O,1]);C(0,5,0,10,3),V(-1.2,16),V(0,16,0,2),V(1.2,16),C(0,19,0,24,3),C(1.95,39,1.95,43,3,3.4,1),C(-1.95,49.5,-1.95,52.5,3,3.4,1),w(57.4,0,7.3,10.6,58.4,61,3),C(0,63,0,65,2),V(-1.5,72),V(1.5,76),V(-1.5,80),V(1.5,83),C(-1.5,70,1.5,78,4),f.push([-1.6,84,0],[1.6,90.5,0],[-1.6,97,0]),C(1.6,83,1.6,85,2),C(-1.6,89.5,-1.6,91.5,2),C(1.6,96,1.6,98,2),w(103.4,0,7.3,10.6,104.4,107,3),C(0,109.5,0,112,2),w(114,.9,7.3,16.2,115.5,121.5,5),C(0,127,0,131,3),D(0,139,1.8),B(144),C(0,134,0,137,2),C(0,146.5,0,148.5,2),s.forEach((Y,O)=>u.push([0,.8,Y.s+.8,0,O])),C(0,171.5,0,173,2),C(-1.95,181,-1.95,185,3,3.4,1),C(1.95,192,1.95,194.5,2,3.4,1);for(let Y of[202,207,212])V(Y%2?1.5:-1.5,Y);f.push([-1.6,204,0],[1.6,210.5,0],[-1.6,217,0]),C(1.6,203,1.6,205,2),C(-1.6,209.5,-1.6,211.5,2),C(1.6,216,1.6,218,2),w(221.4,0,7.3,10.6,222.4,225,3),z(234.5),z(242,1.8),C(0,230.5,0,231.5,2),C(0,238.1,0,239.1,2),D(0,248,1.6),C(0,250,0,251,2),C(1.95,258,1.95,262,3,3.4,1),b.push([-1.55,277,1],[0,284.5,0],[1.55,305,1],[0,333.5,1],[1.4,339.5,1],[0,344.5,0],[-1.4,383,1]),f.push([-1.9,300,0],[2,362,0],[.3,362,0]),B(311),B(370,2),C(0,268,0,271,3),C(1.7,275.5,1.7,279,3),w(282.8,0,8.2,10.6,283.4,286.2,3),w(291.4,0,8.2,10.6,292.4,294.6,3),C(1.6,297.5,1.6,300.5,3),C(-1.7,303.5,-1.7,307,3),C(0,313,0,317,3),w(319.4,0,8.2,10.6,320.4,323.2,3),C(-2.1,331.5,-2.1,335,3),C(-1.9,338,-1.9,341,3),w(343,0,8.2,10.6,343.6,346.4,3),w(351.4,0,8.2,10.6,352.4,354.4,3),C(-2,360.5,-2,364,3),C(1.7,381,1.7,385,3),C(0,389,0,395,4);let $=n.concat(r.map(Y=>[Y[0],Y[1],Y[3],Y[4],Y[2]]));for(let Y of u)if(!Y[3]&&Y[4]==null){let O=-99;for(let X of $)Y[2]>X[0]-.5&&Y[2]<X[1]+.5&&Math.abs(Y[0]-(X[4]||0))<=X[2]+.2&&(O=Math.max(O,X[3]));O>-50&&(Y[1]=Math.max(Y[1],O+.75))}return{W:3.2,END:400,CHASE:268,seg:n,plats:s,crateDef:h,simitDef:u,geeseDef:p,thornDef:f,drumDef:g,nazarDef:d,bellDef:S,pepDef:P,awnDef:M,dolDef:_,tabDef:b,AY:.9,AV:13,keyDef:F,raf:r,kay:c,cekDef:a,lokDef:l}}var ao=(i,t,e)=>i+(t-i)*e;function Cf(){let r=[[-12,58,3.2,6],[61,66,3.2,6],[66,92,3.2,6,0,3.6],[93.6,98.4,.85,3.2,0,null,1],[99,124,3.2,2.6,0,1.2],[125,129.4,.85,1.1,0,null,1],[130,152,3.2,1,0,0],[152,176,3.2,0],[196.5,238,3.2,0],[241.5,300,3.2,0],[303,328,3.2,0],[331,360,3.2,0],[363.3,428,3.2,0]],c=Y=>{let O=-99;for(let X of r)Y>=X[0]-.01&&Y<=X[1]+.01&&(O=Math.max(O,X[5]!=null?X[3]+(X[5]-X[3])*(Y-X[0])/(X[1]-X[0]):X[3]));return O>-50?O:0},a=[[180,0],[186,1],[192,2]].map(([Y,O])=>({s:Y,ph:O,x:0,hw:1.4,hl:2,d:0})),l=[90.5,122.5],h=[],u=[],p=[],f=[],_=[],b=[],M=[],g=[[0,160,0]],d=[[2.2,47,6],[-1.8,258,0]],P=[[0,206.5,0]],S=[0,164.4,5.6],F=[[-2.6,62,6],[-2.6,100.5,c(100.5)],[-2.6,153,0],[-2.6,198,0],[-2.6,243,0],[-2.6,270,0],[0,333,0]],V=(Y,O,X=1)=>{for(let L=0;L<X;L++)h.push([Y,c(O)+L*1.1,O,0])},B=(Y,O=1)=>{for(let X of[-2.75,-1.65,-.55,.55,1.65,2.75])V(X,Y,O)},C=(Y,O,X,L,j,ct=0,nt)=>{for(let W=0;W<j;W++){let ft=j>1?W/(j-1):0;u.push([ao(Y,X,ft),ct+.75,ao(O,L,ft),nt])}},et=(Y,O)=>{let X=O/27;return Y<X?O*Y-13.5*Y*Y:O*O/54-17*(Y-X)**2},w=(Y,O,X,L,j,ct,nt,W=0,ft=W)=>{for(let Mt=0;Mt<nt;Mt++){let tt=ao(j,ct,nt>1?Mt/(nt-1):0);u.push([ao(W,ft,nt>1?Mt/(nt-1):0),O+.75+et((tt-Y)/X,L),tt,1])}},D=(Y,O,X)=>p.push([Y,O,c(O),X,0]),z=(Y,O=1.9)=>p.push([0,Y,0,O,1]),$=(Y,O)=>f.push([Y,O,c(O)]);C(0,5,0,10,3),V(-1.2,16),V(0,16,2),V(1.2,16),C(0,19,0,24,3),D(0,30,1.8),C(-1.8,34,1.8,42,5),D(0,41,2),C(0,45,0,50,3),B(52),C(0,53.5,0,56,2),w(57.4,6,7.3,10.6,58.4,61,3),C(0,62.5,0,65,2),C(0,68,0,72,3),$(-1.6,75),$(1.6,81),$(-1.6,87),V(0,78),V(0,84),C(1.6,74,1.6,76,2),C(-1.6,80,-1.6,82,2),C(1.6,86,1.6,88,2),w(90.5,c(90.5),12,12.5,92.5,98.5,4),C(0,101,0,104,2),D(0,106,1.8),$(1.6,111),$(-1.6,117),C(-1.6,110,-1.6,112,2),C(1.6,116,1.6,118,2),w(122.5,c(122.5),12,12.5,124.5,130,4),C(0,132,0,136,3),$(0,144.5),C(-1.8,139.5,-1.8,147,4),C(0,154,0,158,2),w(160,.9,7.3,16.2,161.5,167.5,5),C(0,170,0,175,3),a.forEach((Y,O)=>u.push([0,.8,Y.s+.8,0,O])),C(0,199,0,203,3),C(0,208,0,212,3),z(224),z(231.5,1.8),C(0,220,0,221,2),C(0,227.6,0,228.6,2),C(0,234.5,0,235.5,2),w(237.4,0,7.3,10.6,238.4,241,3),C(0,246,0,248,2),D(0,250.5,1.6),C(0,253,0,254,2),C(1.6,256,1.6,260,3),C(0,264,0,268,3),b.push([-1.55,285,1],[0,292.5,0],[1.55,313,1],[0,341.5,1],[1.4,347.5,1],[0,352.5,0],[-1.4,391,1]),f.push([-1.9,308,0],[2,370,0],[.3,370,0]),B(319),B(378,2),C(0,276,0,279,3),C(1.7,283.5,1.7,287,3),w(290.8,0,8.2,10.6,291.4,294.2,3),w(299.4,0,8.2,10.6,300.4,302.6,3),C(1.6,305.5,1.6,308.5,3),C(-1.7,311.5,-1.7,315,3),C(0,321,0,325,3),w(327.4,0,8.2,10.6,328.4,331.2,3),C(-2.1,339.5,-2.1,343,3),C(-1.9,346,-1.9,349,3),w(351,0,8.2,10.6,351.6,354.4,3),w(359.4,0,8.2,10.6,360.4,362.4,3),C(-2,368.5,-2,372,3),C(1.7,389,1.7,393,3),C(0,397,0,403,4);for(let Y of u)if(!Y[3]&&Y[4]==null){let O=-99;for(let X of r)Y[2]>X[0]-.5&&Y[2]<X[1]+.5&&(O=Math.max(O,c(Math.min(X[1],Math.max(X[0],Y[2])))));O>-50&&(Y[1]=Math.max(Y[1],O+.75))}return{W:3.2,END:408,CHASE:276,seg:r,plats:a,crateDef:h,simitDef:u,geeseDef:p,thornDef:f,drumDef:g,nazarDef:d,bellDef:F,pepDef:P,awnDef:M,dolDef:_,tabDef:b,AY:.9,AV:13,keyDef:S,kzS:66,kzE:150,rampDef:l}}var g1={1:{ad:"Köy",gok:"#8fd0ee",sis:["#bfe0e6",32,88],gun:["#fff0cf",2.5],esya:"Amcanın pantolonu",bitis:"Köyden kurtuldu!",ara:13,hedef:9.5,hiz:12,pay:.35,muzik:1900,kart:2700},3:{ad:"Teyzenin evi",gok:"#f0cfa6",sis:["#efcfa8",30,92],gun:["#fff1d6",2.5],esya:"Amcanın gözlüğü",bitis:"Evden kurtuldu!",ara:12,hedef:8,hiz:12.4,pay:.35,muzik:4e3,kart:4900},4:{ad:"Yayla",gok:"#bfe3ea",sis:["#dcece6",30,95],gun:["#fff6e0",2.6],esya:"Amcanın kasketi",bitis:"Yayladan kurtuldu!",ara:12,hedef:8,hiz:12.4,pay:.35,muzik:4e3,kart:5e3},2:{ad:"Pazar",gok:"#8ccbe0",sis:["#f3dcb4",34,92],gun:["#ffe0a8",2.8],esya:"Amcanın anahtarı",bitis:"Pazardan kurtuldu!",ara:11,hedef:7.4,hiz:12.6,pay:.2,muzik:3900,kart:4700}};function Pf(i,t,e){let n=g1[i],s=new AbortController,r={signal:s.signal},c=!1,a=o=>document.getElementById(o),l=(o,x,v)=>Math.max(x,Math.min(v,o)),h=(o,x,v)=>o+(x-o)*v,u=7,p=()=>(u=u*16807%2147483647,u/2147483647),f=(o,x)=>o+p()*(x-o),_=o=>o[Math.floor(p()*o.length)],b=new Cr({canvas:a("c"),antialias:!0,powerPreference:"high-performance"});b.shadowMap.enabled=!0,b.shadowMap.type=Kc;let M=new Ka;M.background=new de(n.gok),M.fog=new Ja(...n.sis);let g=new _n(60,1,.1,260);M.add(new to("#e2f4ff","#b98a5a",1.7));let d=new eo(...n.gun);d.castShadow=!0,d.shadow.mapSize.set(1024,1024),Object.assign(d.shadow.camera,{left:-13,right:13,top:20,bottom:-20,near:1,far:60}),d.shadow.bias=-.0015,d.shadow.normalBias=.03,M.add(d,d.target);function P(){let o=innerWidth,x=innerHeight;b.setPixelRatio(Math.min(devicePixelRatio||1,t.oran||2)),b.setSize(o,x,!1),g.aspect=o/x,g.fov=o<x?70:52,g.updateProjectionMatrix()}addEventListener("resize",P,r),P();let S=new ds({vertexColors:!0}),F=new Ve,V=new Jn,B=new Ks,C=new Z,et=new Z,w=new de,D=new yi({color:"#2a1830",side:dn});class z{constructor(x=0){this.l=[],this.o=[],this.ol=x}nl(...x){let v=this.ol;return this.ol=-1,this.add(...x),this.ol=v,this}add(x,v,y=0,T=0,A=0,R=[0,0,0],N=[1,1,1]){let H=Math.max(...N);if(x===L?x=H<.075?$:H<.14?Y:H<.3?O:L:x===nt?H<.25&&(x=$):x===W&&Math.max(N[0],N[2])<.2&&(x=X),x=x.index?x.toNonIndexed():x.clone(),x.deleteAttribute("uv"),x.applyMatrix4(F.compose(C.set(y,T,A),V.setFromEuler(B.set(...R)),et.set(...N))),this.ol||x.computeVertexNormals(),this.ol>0){let ht=x.clone(),ut=ht.attributes.position,G=x.attributes.position.count&&this.tor;for(let Q=0;Q<ut.count;Q++){let mt=C.set(ut.getX(Q)-y,ut.getY(Q)-T,ut.getZ(Q)-A).normalize();G&&mt.fromBufferAttribute(ht.attributes.normal,Q),ut.setXYZ(Q,ut.getX(Q)+mt.x*this.ol,ut.getY(Q)+mt.y*this.ol,ut.getZ(Q)+mt.z*this.ol)}ht.deleteAttribute("normal"),this.o.push(ht)}w.set(v);let it=x.attributes.position.count,lt=new Float32Array(it*3);for(let ht=0;ht<it;ht++)lt.set([w.r,w.g,w.b],ht*3);return x.setAttribute("color",new an(lt,3)),this.l.push(x),this}box(x,v,y,T,A,R,N,H){return this.add(j,x,A,R,N,H,[v,y,T])}geo(){return sl(this.l)}mesh(x=!0,v=!1){let y=new Ge(this.geo(),S);return y.castShadow=x,y.receiveShadow=v,this.o.length&&y.add(new Ge(sl(this.o),D)),y}}let $=new tr(1,0),Y=new us(1,8,6),O=new us(1,12,8),X=new Cn(1,1,1,7),L=new us(1,17,12),j=new fs(1,1,1),ct=new tr(1,2),nt=new tr(1,1),W=new Cn(1,1,1,14),ft=new Ir(1,1,10),Mt=new Ir(1,1,4),{W:tt,END:dt,CHASE:bt,seg:Lt,plats:Nt,crateDef:ne,simitDef:ie,geeseDef:Yt,thornDef:ge,drumDef:rt,nazarDef:Qe,bellDef:Wt,pepDef:Qt,awnDef:Bt,dolDef:Ue,tabDef:ae,AY:U,AV:E,keyDef:st,raf:yt=[],kay:gt=[],cekDef:vt=[],lokDef:zt=[],kzS:St=1e9,kzE:Dt=-1,rampDef:Ht=[]}=(i===1?Ef:i===2?Af:i===3?Rf:Cf)(),Jt=(o,x)=>o[5]!=null?o[3]+(o[5]-o[3])*Math.min(1,Math.max(0,(x-o[0])/(o[1]-o[0]))):o[3],_t=Lt.concat(yt.map(o=>[o[0],o[1],o[3],o[4],o[2]])),Me=o=>gt.some(x=>o>=x[0]&&o<=x[1]),ce=[];if(i===1){let o=v=>{let y=0;for(let T of Lt)v>T[0]-4&&v<T[1]+4&&(y=Math.max(y,T[3]));return y+.35},x=v=>v<130?0:v<bt-6?1:2;for(let v=-20;v<410;v+=20){let y=new z,T=A=>A>=v&&A<v+20;for(let[A,R,N,H]of Lt){let it=Math.max(A,v),lt=Math.min(R,v+20);if(lt<=it)continue;let ht=lt-it,ut=-(it+lt)/2,G=x((it+lt)/2);if(N<2){y.box("#7a4a25",N*2,.35,ht,0,H-.18,ut);for(let Q=it+.4;Q<lt;Q+=.8)y.box(_(["#b67a42","#a96d38","#c48a50"]),N*2+.2,.1,.68,0,H-.04,-Q);continue}y.box(["#a9794c","#8b7a5c","#c98d58"][G],N*2,8,ht,0,H-4.1,ut);for(let Q=it;Q<lt-.05;Q+=1.6){let mt=Math.min(1.6,lt-Q);for(let Ut=0;Ut<4;Ut++)y.box(_([["#e2c48e","#d9b87e","#e9cf9f"],["#cfc6a4","#c3bb98","#d9d2b4"],["#eec28e","#e5b57d","#f4cf9f"]][G]),1.54,.12,mt-.06,-2.4+Ut*1.6,H-.06,-(Q+mt/2))}T(R-.01)&&R<395&&y.box("#fff3d6",N*2,.14,.3,0,H-.05,-(R-.15)),T(A)&&A>0&&y.box("#fff3d6",N*2,.14,.3,0,H-.05,-(A+.15))}for(let A=v;A<v+20;A+=5){let R=o(A+2.5),N=x(A);for(let H of[-1,1]){if(N===1){if(y.box("#79ab48",1.9,9,5.02,H*(tt+1),R-4.5,-(A+2.5)),y.box(H<0?"#3fb0cf":"#79ab48",(H<0,4.6),9,5.02,H*(tt+4.25),R-(H<0?5.1:4.5),-(A+2.5)),y.box("#6f9f42",20,9,5.02,H*(tt+16.5),R-4.4,-(A+2.5)),H<0)for(let it=0;it<3;it++)y.box("#c9f0f7",f(.5,1.3),.03,.09,-(tt+f(2.6,5.9)),R-.585,-(A+f(0,5)))}else y.box(["#6f9f42","","#d8995f"][N],26,9,5.02,H*(tt+13.05),R-4.5,-(A+2.5));if(N===1){for(let it of[.4,2.5,4.6])y.box("#8d5a35",.2,1,.2,H*(tt+.35),R+.4,-(A+it));for(let it of[.35,.72])y.box("#a9713f",.1,.14,5,H*(tt+.35),R+it,-(A+2.5))}else y.box(["#8f8371","","#b97947"][N],.5,.5,4.8,H*(tt+.35),R+.2,-(A+2.5));if(N===2)for(let lt=0;lt<2;lt++){let ht=H*f(5.6,14),ut=f(3.5,8),G=f(.9,1.7),Q=-(A+f(0,5));y.add(ft,_(["#e7b483","#dda470","#f0c496"]),ht,R+ut*.6,Q,[0,f(0,3),0],[G*1.5,ut*1.25,G*1.5]),y.add(ft,"#8c5a3e",ht,R+ut*1.12,Q,[0,0,0],[G*.85,G*1.3,G*.85]),p()<.5&&y.box("#5c3322",.5,.8,.2,ht-H*G*.75,R+ut*.3,Q,[0,H*1.57,0])}}}for(let A=v;A<v+20;A+=6.6)for(let R of[-1,1]){let N=o(A),H=x(A),it=R*f(7,7.8),lt=-(A+3);if(H===0)if(p()<.62){let ht=f(2.6,3.8);y.box(_(["#fff3df","#f6dfba","#f2c9a8","#cfe3e4"]),4,ht,4.4,it,N+ht/2,lt),y.box("#8d5a35",4.1,.3,4.5,it,N+ht*.52,lt),y.add(Mt,_(["#c9502f","#b9452b","#d4613a"]),it,N+ht+.75,lt,[0,.785,0],[3.7,1.5,3.7]);for(let ut of[-1.1,1.1])y.box("#3c6f8a",.12,.9,.75,it-R*2.02,N+ht*.76,lt+ut),y.box("#2f8f83",.14,1,.28,it-R*2.04,N+ht*.76,lt+ut+.52);y.box("#6b3d22",.12,1.4,.9,it-R*2.02,N+.7,lt)}else for(let ht=0;ht<2;ht++){let ut=R*f(4.8,8),G=lt+f(-2.4,2.4),Q=f(1.4,2.2);y.add(W,"#7c5232",ut,N+Q/2,G,[0,0,0],[.2,Q,.2]),y.add(nt,_(["#4f8d38","#63a244","#3f7c3a"]),ut,N+Q+.8,G,[0,f(0,3),0],[1.2,1.3,1.2]),y.add(nt,"#7ab555",ut-.3,N+Q+1.5,G,[0,0,0],[.7,.7,.7])}if(H===1){let ht=(G,Q,mt)=>{if(mt===0)y.add(W,"#75503f",G,N+.6,Q,[0,0,0],[.16,1.4,.16]),y.add(nt,"#3f8f5f",G,N+3.4,Q,[0,f(0,3),0],[.75,2.7,.75]),y.add(nt,"#57a873",G-.12,N+4,Q+.1,[0,0,0],[.5,1.8,.5]);else{y.add(W,"#7c5232",G,N+1,Q,[0,0,.08],[.24,2.2,.24]),y.add(nt,"#8dbb4e",G,N+2.7,Q,[0,0,0],[1.5,1,1.5]);for(let Ut=0;Ut<9;Ut++){let k=Ut*.7;y.add(nt,Ut%2?"#a3cc5e":"#7fae45",G+Math.cos(k)*1.25,N+1.75,Q+Math.sin(k)*1.25,[0,0,0],[.28,1.05,.28])}}},ut=(G,Q,mt)=>{for(let Ut=0;Ut<4;Ut++){let k=f(-.25,.25),pt=f(.8,1.3);y.box("#5f9440",.05,pt,.05,G+k,mt+pt/2,Q+f(-.2,.2),[0,0,k*.5]),Ut%2&&y.add(nt,"#7a4a25",G+k*1.2,mt+pt,Q,[0,0,0],[.07,.2,.07])}};if(R<0){for(let G=0;G<3;G++)ut(-(tt+f(1.7,2.1)),lt+f(-3,3),N-.2);y.add(nt,"#a8a69a",-(tt+f(2.8,5.6)),N-.6,lt+f(-3,3),[0,f(0,3),0],[f(.3,.6),.32,f(.3,.6)]),ht(-f(10.6,12.5),lt,p()<.5?0:1),p()<.6&&ht(-f(13,16),lt+2,0)}else{let G=p();if(G<.4){let Q=f(5.2,6.6);y.add(W,"#e8bd4e",Q,N+.75,lt,[0,0,1.57],[.75,1.2,.75]),y.add(W,"#c9952f",Q,N+.75,lt,[0,0,1.57],[.5,1.22,.5]),ht(f(8.5,10),lt+1,0)}else ht(f(5.8,7.5),lt+f(-1,1),G<.7?1:0);for(let Q=0;Q<5;Q++)y.add(nt,_(["#ffffff","#ffd84a","#ff8fb0","#e0452c"]),tt+f(.9,3.6),N+.14,lt+f(-3,3),[0,0,0],[.1,.1,.1])}}}M.add(y.mesh(!0,!0))}for(let v of[152,207]){let y=new z,T=-12.2,A=-v;y.box("#b9b2a0",6,3.4,6,T,1.7,A);for(let it=0;it<26;it++)y.box(_(["#a49d8b","#cbc5b4","#958e7d"]),.07,.34,.62,T+3.02,f(.3,3.2),A+f(-2.7,2.7));y.box("#fff3df",6.1,2.2,6.1,T,4.4,A);for(let it of[-2.95,0,2.95])y.box("#7a4a25",.14,2.2,.24,T+3.06,4.4,A+it);y.box("#7a4a25",.14,.24,6.2,T+3.06,3.4,A),y.add(Mt,"#c9502f",T,7,A,[0,.785,0],[5.3,3,5.3]);for(let it of[-1.5,1.5])y.box("#3c6f8a",.16,1,.9,T+3.08,4.5,A+it);y.box("#6b3d22",2.6,.3,.3,T+3.6,2,A),M.add(y.mesh(!0,!0));let R=new z,N=2.35;for(let it of[-.5,.5]){for(let lt=0;lt<16;lt++){let ht=lt/16*6.283;R.box("#8d5a35",.16,.24,.95,it,Math.cos(ht)*N,Math.sin(ht)*N,[ht,0,0])}for(let lt=0;lt<4;lt++)R.box("#7a4a25",.12,N*2,.18,it,0,0,[lt*.785,0,0])}for(let it=0;it<16;it++){let lt=it/16*6.283;R.box("#a9713f",1.15,.62,.09,0,Math.cos(lt)*(N+.12),Math.sin(lt)*(N+.12),[lt,0,0])}R.add(W,"#5c3322",0,0,0,[0,0,1.57],[.3,1.5,.3]);let H=R.mesh(!0,!0);H.position.set(T+4.2,1.75,A),M.add(H),ce.push(H)}}else if(i===2){let o=y=>{let T=0;for(let A of Lt)y>A[0]-4&&y<A[1]+4&&(T=Math.max(T,A[3]));return T+.35},x=y=>1,v=y=>y<90?0:y<bt-8?1:2;for(let y=-20;y<410;y+=20){let T=new z,A=R=>R>=y&&R<y+20;for(let[R,N,H,it]of Lt){let lt=Math.max(R,y),ht=Math.min(N,y+20);if(ht<=lt)continue;let ut=ht-lt,G=-(lt+ht)/2,Q=x((lt+ht)/2);if(H<2){T.box("#7a4a25",H*2,.35,ut,0,it-.18,G);for(let Ut=lt+.4;Ut<ht;Ut+=.8)T.box(_(["#b67a42","#a96d38","#c48a50"]),H*2+.2,.1,.68,0,it-.04,-Ut);continue}let mt=v((lt+ht)/2);T.box(["#b98a55","#7f8fa0","#b5673f"][mt],H*2,8,ut,0,it-4.1,G);for(let Ut=lt;Ut<ht-.05;Ut+=1.6){let k=Math.min(1.6,ht-Ut);for(let pt=0;pt<4;pt++)T.box(_([["#ecd09a","#e3c288","#f2dcae"],["#c9d3d6","#bac7cd","#d8dfdf"],["#d98e62","#e3a077","#cf8055"]][mt]),1.54,.12,k-.06,-2.4+pt*1.6,it-.06,-(Ut+k/2))}A(N-.01)&&N<395&&T.box("#fff3d6",H*2,.14,.3,0,it-.05,-(N-.15)),A(R)&&R>0&&T.box("#fff3d6",H*2,.14,.3,0,it-.05,-(R+.15))}for(let R=y;R<y+20;R+=5){let N=o(R+2.5),H=x(R);for(let it of[-1,1])if(T.box(["#c79a62","#93a0aa","#a65f3c"][v(R)],26,9,5.02,it*(tt+13.05),N-4.5,-(R+2.5)),T.box(["#8f8371","#efe0bd","#b97947"][H],.5,.5,4.8,it*(tt+.35),N+.2,-(R+2.5)),H===2)for(let ht=0;ht<2;ht++){let ut=it*f(5.6,14),G=f(3.5,8),Q=f(.9,1.7),mt=-(R+f(0,5));T.add(ft,_(["#e7b483","#dda470","#f0c496"]),ut,N+G*.6,mt,[0,f(0,3),0],[Q*1.5,G*1.25,Q*1.5]),T.add(ft,"#8c5a3e",ut,N+G*1.12,mt,[0,0,0],[Q*.85,Q*1.3,Q*.85]),p()<.5&&T.box("#5c3322",.5,.8,.2,ut-it*Q*.75,N+G*.3,mt,[0,it*1.57,0])}}for(let R=y;R<y+20;R+=6.6)for(let N of[-1,1]){let H=o(R),it=x(R),lt=N*f(7,7.8),ht=-(R+3);if(it===0)if(p()<.62){let ut=f(2.6,3.8);T.box(_(["#fff3df","#f6dfba","#f2c9a8","#cfe3e4"]),4,ut,4.4,lt,H+ut/2,ht),T.box("#8d5a35",4.1,.3,4.5,lt,H+ut*.52,ht),T.add(Mt,_(["#c9502f","#b9452b","#d4613a"]),lt,H+ut+.75,ht,[0,.785,0],[3.7,1.5,3.7]);for(let G of[-1.1,1.1])T.box("#3c6f8a",.12,.9,.75,lt-N*2.02,H+ut*.76,ht+G),T.box("#2f8f83",.14,1,.28,lt-N*2.04,H+ut*.76,ht+G+.52);T.box("#6b3d22",.12,1.4,.9,lt-N*2.02,H+.7,ht)}else for(let ut=0;ut<2;ut++){let G=N*f(4.8,8),Q=ht+f(-2.4,2.4),mt=f(1.4,2.2);T.add(W,"#7c5232",G,H+mt/2,Q,[0,0,0],[.2,mt,.2]),T.add(nt,_(["#4f8d38","#63a244","#3f7c3a"]),G,H+mt+.8,Q,[0,f(0,3),0],[1.2,1.3,1.2]),T.add(nt,"#7ab555",G-.3,H+mt+1.5,Q,[0,0,0],[.7,.7,.7])}if(it===1){let ut=_(["#d63d3d","#1f8f8a","#e7a020","#7a4fb0"]),G=N*5.3;for(let mt of[-2,2])for(let Ut of[-1,1])T.add(W,"#7a4a25",G+Ut,H+1.3,ht+mt,[0,0,0],[.08,2.6,.08]);for(let mt=0;mt<6;mt++)T.box(mt%2?"#fff3df":ut,2.9,.12,.76,G,H+2.75,ht-1.9+mt*.76,[0,0,N*.22]);T.box("#8d5a35",1.5,.9,4,G,H+.45,ht);for(let mt=0;mt<9;mt++)T.add(nt,_(["#e0452c","#f0a02c","#6aa83a","#f4d03f","#8d3b72"]),G-N*f(-.4,.55),H+1.05,ht+f(-1.7,1.7),[0,0,0],[.24,.24,.24]);{let mt=f(5,8);T.box(_(["#f2c9a8","#fff3df","#e9b98a","#f5d77f","#a9d3cf","#eeb0a0"]),4,mt,6.5,N*9.2,H+mt/2-.5,ht);for(let Ut of[-1.7,0,1.7])T.box("#3c6f8a",.1,1.1,.8,N*7.17,H+3.6,ht+Ut),T.box("#fff3df",.16,.16,1.1,N*7.15,H+2.95,ht+Ut);T.box("#b9452b",4.5,.35,6.7,N*9.2,H+mt-.4,ht)}let Q=(mt,Ut,k)=>{let pt=p()<.5,Ot=_(["#f0b184","#f6c19b","#e3a377"]);T.add(W,_(["#4a5573","#5a3f86","#3f5fa8","#6b4a3a"]),mt,H+.35,Ut,[0,0,0],[.26,.7,.24]),T.add(nt,k,mt,H+1,Ut,[0,0,0],[.36,.46,.32]),T.add(nt,Ot,mt,H+1.65,Ut,[0,0,0],[.26,.28,.26]),T.add(nt,_(pt?["#c42a6e","#e7a020","#3f9c8f","#fff3df"]:["#5b6b54","#3a2a22","#d9772e"]),mt+(mt>0?.07:-.07),H+1.76,Ut,[0,0,0],[.31,pt?.31:.2,.31])};Q(N*6.4,ht+f(-1,1),_(["#ffffff","#e7a020","#8fc7e8","#d63d3d"])),p()<.7&&Q(N*4.15,ht+f(-2.6,2.6),_(["#ffc531","#5b6788","#3f9c8f","#ee8fa8","#8a4b32"]))}}{let R=-(y+10);for(let N=0;N<19;N++){let H=-9+N,it=12-(1-(H/9)**2)*1.2;T.add(Mt,["#d63d3d","#f4d03f","#1f8f8a","#fff3df"][N%4],H,it-.3,R,[Math.PI,.785,0],[.4,.75,.08]),T.box("#2a1830",1.02,.04,.04,H,it+.06,R)}}M.add(T.mesh(!0,!0))}}if(i===3){let o=[],x=(v,y)=>{};for(let v=-20;v<420;v+=20){let y=new z,T=A=>A>=v&&A<v+20;for(let[A,R,N,H]of Lt){let it=Math.max(A,v),lt=Math.min(R,v+20);if(lt<=it)continue;let ht=lt-it,ut=-(it+lt)/2;y.box("#8d5a35",N*2+.5,.5,ht,0,H-.27,ut),y.box("#6b3d22",N*2+.7,.16,ht,0,H-.56,ut);let G=it;for(;G<lt-.01;){let Q=Me(G+.01),mt=Math.min(lt,(()=>{let pt=lt;for(let Ot of gt)!Q&&Ot[0]>G&&Ot[0]<pt&&(pt=Ot[0]),Q&&Ot[0]<=G&&Ot[1]>G&&Ot[1]<pt&&(pt=Ot[1]);return pt})()),Ut=mt-G,k=-(G+mt)/2;if(Q){y.box("#4f86c9",N*2+.36,.07,Ut,0,H-.03,k);for(let pt=G+.6;pt<mt-.3;pt+=1.25)for(let Ot=0;Ot<4;Ot++){let pn=-2.4+Ot*1.6+((pt*7|0)%2?.8:0);pn>2.8||(y.add($,"#ffffff",pn,H+.01,-pt,[0,0,0],[.2,.03,.2]),y.add($,"#ffd84a",pn,H+.03,-pt,[0,0,0],[.07,.02,.07]))}for(let pt=G+.3;pt<mt;pt+=3.1)y.box("#a9cbf2",.18,.02,2.3,-1.6+(pt*3|0)%3*1.6,H+.015,-pt,[0,.5,0]);for(let pt of[-1,1])y.box("#3d6fae",.06,.55,Ut,pt*(N+.2),H-.28,k)}else{y.box("#fbf5ea",N*2+.36,.07,Ut,0,H-.03,k);for(let pt=G+.4;pt<mt;pt+=2.2)y.add($,"#efe3cf",((pt*13|0)%5-2)*1.2,H+.005,-pt,[0,0,0],[.35,.02,.35]);for(let pt of[-1,1]){y.box("#fbf5ea",.06,.62,Ut,pt*(N+.2),H-.32,k);for(let Ot=G+.3;Ot<mt;Ot+=.62)y.add($,"#fbf5ea",pt*(N+.21),H-.66,-Ot,[0,0,0],[.2,.13,.07])}}G=mt}T(R-.01)&&R<415&&y.box("#fbf5ea",N*2+.36,.62,.06,0,H-.32,-(R+.18)),T(A)&&A>0&&y.box("#fbf5ea",N*2+.36,.62,.06,0,H-.32,-(A-.18));for(let Q=Math.ceil((it-A)/13)*13+A+.9;Q<lt;Q+=13)if(Q<R-.5)for(let mt of[-1,1])y.add(W,"#7a4a25",mt*(N-.3),H-2.6,-Q,[0,0,0],[.3,4,.3]),y.add(L,"#8d5a35",mt*(N-.3),H-1.2,-Q,[0,0,0],[.42,.3,.42]),y.add(L,"#8d5a35",mt*(N-.3),H-3.4,-Q,[0,0,0],[.38,.26,.38]);for(let Q of[R-.6])if(T(Q)&&R<415)for(let mt of[-1,1])y.add(W,"#7a4a25",mt*(N-.3),H-2.6,-Q,[0,0,0],[.3,4,.3])}y.box("#b5483a",9,.04,20,0,-4.56,-(v+10));for(let A=0;A<6;A++)y.box(A%2?"#f2c35c":"#2f5f8f",9.02,.05,.5,0,-4.55,-(v+1.7+A*3.3));for(let A of[-1,1])y.box("#f2c35c",.4,.05,20,A*4.2,-4.55,-(v+10));for(let A=v;A<v+20;A+=1)y.box(A%2?"#a46a3c":"#ad7444",.05,.02,1,f(-14,14),-4.585,-A);for(let A of[-1,1]){y.box("#f2c6a0",.6,26,20,A*16,8,-(v+10));for(let R=v+.75;R<v+20;R+=1.5)y.box("#e8b48b",.62,26,.35,A*16,8,-R);y.box("#6b3d22",.7,.9,20,A*15.9,-4.1,-(v+10)),y.box("#fbf5ea",.7,.5,20,A*15.9,9.2,-(v+10))}if(v%40===0){let A=-(v+10),R=15.6;y.box("#ffffff",.4,6.4,5.4,R,3.4,A),y.box("#9fd3ee",.42,5.6,4.6,R,3.4,A),y.box("#ffffff",.44,5.6,.25,R,3.4,A),y.box("#ffffff",.44,.25,4.6,R,3.4,A);for(let N of[-1,1]){y.box("#c9302c",.3,7.4,1.6,R-.35,3.2,A+N*3);for(let H=0;H<3;H++)y.box("#a3241f",.32,7.4,.18,R-.37,3.2,A+N*3-.55+H*.55)}y.box("#d4a64a",.5,.3,8,R-.45,7.1,A)}if(v%40===20){let A=-(v+10),R=-15.6;y.box("#c9952f",.3,3.6,4.6,R,4.4,A),y.box(_(["#79ab48","#8fc7e8","#e08c66"]),.34,3,4,R,4.4,A),y.add(Mt,"#f2f2f2",R+.2,4.6,A,[0,0,1.57],[1.1,.3,1.6]),y.add(L,"#ffd84a",R+.2,5.4,A+1.1,[0,0,0],[.04,.35,.35])}if(v%60===0){let A=-(v+4),R=-12.6;y.box("#7a4a25",3,9.5,6,R,.15,A);for(let N of[-1.4,1.4]){y.box("#cfe6ee",.1,4.6,2.5,R+1.52,1.6,A+N);for(let H=0;H<3;H++)y.add(W,"#ffffff",R+1.2,.4+H*1.4,A+N,[0,0,1.57],[.5,.06,.5])}y.box("#5c3322",3.4,.5,6.4,R,5.1,A)}for(let A=v+2;A<v+20;A+=9)for(let R of[-1,1]){let N=A+(R>0?4.5:0);if(R>0&&N<30||R<0&&N>bt-12)continue;let H=R*(tt+1.6),it=-N;y.box("#7a4a25",2.3,.24,2.3,H,-1.2,it),y.box("#c9302c",2.1,.18,2.1,H,-1,it);for(let lt of[-1,1])for(let ht of[-1,1])y.box("#6b3d22",.2,3.4,.2,H+lt*1,-2.9,it+ht*1);for(let lt of[-1,1])y.box("#6b3d22",.22,4.3,.22,H+R*1,1.1,it+lt*1);for(let lt of[.6,1.6,2.6])y.box("#8d5a35",.18,.32,2.2,H+R*1,lt,it);y.add(L,"#8d5a35",H+R*1,3.3,it+1,[0,0,0],[.2,.2,.2]),y.add(L,"#8d5a35",H+R*1,3.3,it-1,[0,0,0],[.2,.2,.2])}M.add(y.mesh(!0,!0))}for(let[v,y,T,A,R]of yt){let N=new z(.03),H=y-v,it=-(v+y)/2,lt=Math.round(R/.42);for(let ht=0;ht<lt;ht++){let ut=ht*R/lt;N.add(j,"#b5773a",T,ut+R/lt*.3,it,[0,0,0],[A*2+.06,R/lt*.6,H+.06]),N.add(j,"#e7a43c",T,ut+R/lt*.75,it,[0,0,0],[A*2-.04,R/lt*.42,H-.04])}N.nl(j,"#d18a2e",T,R-.03,it,[0,0,0],[A*2-.1,.06,H-.1]);for(let ht=v+.4;ht<y-.2;ht+=.7)for(let ut=-1;ut<=1;ut++)N.nl($,"#7fae45",T+ut*A*.6,R+.02,-ht-(ut&1)*.35,[0,0,0],[.07,.03,.07]);M.add(N.mesh(!0,!0))}for(let v of vt){let y=new z(.02);y.box("#c9302c",tt*2+.4,.05,.16,0,.02,-v);for(let T=0;T<14;T++)y.add($,"#ffd84a",-tt+T*tt/6.5,.07,-v,[0,0,0],[.11,.08,.11]),y.add(ft,"#c9302c",-tt+T*tt/6.5,-.22,-v,[Math.PI,0,0],[.07,.3,.07]);M.add(y.mesh(!1,!1))}}if(i===4){let o=T=>{let A=-99;for(let R of Lt)T>=R[0]&&T<=R[1]&&(A=Math.max(A,Jt(R,T)));return A},x=T=>{let A=0;for(let R of[-6,-3,0,3,6]){let N=o(T+R);N>A&&(A=N)}return A},v=(T,A,R,N,H)=>{T.add(W,"#5c3a24",A,R+H*.12,N,[0,0,0],[.22,H*.25,.22]);for(let it=0;it<3;it++)T.add(ft,it%2?"#2f6b46":"#28603f",A,R+H*(.32+it*.22),N,[0,f(0,3),0],[H*(.34-it*.08),H*.36,H*(.34-it*.08)])},y=(T,A,R,N,H)=>{T.box("#8f8a80",4.4,1,4.4,A,R+.5,N),T.box("#7a4a25",4.2,2.6,4.2,A,R+1+1.3,N);for(let lt=0;lt<6;lt++)T.box("#5c3322",4.25,.06,4.25,A,R+1.2+lt*.42,N);T.add(Mt,_(["#9aa3ad","#b5483a","#8a9bb0"]),A,R+1+2.6+.9,N,[0,.785,0],[3.9,1.8,3.9]),T.box("#fff3df",.1,1,1,A-H*2.13,R+2.4,N-.9),T.box("#fff3df",.1,1,1,A-H*2.13,R+2.4,N+.9),T.box("#3a2a22",.1,1.6,.9,A-H*2.13,R+1.8,N)};for(let T=-20;T<430;T+=20){let A=new z;for(let R of Lt){if(R[6]){if(T<=R[0]&&R[0]<T+20){let ut=(R[0]+R[1])/2,G=R[1]-R[0];A.add(W,"#7a4a25",0,R[3]-.55,-ut,[1.57,0,0],[.62,G+.3,.62]);for(let Q of[-1,1])A.add(W,"#c9925a",0,R[3]-.55,-ut+Q*(G/2+.16),[1.57,0,0],[.56,.02,.56]),A.add(W,"#8d5a35",0,R[3]-.55,-ut+Q*(G/2+.17),[1.57,0,0],[.25,.02,.25]);for(let Q=0;Q<3;Q++)A.add($,"#6f9f42",(Q-1)*.25,R[3]-.05,-ut+(Q-1)*G*.3,[0,0,0],[.18,.07,.16])}continue}let[N,H,it]=R,lt=Math.max(N,T),ht=Math.min(H,T+20);if(!(ht<=lt)){for(let ut=lt;ut<ht-.01;ut+=1.6){let G=Math.min(1.6,ht-ut),Q=Jt(R,ut+G/2),mt=-(ut+G/2),Ut=Q>4.5?0:R[5]!=null?1:2;if(A.box(["#8f8a80","#6f9f42","#7a5a3a"][Ut],it*2,Q+9,G+.02,0,(Q-9)/2-.06,mt),Ut===0)for(let k=0;k<4;k++)A.box(_(["#cfc8b8","#c2bba9","#d8d2c3"]),1.54,.12,G-.06,-2.4+k*1.6,Q-.06,mt);else if(Ut===1){A.box("#86c24f",it*2,.12,G,0,Q-.06,mt);for(let k of[-.9,.9])A.box("#e9f3dc",.18,.13,G,k,Q-.05,mt)}else{A.box("#b98a55",2.4,.12,G,0,Q-.06,mt);for(let k of[-1,1])A.box("#7fbf4d",2,.13,G,k*2.2,Q-.06,mt)}}T<=N&&N<T+20&&N>0&&A.box("#5f8f35",it*2,.18,.3,0,Jt(R,N)-.05,-(N+.15)),T<=H&&H<T+20&&H<420&&A.box("#5f8f35",it*2,.18,.3,0,Jt(R,H)-.05,-(H-.15))}}for(let R=T;R<T+20;R+=2.5){let N=x(R+1.25);for(let H of[-1,1])A.box(R<60?"#7fae45":"#79ab48",26,N+9,2.52,H*(tt+13.05),(N-9)/2+.35,-(R+1.25)),R%5<1&&!(R>bt-20&&R<bt+4)&&(A.box("#7a4a25",.16,.9,.16,H*(tt+.35),N+.75,-R),A.box("#8d5a35",.08,.12,5,H*(tt+.35),N+.95,-(R+2.5)),A.box("#8d5a35",.08,.12,5,H*(tt+.35),N+.6,-(R+2.5)))}for(let R=T;R<T+20;R+=5)for(let N of[-1,1]){let H=x(R)+.35,it=-(R+f(0,5));R<58&&p()<.55&&R>0?y(A,N*f(7.5,9),H,it,N):(v(A,N*f(5.5,8),H,it,f(3.5,6)),v(A,N*f(9,14),H,it-2,f(5,9)));for(let lt=0;lt<4;lt++)A.add($,_(["#ffffff","#ffd84a","#c78fe0","#ff8fb0"]),N*f(4,6.5),H+.08,-(R+f(0,5)),[0,0,0],[.12,.06,.12]);if(R>238&&R<bt&&p()<.8){let lt=N*f(5,6.5);for(let ht=0;ht<2;ht++){let ut=_(["#3f7fc0","#e7a020","#3f9c6f","#d63d3d"]);A.box("#5c3322",1.1,.25,1.1,lt,H+.12,it+ht*1.6),A.box(ut,1,.45,.9,lt,H+.48,it+ht*1.6),A.box("#fff3df",1.02,.06,.92,lt,H+.72,it+ht*1.6),A.box(ut,1,.4,.9,lt,H+.96,it+ht*1.6),A.box("#5c3322",1.2,.12,1.1,lt,H+1.22,it+ht*1.6)}}R>St-2&&R<Dt&&p()<.35&&A.add(L,"#e8c25a",N*f(4.5,6),H+.6,it,[0,0,0],[1.1,.8,1.1])}M.add(A.mesh(!0,!0))}for(let T of Ht){let A=new z(.03),R=(()=>{for(let N of Lt)if(T>=N[0]&&T<=N[1])return Jt(N,T);return 0})();A.add(j,"#a9713f",0,R+.25,-T+.9,[-.28,0,0],[tt*2-.4,.16,2]);for(let N=0;N<5;N++)A.add(j,"#8d5a35",0,R+.08+N*.1,-T+1.7-N*.4,[-.28,0,0],[tt*2-.3,.04,.06]);for(let N of[-1,1])A.add(j,"#d63d3d",N*(tt-.3),R+.3,-T+.9,[-.28,0,0],[.12,.3,2]);M.add(A.mesh(!0,!0))}}{let o=new z;for(let x of[-1,1])o.box("#f6dfba",1.5,6,2,x*3.4,3,-dt),o.add(Mt,"#c9502f",x*3.4,6.6,-dt,[0,.785,0],[1.4,1.4,1.4]);o.box("#f6dfba",6,1.5,1.6,0,5.2,-dt);for(let x=0;x<8;x++)for(let v=0;v<3;v++)o.box((x+v)%2?"#2a1830":"#ffffff",.72,.05,.5,-2.52+x*.72,.01,-dt-.9-v*.5);for(let x=0;x<9;x++)o.box(["#d63d3d","#f4d03f","#1f8f8a"][x%3],.45,.6,.08,-2.2+x*.55,4.2,-dt+.9,[0,0,.785]);M.add(o.mesh(!0,!0))}let $t=new Ge(new Rr(300,620),new ds({color:"#2f9dbb"}));$t.rotation.x=-Math.PI/2,$t.position.set(0,-4.6,-190),M.add($t);let kt=new pe;{let o=new z;for(let y=0;y<30;y++){let T=y/30*6.283,A=f(16,34);o.add(ft,_(["#8fb9c4","#9cc4cb","#85aebd"]),Math.cos(T)*120,A/2-9,Math.sin(T)*120,[0,f(0,3),0],[22,A,22])}let x=new Ge(o.geo(),new yi({vertexColors:!0,fog:!1}));kt.add(x);let v=new z;for(let y=0;y<12;y++){let T=f(0,6.28),A=f(32,50);for(let R=0;R<3;R++)v.add(nt,"#ffffff",Math.cos(T+R*.07)*110,A+(R==1?2:0),Math.sin(T+R*.07)*110,[0,0,0],[8,3.4,5])}kt.add(new Ge(v.geo(),new yi({color:"#fff",fog:!1})))}M.add(kt),i===3&&($t.material.color.set("#b07a48"),kt.visible=!1);let Tt=(o,x,v,y)=>(o.position.set(x,v,-y),M.add(o),o),re=(()=>{let o=new z;o.box("#c98743",1,1,1,0,0,0);for(let x of[-1,1])for(let v of[-1,1])o.box("#8a5426",1.08,.16,.16,0,x*.46,v*.46),o.box("#8a5426",.16,1.08,.16,x*.46,0,v*.46),o.box("#8a5426",.16,.16,1.08,x*.46,v*.46,0);for(let x of[-1,1])o.box("#a96a32",.14,1.15,.04,0,0,x*.51,[0,0,.785]),o.box("#a96a32",.04,1.15,.14,x*.51,0,0,[.785,0,0]);return o.geo()})(),be=(()=>{let o=new z;return o.add(L,"#d97a45",0,-.12,0,[0,0,0],[.5,.44,.5]),o.add(W,"#d97a45",0,.3,0,[0,0,0],[.2,.3,.2]),o.add(W,"#b85c2e",0,.47,0,[0,0,0],[.3,.1,.3]),o.add(W,"#fff3df",0,-.06,0,[0,0,0],[.505,.1,.505]),o.add(W,"#1f8f8a",0,-.2,0,[0,0,0],[.5,.06,.5]),o.add(W,"#b85c2e",0,-.5,0,[0,0,0],[.28,.08,.28]),o.geo()})(),ze=(()=>{let o=new z;for(let x=0;x<6;x++){let v=-.42+x*.17,y=Math.sin(x*1.9)*.05;o.add(W,"#fbfaf5",y,v,0,[0,0,0],[.5,.11,.5]),o.add(W,"#3f6fb5",y,v+.03,0,[0,0,0],[.505,.025,.505])}return o.add(W,"#3f6fb5",.02,.46,0,[0,0,0],[.38,.01,.38]),o.add(W,"#fbfaf5",.02,.47,0,[0,0,0],[.3,.01,.3]),o.geo()})(),le=(()=>{let o=new z,x="#f0a23a",v="#c9701e",y="#fff1dc";o.add(L,x,0,.52,.05,[0,0,0],[.34,.31,.55]);for(let T of[-.18,.08,.32])o.add(L,v,0,.58,T,[0,0,0],[.345,.28,.06]);o.add(L,y,0,.4,-.1,[0,0,0],[.24,.2,.3]),o.add(L,x,0,.98,-.46,[0,0,0],[.3,.27,.27]),o.add(L,y,0,.9,-.68,[0,0,0],[.15,.1,.08]),o.add(L,"#ee8f9a",0,.95,-.74,[0,0,0],[.045,.03,.03]);for(let T of[-1,1])o.add(ft,x,T*.16,1.22,-.42,[0,0,-T*.25],[.11,.22,.08]),o.add(ft,"#ee8f9a",T*.16,1.2,-.47,[0,0,-T*.25],[.06,.14,.03]),o.add(L,"#ffffff",T*.11,1.03,-.68,[0,0,0],[.07,.085,.04]),o.add(L,"#2a1830",T*.11,1.03,-.715,[0,0,0],[.03,.07,.02]),o.add(j,"#2a1830",T*.25,.9,-.7,[0,T*.3,0],[.22,.012,.012]);for(let[T,A]of[[-.16,-.3],[.16,-.3],[-.16,.35],[.16,.35]])o.add(W,x,T,.17,A,[0,0,0],[.08,.34,.08]),o.add(L,y,T,.03,A-.03,[0,0,0],[.09,.05,.11]);for(let T=0;T<7;T++){let A=T/6;o.add(L,T>4?v:x,0,.55+A*.8,.58+Math.sin(A*2.4)*.26,[0,0,0],[.075,.075,.075])}return o.geo()})(),Et=(()=>{let o=new z,x="#c9952f";o.box(x,1,.08,1.5,0,1,-.35),o.box(x,1,.08,1.5,0,.45,-.35);for(let v of[-1,1])for(let y of[-1,1])o.box("#a3781f",.07,.95,.07,v*.45,.55,-.35+y*.7);for(let v of[-1,1])for(let y of[-1,1])o.add(W,"#33303f",v*.45,.1,-.35+y*.7,[0,0,1.57],[.1,.06,.1]);for(let[v,y]of[[-.25,-.75],[.25,-.75],[-.25,-.25],[.25,-.25],[-.25,.25],[.25,.25]])o.add(W,"#ffffff",v,1.05,y-.35+.35,[0,0,0],[.15,.02,.15]),o.add(W,"#b8321f",v,1.16,y,[0,0,0],[.07,.2,.07]),o.add(W,"#e9f4f7",v,1.3,y,[0,0,0],[.085,.1,.085]);for(let v=0;v<5;v++)o.add($,"#ffffff",f(-.3,.3),.55,-.35+f(-.6,.6),[0,0,0],[.12,.06,.12]);return o.geo()})(),q=(()=>{let o=new z,x="#c7ccd3";o.add(W,x,0,.3,0,[0,0,0],[.6,.55,.6]),o.add(L,x,0,.57,0,[0,0,0],[.6,.14,.6]),o.add(W,x,.62,.5,0,[0,0,-.9],[.07,.5,.07]),o.add(j,"#3a2a22",-.66,.45,0,[0,0,0],[.12,.4,.12]),o.add(L,"#ffffff",0,.86,0,[0,0,0],[.33,.27,.33]);for(let v of[0,2.1,4.2])o.add(L,"#e0452c",Math.cos(v)*.31,.88,Math.sin(v)*.31,[0,-v,0],[.03,.07,.07]);return o.add(L,"#e0452c",0,1.14,0,[0,0,0],[.07,.07,.07]),o.add(W,"#ffffff",.36,.86,0,[0,0,-1.1],[.045,.25,.045]),o.geo()})(),Pt=(()=>{let o=new z;o.add(L,"#c9302c",0,.45,0,[0,0,0],[.98,.42,.98]);for(let x of[-.45,0,.45])o.add(L,"#ffd84a",0,.47,x,[0,0,0],[.99,.4,.07]);for(let x of[-.22,.22])o.add(L,"#2f5f8f",0,.47,x,[0,0,0],[.995,.39,.05]);for(let x of[-1,1])for(let v of[-1,1])o.add(L,"#ffd84a",x*.75,.45,v*.75,[0,0,0],[.12,.12,.12]);return o.geo()})(),It=(()=>{let o=new z;o.box("#7a4a25",1,1,.9,0,0,0);for(let x=0;x<3;x++)for(let v=0;v<3;v++)o.add(W,"#c9925a",-.33+x*.33,-.33+v*.33,-.46,[1.57,0,0],[.15,.02,.15]),o.add(W,"#8d5a35",-.33+x*.33,-.33+v*.33,-.455,[1.57,0,0],[.06,.02,.06]);for(let x of[-1,1])o.box("#5c3322",1.04,.12,.94,0,x*.3,0);return o.geo()})(),Zt=(()=>{let o=new z;o.add(L,"#fffaf0",0,.48,.05,[0,0,0],[.3,.3,.38]),o.add(L,"#fffaf0",0,.7,.38,[.6,0,0],[.12,.25,.08]),o.add(L,"#fffaf0",0,.9,-.25,[0,0,0],[.19,.2,.19]),o.add(ft,"#f0a020",0,.88,-.47,[-1.57,0,0],[.06,.14,.06]),o.add(L,"#e0302c",0,1.1,-.24,[0,0,0],[.04,.08,.12]),o.add(L,"#e0302c",0,.77,-.4,[0,0,0],[.04,.07,.04]);for(let x of[-1,1])o.add(L,"#222",x*.1,.95,-.38,[0,0,0],[.035,.045,.03]),o.add(L,"#efe6d6",x*.27,.5,.05,[0,0,0],[.06,.18,.28]),o.box("#f0a020",.05,.3,.05,x*.1,.15,0),o.box("#f0a020",.14,.04,.2,x*.1,.02,-.05);return o.geo()})(),Xt=(()=>{let o=new z,x="#2a2530",v="#fffdf7";o.add(L,v,0,1.05,-.35,[0,0,0],[.55,.5,.95]);for(let[y,T,A,R]of[[.3,1.25,-.6,.32],[-.35,1.1,-.1,.3],[.25,1,.2,.25],[-.2,1.3,-.9,.22]])o.add(L,x,y,T,A,[0,0,0],[R*1.75,R,R*1.2]);o.add(L,"#f2a7b5",0,.6,-.15,[0,0,0],[.22,.15,.2]);for(let[y,T]of[[-.3,-.95],[.3,-.95],[-.3,.25],[.3,.25]])o.add(W,v,y,.38,T,[0,0,0],[.11,.7,.11]),o.add(W,x,y,.06,T,[0,0,0],[.12,.12,.12]);o.add(L,v,0,1.35,.65,[0,0,0],[.3,.32,.36]),o.add(L,"#f2a7b5",0,1.2,.95,[0,0,0],[.24,.17,.12]);for(let y of[-1,1])o.add(L,x,y*.12,1.48,.92,[0,0,0],[.06,.07,.03]),o.add(ft,"#f3e6c2",y*.2,1.72,.6,[0,0,-y*.6],[.06,.2,.06]),o.add(L,v,y*.36,1.45,.58,[0,0,-y*.4],[.15,.06,.09]),o.add(L,"#1d1a17",y*.05,1.18,1.05,[0,0,0],[.025,.03,.02]);return o.add(W,"#ffc531",0,.95,.75,[0,0,0],[.1,.16,.1]),o.add(W,x,0,1,-1.25,[.4,0,0],[.04,.5,.04]),o.geo()})(),Te=(()=>{let o=new z;return o.add($,"#8f8a86",0,.35,0,[0,.4,0],[.75,.5,.62]),o.add($,"#a39f9a",.25,.55,-.1,[.3,0,0],[.42,.35,.4]),o.add($,"#6f9f42",-.2,.72,.05,[0,0,0],[.3,.1,.28]),o.add($,"#7e7974",-.45,.2,.2,[0,0,0],[.35,.25,.3]),o.geo()})(),Ee=(()=>{let o=new z;o.add(L,"#e8c25a",0,.3,0,[0,0,0],[.95,.75,.95]),o.add(L,"#d4aa45",0,.62,0,[0,0,0],[.6,.35,.6]);for(let x=0;x<14;x++){let v=x/14*6.283;o.add(j,"#f0d27a",Math.cos(v)*.8,.4,Math.sin(v)*.8,[0,-v,.8],[.04,.4,.04])}return o.geo()})(),ye=ne.map(([o,x,v,y])=>{let T=new Ge(y?be:i===3?ze:i===4?It:re,S);return T.castShadow=T.receiveShadow=!0,Tt(T,o,x+.54,v),{x:o,y:x,y0:x,s:v,m:T,kd:y,on:!0,vy:0,pop:0}}),tn=(()=>{let o=new z;o.add(ct,"#fffdf5",0,.5,0,[0,0,0],[.36,.34,.52]),o.add(ft,"#fffdf5",0,.66,.5,[1.1,0,0],[.2,.5,.2]),o.add(W,"#fffdf5",0,.95,-.36,[-.15,0,0],[.11,.75,.11]),o.add(ct,"#fffdf5",0,1.35,-.42,[0,0,0],[.19,.18,.21]),o.add(ft,"#f08a24",0,1.31,-.7,[-1.57,0,0],[.1,.34,.1]);for(let x of[-1,1])o.add(ct,"#222",x*.14,1.42,-.54,[0,0,0],[.045,.06,.045]),o.box("#222",.16,.04,.05,x*.12,1.52,-.56,[0,0,x*.5]),o.add(ct,"#e3e6e4",x*.34,.56,.06,[0,0,0],[.09,.22,.38]),o.box("#f08a24",.07,.25,.07,x*.15,.12,0),o.box("#f08a24",.18,.05,.26,x*.15,.03,-.07);return o.geo()})(),Ae=(()=>{let o=new z;o.box("#2f7fb5",1,.5,1.5,0,.75,-.35),o.box("#245f8a",1.1,.1,1.6,0,1,-.35);for(let x of[-1,1])o.add(W,"#33303f",x*.56,.36,-.45,[0,0,1.57],[.36,.12,.36]),o.add(W,"#f4d03f",x*.62,.36,-.45,[0,0,1.57],[.14,.06,.14]),o.box("#7a4a25",.08,.08,.8,x*.36,.85,.65);for(let x=0;x<22;x++)o.add(nt,_(["#f08a24","#f59a30","#e87a1a"]),f(-.38,.38),1.1+f(0,.3),-.35+f(-.6,.6),[0,0,0],[.19,.19,.19]);o.add(W,"#4a5573",0,.4,1.25,[0,0,0],[.27,.8,.24]),o.add(L,"#ffffff",0,1.1,1.22,[0,0,0],[.38,.45,.32]),o.add(L,"#f0b184",0,1.8,1.2,[0,0,0],[.29,.31,.29]),o.add(L,"#3a2a22",0,1.95,1.27,[0,0,0],[.31,.22,.3]),o.box("#3a2a22",.34,.08,.08,0,1.7,.92);for(let x of[-1,1])o.add(L,"#ffffff",x*.36,1.15,.95,[1.2,0,0],[.1,.3,.1]),o.add(L,"#222",x*.1,1.84,.92,[0,0,0],[.04,.05,.03]);return o.geo()})(),Ne=Yt.map(([o,x,v,y,T],A)=>{let R=new Ge(T?i===3?Et:i===4?Xt:Ae:i===3?le:i===4?Zt:tn,S);return R.castShadow=!0,Tt(R,o,v,x),{x:o,x0:o,y:v,s:x,a:y,m:R,cart:T,ph:A*1.3,on:!0,fly:0}}),In=(()=>{let o=new z;o.add(nt,"#4c7a3a",0,.4,0,[0,0,0],[.75,.5,.6]);for(let x=0;x<22;x++){let v=f(0,6.28),y=f(.1,1.3),T=Math.cos(y);o.add(ft,x%3?"#f3e6c2":"#e06a8f",Math.cos(v)*T*.75,.4+Math.sin(y)*.5,Math.sin(v)*T*.62,[Math.sin(v)*(1.57-y),0,-Math.cos(v)*(1.57-y)],[.07,.45,.07])}return o.geo()})(),zn=ge.map(([o,x,v])=>{let y=new Ge(i===3?q:i===4?Te:In,S);return y.castShadow=!0,Tt(y,o,v,x),i<3&&y.scale.set(1.25,1,1.1),{x:o,s:x,y:v,m:y,on:!0}}),fo=(()=>{let o=new z;o.add(W,"#c93b32",0,.4,0,[0,0,0],[.85,.7,.85]),o.add(W,"#fff3d6",0,.78,0,[0,0,0],[.82,.08,.82]);for(let x of[.08,.72])o.add(W,"#e7a020",0,x,0,[0,0,0],[.92,.12,.92]);for(let x=0;x<12;x++){let v=x/12*6.283;o.box("#fff3d6",.05,.66,.05,Math.cos(v)*.87,.4,Math.sin(v)*.87,[0,-v,(x%2,0)])}return o.geo()})(),Mi=rt.map(([o,x,v])=>{let y=new Ge(i===3?Pt:i===4?Ee:fo,S);return y.castShadow=!0,Tt(y,o,v,x),{x:o,s:x,y:v,m:y,t:0}}),jn=Qe.map(([o,x,v])=>{let y=new z;y.add(W,"#1746a8",0,0,0,[1.57,0,0],[.5,.14,.5]),y.add(W,"#ffffff",0,0,0,[1.57,0,0],[.35,.18,.35]),y.add(W,"#58b8ee",0,0,0,[1.57,0,0],[.24,.22,.24]),y.add(W,"#101828",0,0,0,[1.57,0,0],[.11,.26,.11]);let T=y.mesh();return Tt(T,o,v+1,x),{x:o,s:x,y:v,m:T,on:!0}}),ii=Wt.map(([o,x,v])=>{let y=new z;y.box("#7a4a25",.18,2.6,.18,-.6,1.3,0),y.box("#7a4a25",.18,2.6,.18,.6,1.3,0),y.box("#8d5a35",1.6,.2,.26,0,2.6,0);let T=new pe;T.add(y.mesh());let A=new z;A.add(new Cn(.16,.42,.6,14),"#f0b429",0,-.45,0),A.add(ct,"#f0b429",0,-.16,0,[0,0,0],[.17,.14,.17]),A.add(ct,"#8a5a12",0,-.8,0,[0,0,0],[.1,.1,.1]);let R=A.mesh();return R.position.y=2.5,R.scale.setScalar(1.35),T.add(R),Tt(T,o,v,x),o===0&&T.scale.set(4.4,1.75,1.5),o===0&&R.scale.set(1.35/2.5,1.35,1.35),{x:o,s:x,y:v,bell:R,on:!1,t:0}});for(let o of Nt){let x=new z;if(i===4){for(let v of[-1.05,-.35,.35,1.05])x.add(W,"#7a4a25",v,-.2,0,[1.57,0,0],[.36,4.1,.36]),x.add(W,"#c9925a",v,-.2,-2.06,[1.57,0,0],[.3,.02,.3]);x.box("#5c3322",2.9,.12,.2,0,.05,-1.4),x.box("#5c3322",2.9,.12,.2,0,.05,1.4)}else if(i===3){x.add(W,"#a85d2e",0,-.16,0,[0,0,0],[1.6,.1,2.1]),x.add(W,"#d0873f",0,-.1,0,[0,0,0],[1.5,.1,2]),x.add(W,"#e9a65a",0,-.045,0,[0,0,0],[1.05,.02,1.4]);for(let v=0;v<12;v++){let y=v/12*6.283;x.add($,"#a85d2e",Math.cos(y)*1.25,-.04,Math.sin(y)*1.68,[0,0,0],[.09,.03,.09])}}else for(let v=0;v<5;v++)x.box(v%2?"#b67a42":"#c98d52",2.8,.25,.76,0,-.13,-1.6+v*.8);if(i<3)for(let v of[-1,1])x.box("#d63d3d",.16,.34,4.1,v*1.4,-.13,0);o.m=x.mesh(!0,!0),Tt(o.m,0,0,o.s)}let Or=(()=>{let o=new z;o.add(new Pn(.3,.115,7,16),"#d98324");for(let x=0;x<16;x++){let v=x/16*6.283;o.add(nt,"#ffeec2",Math.cos(v)*(.3+(x%2?.05:-.05)),Math.sin(v)*(.3+(x%2?.05:-.05)),x%4<2?.1:-.1,[0,0,0],[.03,.04,.03])}return o.geo()})(),bi=new Qs(Or,S,ie.length);bi.frustumCulled=!1,M.add(bi);let wn=ie.map(([o,x,v,,y])=>({x:o,y:x,s:v,p:y,on:!0,f:0}));if(i===4)for(let o of wn)Ht.some(x=>o.s>x+1&&o.s<x+9)&&(o.kz=!0);let kn=new pe,Ln=2.7;if(i===1){let o=new z;o.add(new Cn(Ln,Ln,2.6,30),"#f6c431",0,0,0,[0,0,1.57]);for(let x of[-1,1]){o.add(new Cn(Ln*.9,Ln*.9,.1,30),"#ffdf72",x*1.32,0,0,[0,0,1.57]);for(let[v,y,T]of[[1.2,.6,.42],[-.8,1.1,.5],[-1,-1,.34],[.7,-1.3,.46],[0,0,.3]])o.add(new Cn(T,T,.12,12),"#d99a17",x*1.37,v,y,[0,0,1.57])}for(let x=0;x<11;x++){let v=x/11*6.283;o.add(nt,"#d99a17",(x%3-1)*.75,Math.cos(v)*Ln,Math.sin(v)*Ln,[v,0,0],[.38,.09,.38])}kn.add(o.mesh())}kn.visible=!1,M.add(kn);let I=ae.map(([o,x,v],y)=>{let T=new z(.028),A=v?i===3?1.2:1.3:2.95,R=v?i===3?1.15:.85:.7,N=v?1.05:.42;if(i===4){if(v){T.add(W,"#e8c25a",0,1.05,0,[0,0,1.57],[1.05,2.3,1.05]);for(let ut of[-1,1])T.add(W,"#d4aa45",ut*1.16,1.05,0,[0,0,1.57],[.98,.03,.98]),T.add(W,"#c9952f",ut*1.17,1.05,0,[0,0,1.57],[.5,.03,.5]);for(let ut of[-.5,.5])T.add(W,"#d63d3d",ut,1.05,0,[0,0,1.57],[1.07,.08,1.07])}else{T.add(W,"#7a4a25",0,.3,0,[0,0,1.57],[.3,5.9,.3]);for(let ut of[-1,1])T.add(W,"#c9925a",ut*2.96,.3,0,[0,0,1.57],[.27,.02,.27]);for(let ut=0;ut<5;ut++)T.add($,"#6f9f42",-2.2+ut*1.1,.55,0,[0,0,0],[.2,.08,.18])}let ht=T.mesh(!0,!0);return Tt(ht,o,0,x),{x:o,s:x,hi:v,hw:v?1.2:2.95,hd:v?1.1:.5,h:v?2.1:.55,m:ht,on:!0}}if(i===3){if(v){T.add(W,"#c7ccd3",0,.95,0,[0,0,0],[1.15,1.9,1.15]),T.add(W,"#aeb5be",0,1.92,0,[0,0,0],[1.2,.1,1.2]),T.add(L,"#3a2a22",0,2.05,0,[0,0,0],[.2,.14,.2]);for(let ut of[-1,1])T.add(j,"#3a2a22",ut*1.25,1.55,0,[0,0,0],[.3,.14,.5]);T.add(W,"#c9302c",0,.95,0,[0,0,0],[1.16,.25,1.16])}else{T.box("#c9302c",5.9,.16,1.4,0,.08,0);for(let ut of[-2.2,-1.1,0,1.1,2.2])T.box("#ffffff",.18,.17,1.42,ut,.08,0);for(let ut=0;ut<7;ut++){let G=-2.5+ut*.83;if(T.add(W,"#ffffff",G,.18,0,[0,0,0],[.36,.06,.36]),T.add(W,"#3f6fb5",G,.185,0,[0,0,0],[.365,.02,.365]),ut%2)for(let[Q,mt]of[[-.12,0],[.12,0],[0,.12]])T.add(L,"#5f8f35",G+Q,.29,mt,[0,.4,0],[.17,.07,.08]);else T.add(Mt,"#d99a3c",G,.32,0,[0,.5,0],[.22,.18,.22])}}let ht=T.mesh(!0,!0);return Tt(ht,o,0,x),{x:o,s:x,hi:v,hw:A,hd:R,h:v?2.05:.55,m:ht,on:!0}}let H=(ht,ut,G,Q)=>{for(let mt=0;mt<5;mt++){let Ut=mt*1.257;T.nl(L,"#ff8fb0",ht+Math.cos(Ut)*.07,ut+(Q?Math.sin(Ut)*.07:0),G+(Q?0:Math.sin(Ut)*.07),[0,0,0],[.05,Q?.05:.02,Q?.02:.05])}T.nl(L,"#ffd84a",ht,ut,G,[0,0,0],[.035,.035,.035])};T.add(j,"#fffaf0",0,N/2,0,[0,0,0],[A*2,N,R*2]);for(let ht of[-1,1]){for(let ut=0;ut<A*2/.36;ut++)T.nl(L,"#ee3f5c",-A+.18+ut*.36,.06,ht*R,[0,0,0],[.17,.09,.03]);for(let ut=0;ut<Math.floor(A*2/.6);ut++)H(-A+.35+ut*.6,N*.62,ht*(R+.015),1)}let it=(ht,ut,G)=>{if(T.add(W,"#ffffff",ht,N+.04,ut,[0,0,0],[.33,.05,.33]),G===0)for(let[Q,mt,Ut]of[[-.1,.13,-.08],[.1,.13,-.08],[0,.13,.1],[0,.25,0]])T.add(L,"#5f8f35",ht+Q,N+mt,ut+Ut,[0,.4,0],[.18,.075,.085]);else if(G===1)for(let[Q,mt,Ut]of[[-.11,.12,0],[.11,.12,0],[0,.24,0]])T.add(Mt,"#d99a3c",ht+Q,N+mt,ut+Ut,[0,.5,0],[.17,.2,.17]);else T.add(L,"#e0452c",ht,N+.08,ut,[0,0,0],[.24,.12,.24])};if(v){for(let ht of[-.85,0,.85])it(ht,-.45,(y+Math.round(ht+1))%3);T.add(W,"#d63d3d",-.5,N+.42,.3,[0,0,0],[.42,.7,.42]),T.add(W,"#fff3df",-.5,N+.8,.3,[0,0,0],[.45,.08,.45]),T.add(L,"#2a1830",-.5,N+.89,.3,[0,0,0],[.07,.07,.07]),T.add(W,"#1f8f8a",.5,N+.3,.3,[0,0,0],[.4,.46,.4]),T.add(W,"#e7a020",.5,N+.72,.3,[0,0,0],[.33,.4,.33]),T.add(L,"#e7a020",.5,N+.95,.3,[0,0,0],[.32,.14,.32])}else for(let ht=0;ht<7;ht++)it(-2.5+ht*.83,ht%2?.22:-.2,ht%3);let lt=T.mesh(!0,!0);return Tt(lt,o,0,x),{x:o,s:x,hi:v,hw:A,hd:R,h:v?2.15:.6,m:lt,on:!0}}),J=Bt.map(([o,x,v],y)=>{let T=new z,A=["#d63d3d","#1f8f8a","#e7a020","#7a4fb0"][y],R=Math.round(v*2/.5);for(let H=0;H<5;H++)T.box(H%2?"#fff3df":A,.64,.14,v*2,-1.28+H*.64,-.07,0);for(let H of[-1,1]){for(let it=0;it<5;it++)T.add(nt,it%2?"#fff3df":A,-1.28+it*.64,-.16,H*v,[0,0,0],[.32,.22,.07]);for(let it of[-1,1])T.add(W,"#7a4a25",it*1.4,-3.2,H*(v-.2),[0,0,0],[.09,6,.09])}let N=T.mesh(!0,!0);return Tt(N,o,U,x),{x:o,s:x,hl:v,m:N,t:0}}),at=(o=>{let x=new z(.03);x.add(L,"#5f8f35",0,0,0,[0,0,0],[.46,.21,.22]);for(let v of[-.22,0,.22])x.nl(L,"#456f24",v,0,0,[0,0,.25],[.025,.205,.215]);return x.nl(L,"#f4ead0",.42,0,0,[0,0,0],[.07,.12,.13]),x.nl(L,"#f4ead0",-.42,0,0,[0,0,0],[.07,.12,.13]),x}),ot=Ue.map(([o,x])=>{let v=at().mesh();return Tt(v,o,1,x),v.scale.setScalar(1.45),{x:o,s:x,y:0,m:v,on:!0}}),K=(()=>{let o=new z(.03);if(i===1){o.add(j,"#3f5fa8",0,.35,0,[0,0,0],[.62,.22,.26]),o.add(j,"#2f4680",0,.47,0,[0,0,0],[.66,.08,.3]);for(let v of[-1,1])o.add(j,"#3f5fa8",v*.19,-.12,0,[0,0,v*.07],[.27,.85,.24]),o.add(j,"#8da7e0",v*.22,-.54,0,[0,0,v*.07],[.3,.08,.27]);o.nl(j,"#e7a020",-.2,-.05,-.135,[0,0,0],[.16,.16,.02])}else if(i===4){o.add(L,"#5b6b54",0,.1,0,[0,0,0],[.5,.22,.48]);for(let v of[-.22,0,.22])o.nl(L,"#46543f",v,.12,0,[0,0,0],[.02,.21,.47-Math.abs(v)]);o.add(L,"#46543f",0,.02,-.42,[.15,0,0],[.33,.05,.2])}else if(i===3){o.tor=1;for(let v of[-1,1])o.add(new Pn(.24,.055,8,20),"#3a2a22",v*.3,0,0);o.tor=0,o.add(j,"#3a2a22",0,.05,0,[0,0,0],[.16,.06,.06]);for(let v of[-1,1])o.nl(W,"#bfe6ff",v*.3,0,0,[1.57,0,0],[.2,.02,.2]),o.add(j,"#3a2a22",v*.53,.05,.28,[0,0,0],[.05,.05,.58])}else{o.tor=1,o.add(new Pn(.24,.08,10,20),"#ffc531",0,.35,0),o.tor=0,o.add(W,"#ffc531",0,-.2,0,[0,0,0],[.075,.7,.075]);for(let v of[-.28,-.48])o.add(j,"#ffc531",.15,v,0,[0,0,0],[.22,.1,.1])}let x=o.mesh();return Tt(x,st[0],st[2],st[1]),x.scale.setScalar(1.3),{x:st[0],s:st[1],y:st[2],m:x,on:!0}})(),Ct="#fff4df",Ft="#ecd6b8",Gt="#c9773f",qt=new pe,te=new pe,jt=new pe,ee=[],_e=new pe,we=new pe,fe=new pe,Tn=new pe;_e.add(we);{let o=new z(.028);o.add(L,Ct,0,.8,.05,[0,0,0],[.43,.41,.6]);for(let[N,H,it,lt]of[[0,1.06,-.22,.2],[.26,.98,.42,.17],[-.27,.98,.42,.17],[.3,.95,-.1,.17],[0,.98,.56,.18]])o.add(L,Ct,N,H,it,[0,0,0],[lt,lt*.85,lt]);o.nl(L,Gt,-.17,1,.16,[0,0,0],[.28,.235,.32]),o.nl(L,Gt,.33,.82,.3,[0,0,0],[.13,.19,.2]),o.nl(L,Ft,0,.58,.05,[0,0,0],[.34,.21,.5]),o.add(L,Ct,0,1.1,.68,[.7,0,0],[.1,.2,.1]),o.add(W,Ct,0,1.02,-.46,[-.5,0,0],[.19,.5,.19]),o.tor=1,o.add(new Pn(.23,.06,8,18),"#e23c3c",0,1.04,-.5,[1.1,0,0]),o.tor=0,o.add(L,"#ffc531",0,.82,-.72,[0,0,0],[.12,.13,.12]),o.nl(L,"#c9861b",0,.71,-.74,[0,0,0],[.05,.05,.05]),we.add(o.mesh());let x=new z(.026);x.add(L,Ct,0,.12,0,[0,0,0],[.34,.35,.33]),x.nl(L,Gt,-.17,.18,-.12,[0,0,0],[.2,.25,.235]),x.add(L,"#f9d9c2",0,-.08,-.27,[0,0,0],[.33,.2,.24]);let v=new z(.026),y=new z(.026),T=new z(.02);v.nl(j,"#2a1830",0,-.15,-.485,[0,0,0],[.2,.025,.03]);for(let N of[-1,1]){x.nl(L,"#2a1830",N*.1,-.02,-.485,[0,0,0],[.032,.045,.025]),v.nl(L,"#2a1830",N*.11,-.135,-.48,[0,0,0],[.02,.03,.02]),v.add(L,"#fff9d6",N*.175,.2,-.25,[0,0,0],[.155,.155,.13]),v.nl(L,"#2a1830",N*.17,.165,-.365,[0,0,0],[.06,.04,.025]),y.add(L,"#fffdf0",N*.2,.26,-.26,[0,0,0],[.2,.235,.14]),y.nl(L,"#2a1830",N*.17,.24,-.395,[0,0,0],[.038,.045,.02]),y.nl(j,"#2a1830",N*.21,.55,-.3,[0,0,-N*.45],[.24,.05,.05]),T.nl(L,N<0?"#b9672f":"#f2dfc0",N*.175,.2,-.25,[0,0,0],[.16,.16,.13]),T.nl(new Pn(.1,.021,8,16,Math.PI),"#2a1830",N*.175,.215,-.375,[0,0,Math.PI]),T.nl(L,"#f59a8a",N*.27,.02,-.4,[0,0,0],[.075,.045,.03]),x.add(L,N<0?Gt:Ct,N*.47,.1,.04,[0,0,-N*.35],[.22,.1,.1]),x.nl(L,"#f0a79a",N*.48,.09,-.03,[0,0,-N*.35],[.15,.055,.05]);for(let H=0;H<9;H++){let it=H/8,lt=.1*(1-it*.72);x.add(L,H%2?"#a98d74":"#8f7460",N*(.13+Math.sin(it*1.5)*.42),.42+Math.sin(it*2)*.3,.02+it*.06,[0,0,0],[lt,lt,lt])}}for(let[N,H]of[[0,.47],[-.12,.42],[.12,.42]])x.add(L,"#fffaf0",N,H,-.13,[0,0,0],[.1,.09,.1]);x.add(ft,Ft,0,-.34,-.27,[Math.PI,0,0],[.08,.26,.08]),y.add(L,"#6d1830",0,-.17,-.43,[0,0,0],[.15,.13,.09]),y.nl(j,"#ffffff",0,-.085,-.505,[0,0,0],[.15,.05,.03]),y.nl(L,"#f0707a",0,-.235,-.485,[0,0,0],[.08,.045,.04]),T.nl(new Pn(.13,.02,8,18,Math.PI),"#2a1830",0,-.1,-.5,[0,0,Math.PI]);for(let[N,H]of[[v,qt],[y,te],[T,jt]])H.add(N.mesh()),fe.add(H);for(let N=0;N<4;N++){let H=new z(.015);H.add(L,"#7fd4f5",0,0,0,[0,0,0],[.05,.075,.045]),H.add(ft,"#7fd4f5",0,.085,0,[0,0,0],[.036,.1,.036]);let it=H.mesh(!1);ee.push(it),te.add(it)}fe.add(x.mesh());let A=new us(1,20,8,0,Math.PI*2,0,Math.PI*.47),R=new z(-1);for(let N of[-1,1])R.add(A,"#2a1830",N*.175,.192,-.25,[-.1,0,0],[.17,.17,.146]),R.add(A,N<0?"#a85d2e":"#e3c9a6",N*.175,.212,-.25,[-.1,0,0],[.178,.178,.156]);Tn.add(R.mesh()),fe.add(Tn),fe.position.set(0,1.3,-.62),we.add(fe)}let Pe=[[-.22,-.3],[.22,-.3],[-.22,.38],[.22,.38]].map(([o,x])=>{let v=new z(.024);v.add(W,Ct,0,-.2,0,[0,0,0],[.11,.42,.11]),v.add(W,"#4a3440",0,-.44,0,[0,0,0],[.12,.13,.12]);let y=v.mesh();return y.position.set(o,.52,x),we.add(y),y}),se=(()=>{let o=new z(.03);return o.add(L,Ct,0,0,0),o.nl(L,Gt,-.45,.55,.35,[0,0,0],[.52,.5,.5]),o.nl(L,Gt,.6,-.2,.45,[0,0,0],[.42,.46,.42]),o.nl(L,Ft,0,-.3,-.1,[0,0,0],[.8,.72,.8]),o.mesh()})();we.add(se),M.add(_e),_e.scale.setScalar(1.05);let Re=new pe,Ie=new pe,cn=new pe,Gn=new pe;{let o=new z(.03),x="#f6c19b";o.add(new Cn(.34,.5,.62,20),"#5a3f86",0,.52,0),o.nl(new Cn(.485,.5,.05,20),"#ffd84a",0,.28,0);for(let A of[-1,1])o.add(L,"#7b2d3e",A*.2,.1,-.1,[0,0,0],[.16,.1,.24]);o.add(L,"#3f9c8f",0,1.15,0,[0,0,0],[.46,.46,.37]);for(let A of[.95,1.13,1.31])o.nl(L,"#ffd84a",0,A,-.375,[0,0,0],[.035,.035,.02]);o.add(L,"#3f9c8f",-.47,1.08,-.04,[0,0,-.5],[.12,.32,.12]),o.add(L,x,-.62,.82,-.08,[0,0,0],[.11,.11,.11]),Re.add(o.mesh());let v=new z(.03);v.add(L,"#c42a6e",0,.02,.06,[0,0,0],[.45,.47,.4]),v.add(L,"#c42a6e",0,-.42,-.12,[0,0,0],[.15,.11,.12]),v.add(L,x,0,0,-.13,[0,0,0],[.34,.36,.29]);for(let A=0;A<13;A++){let R=A/13*6.283;for(let N=0;N<4;N++){let H=N*1.57;v.nl(L,A%2?"#ffffff":"#ffe08a",Math.cos(R)*.4+Math.cos(H)*.035,.04+Math.sin(R)*.41+Math.sin(H)*.035,-.13+A%3*.04,[0,0,0],[.035,.035,.03])}}for(let A of[-1,1])v.nl(new Pn(.075,.02,8,14,Math.PI),"#2a1830",A*.13,.06,-.4,[0,0,0]),v.nl(j,"#7a4a35",A*.14,.2,-.385,[0,0,-A*.15],[.15,.035,.03]),v.nl(L,"#f08f7a",A*.21,-.07,-.37,[0,0,0],[.07,.05,.04]);v.add(L,"#eda27c",0,-.02,-.43,[0,0,0],[.075,.07,.06]),v.nl(new Pn(.1,.02,8,14,Math.PI),"#2a1830",0,-.11,-.41,[0,0,Math.PI]),v.nl(L,"#5c3322",-.19,-.17,-.36,[0,0,0],[.022,.022,.02]),Ie.add(v.mesh()),Ie.position.y=1.85,Re.add(Ie);let y=new z(.026);y.add(L,"#3f9c8f",0,-.04,-.22,[1.25,0,0],[.12,.34,.12]),y.add(L,x,0,-.02,-.55,[0,0,0],[.11,.11,.11]),y.add(W,"#ffffff",0,.1,-.72,[0,0,0],[.42,.05,.42]);for(let[A,R,N]of[[-.15,.2,-.62],[.14,.2,-.62],[0,.2,-.82],[0,.34,-.7]])y.add(L,"#5f8f35",A,R,N,[0,.3,0],[.2,.09,.1]);cn.add(y.mesh()),cn.position.set(.34,1.25,0),Re.add(cn);let T=new z(.03);T.add(W,"#d63d3d",0,0,-.85,[0,0,0],[.56,.6,.56]),T.add(W,"#fff3df",0,.3,-.85,[0,0,0],[.6,.07,.6]);for(let A=0;A<9;A++){let R=A*.698;T.nl(L,"#ffffff",Math.cos(R)*.56,-.03,-.85+Math.sin(R)*.56,[0,0,0],[.055,.055,.055])}for(let A=0;A<9;A++){let R=A*.9,N=A<6?.33:.12;T.add(L,"#5f8f35",Math.cos(R)*N,.38+(A<6?0:.14),-.85+Math.sin(R)*N,[0,R,0],[.23,.1,.11])}for(let A of[-1,1])T.add(j,"#2a1830",A*.64,.12,-.85,[0,0,0],[.16,.09,.26]),T.add(L,"#3f9c8f",A*.56,-.02,-.32,[1.35,0,A*.1],[.13,.42,.13]),T.add(L,x,A*.64,.06,-.74,[0,0,0],[.12,.12,.12]);Gn.add(T.mesh()),Gn.position.y=1.16,Re.add(Gn)}Re.scale.setScalar(1.08),M.add(Re);let ln=new pe,yn=new pe,Le=new pe,En=new pe,Qn=new pe,$e=new pe,Vi=new pe;ln.add(yn);let gs="#f0b184",Wi,uo;{let o=new z(.03);o.add(L,"#8a4b32",0,1.22,0,[0,0,0],[.46,.5,.34]),o.nl(L,"#8fc7e8",0,1.22,-.05,[0,0,0],[.17,.49,.335]);for(let R of[-.07,.07])o.nl(L,"#6dabd2",R,1.22,-.06,[0,0,0],[.016,.47,.335]);for(let R of[1.05,1.25,1.43])o.nl(L,"#2a1830",0,R,-.385+(R>1.4?.04:0),[0,0,0],[.026,.026,.02]);o.add(W,"#ffffff",0,.82,0,[0,0,0],[.4,.22,.31]);for(let R of[-1,1])o.add(W,"#ffffff",R*.2,.66,0,[0,0,0],[.21,.26,.25]);for(let R=0;R<10;R++){let N=R/10*6.283;o.nl(L,"#ee3f5c",Math.cos(N)*.4,.84,Math.sin(N)*.31,[0,0,0],[.05,.05,.05])}for(let R of[-1,1])for(let N=0;N<6;N++){let H=N/6*6.283+.5;o.nl(L,"#ee3f5c",R*.2+Math.cos(H)*.205,.66,Math.sin(H)*.245,[0,0,0],[.045,.045,.045])}yn.add(o.mesh());let x=new z(.03);x.add(L,gs,0,0,0,[0,0,0],[.36,.42,.34]);for(let R of[-1,1])x.add(L,gs,R*.37,-.02,.03,[0,0,0],[.09,.12,.07]),x.nl(L,"#e8e4ea",R*.31,.1,.06,[0,0,0],[.08,.14,.16]),x.add(L,"#f4f1f5",R*.23,-.13,-.33,[0,0,R*.28],[.27,.1,.1]);x.add(L,"#e08c66",0,-.01,-.39,[0,0,0],[.13,.12,.12]),Le.add(x.mesh());let v=new z(.024);for(let R of[-1,1])v.add(L,"#ffffff",R*.15,0,0,[0,0,0],[.14,.17,.1]),v.nl(L,"#2a1830",R*.14,-.01,-.095,[0,0,0],[.035,.045,.02]);En.add(v.mesh()),En.position.set(0,.14,-.28),Le.add(En);let y=new z(.02);for(let R of[-1,1])y.nl(new Pn(.095,.022,8,16,Math.PI),"#2a1830",R*.15,.12,-.345,[0,0,Math.PI]),y.nl(L,"#ee8f72",R*.26,-.02,-.25,[0,0,0],[.07,.05,.04]);y.nl(new Pn(.11,.022,8,16,Math.PI),"#2a1830",0,-.235,-.335,[0,0,Math.PI]),Vi.add(y.mesh(!1)),Le.add(Vi);let T=new z(.02);T.add(L,"#6d1830",0,0,0,[0,0,0],[.15,.17,.08]),T.nl(L,"#f0707a",0,-.08,-.05,[0,0,0],[.09,.06,.05]),Qn.add(T.mesh()),Qn.position.set(0,-.3,-.25),Le.add(Qn);let A=new z(.03);A.add(L,"#5b6b54",0,.04,.02,[0,0,0],[.43,.19,.42]);for(let R of[-.2,0,.2])A.nl(L,"#46543f",R,.05,.02,[0,0,0],[.015,.185-Math.abs(R)*.1,.415-Math.abs(R)*.2]),A.nl(L,"#46543f",0,.05,.02+R,[0,0,0],[.42-Math.abs(R)*.2,.185-Math.abs(R)*.1,.015]);A.add(L,"#46543f",0,-.03,-.36,[.15,0,0],[.28,.045,.17]),$e.add(A.mesh()),$e.position.y=.33,Le.add($e),Le.position.y=1.98,yn.add(Le),Wi=[-1,1].map(R=>{let N=new z(.026);N.add(L,"#8fc7e8",0,-.27,0,[0,0,0],[.115,.34,.115]),N.add(L,gs,0,-.64,0,[0,0,0],[.125,.13,.12]);let H=N.mesh();return H.position.set(R*.41,1.5,0),yn.add(H),H}),uo=[-1,1].map(R=>{let N=new z(.024);N.add(W,gs,0,-.2,0,[0,0,0],[.085,.36,.085]),N.add(W,"#ffffff",0,-.38,0,[0,0,0],[.1,.14,.1]),N.add(L,"#33303f",0,-.5,-.07,[0,0,0],[.13,.09,.21]);let H=N.mesh();return H.position.set(R*.19,.6,0),yn.add(H),H})}M.add(ln),ln.scale.setScalar(1.06);let xt={x:0,y:0,s:0,role:"",fly:0,vy:0,vx:0,rot:Math.PI,run:0,seen:!1},po=[],Xi=Qt.map(([o,x,v])=>{let y=new z(.03);for(let A=0;A<8;A++){let R=A/7,N=.2*(1-R*.85);y.add(L,"#e8271c",Math.sin(R*1.7)*.22-.1,.28-R*.72,0,[0,0,0],[N,N*1.1,N])}y.add(L,"#3f8f3a",-.1,.42,0,[0,0,0],[.17,.07,.17]),y.add(W,"#3f8f3a",-.07,.55,0,[0,0,-.3],[.04,.2,.04]),y.nl(L,"#ff9a8c",-.17,.22,-.17,[0,0,.2],[.035,.1,.03]);let T=y.mesh();return Tt(T,o,v+1.05,x),T.scale.setScalar(1.25),{x:o,s:x,y:v,m:T,on:!0}}),_s=new Ge(new ja(.52,20),new yi({color:"#3a2413",transparent:!0,opacity:.38,depthWrite:!1}));_s.rotation.x=-Math.PI/2,M.add(_s);let sr=jn[0].m.clone();sr.scale.setScalar(.6),M.add(sr);let xs=zt.map(([o,x])=>{let v=new z(.03);v.add(W,"#ffffff",0,-.28,0,[0,0,0],[.5,.04,.5]);for(let[T,A,R]of[[-.17,0,0],[.17,0,0],[0,.3,0]]){v.add(j,"#ff8fb6",T,A,R,[0,.3,0],[.3,.3,.3]);for(let N=0;N<4;N++)v.nl($,"#ffffff",T+f(-.12,.12),A+.15,R+f(-.12,.12),[0,0,0],[.05,.02,.05])}let y=v.mesh();return Tt(y,o,1,x),y.scale.setScalar(1.3),{x:o,s:x,y:0,m:y,on:!0}}),Fr=vt.map(o=>({s:o,on:!1})),Si=new pe,qi=new pe,rr=[];if(i===3){let o=new z(.03);o.add(W,"#ffffff",0,.28,0,[0,0,0],[.42,.56,.42]),o.add(W,"#ff8fb6",0,.3,0,[0,0,0],[.425,.2,.425]),o.add(W,"#7a4a25",0,.3,0,[0,0,0],[.43,.04,.43]),Si.add(o.mesh());let x=new z(.03);x.add(W,"#ff8fb6",0,0,0,[0,0,0],[.46,.07,.46]),x.add(L,"#ffffff",0,.06,0,[0,0,0],[.12,.05,.12]),qi.add(x.mesh()),qi.position.y=.6,Si.add(qi),Tt(Si,.55,0,dt+2.45);for(let v=0;v<4;v++){let y=at().mesh();y.scale.setScalar(1.15),y.visible=!1,M.add(y),rr.push({m:y,vx:0,vy:0,vs:0,x:0,y:0,s:0})}}let ar=new pe,Yi=new pe,ys=[];if(i===3){let o=new z(.03);o.add(W,"#d63d3d",0,0,0,[1.57,0,0],[1,2.4,1]),o.add(L,"#d63d3d",0,0,-1.2,[0,0,0],[1,1,.4]),o.add(W,"#2a2a33",0,.95,0,[0,0,0],[.12,.3,.12]),o.add(j,"#2a2a33",0,1.12,0,[0,0,0],[.9,.14,.14]);for(let T of[-1,1])for(let A of[-1,1])o.add(W,"#2a2a33",T*.75,-.85,A*.8,[0,0,1.57],[.3,.2,.3]);o.add(W,"#c7ccd3",0,0,-1.45,[1.57,0,0],[.35,.3,.35]),ar.add(o.mesh()),ar.visible=!1,M.add(ar);let x=new z(.03);x.add(j,"#6d7480",0,.2,0,[0,0,0],[3.4,.3,.8]),x.add(j,"#d63d3d",0,.37,0,[0,0,0],[3.42,.08,.5]),x.add(j,"#2a2a33",0,.03,.05,[0,0,0],[3.3,.08,.5]),x.add(W,"#9aa3ad",0,.75,.25,[-.5,0,0],[.2,.8,.2]),Yi.add(x.mesh()),Yi.visible=!1,M.add(Yi);let v=new Cn(1,1,1,9,1,!0),y=new ds({color:"#8d96a1",side:qn});for(let T=0;T<12;T++){let A=new Ge(v,y);A.visible=!1,M.add(A),ys.push(A)}}let or=new pe;if(i===4){let o=new z(.03);for(let x of[-1,1])o.add(j,"#7a4a25",x*.42,.06,0,[0,0,0],[.1,.1,2.1]),o.add(W,"#7a4a25",x*.42,.25,-1.05,[1.57,0,0],[.06,.4,.06]),o.add(j,"#5c3322",x*.42,.2,0,[0,0,0],[.08,.25,.08]);for(let x=0;x<5;x++)o.add(j,"#c9925a",0,.3,-.8+x*.4,[0,0,0],[1.05,.08,.32]);o.add(W,"#d63d3d",0,.45,-1.1,[0,0,1.57],[.04,.9,.04]),or.add(o.mesh())}or.visible=!1,_e.add(or);let Br=new pe;i===4&&(Br.add(or.children[0].clone()),Tt(Br,0,Jt(Lt[2],St),St+1)),M.add(Br);let kf=(()=>{let o=new z;o.add(Y,"#ffc531",0,0,0,[0,0,0],[.5,.42,.65]);for(let x of[-.15,.18])o.add(Y,"#2a1830",0,0,x,[0,0,0],[.51,.43,.1]);o.add(Y,"#2a1830",0,.05,-.6,[0,0,0],[.33,.33,.3]);for(let x of[-1,1])o.add(Y,"#eaf6ff",x*.45,.4,0,[0,0,x*.5],[.35,.08,.25]);return o.geo()})(),mo=48,Dn=new Qs(kf,S,mo);Dn.frustumCulled=!1,Dn.visible=!1,M.add(Dn);let Gf=Array.from({length:mo},(o,x)=>({a:Math.random()*6.28,b:Math.random()*6.28,r:.4+Math.random(),w:1.5+Math.random()*2.5})),en=new pe,cr=new pe;if(i===4){let o=()=>{let x=new z(.03);x.add(L,"#b5683a",0,.42,0,[0,0,0],[.46,.44,.46]),x.add(W,"#b5683a",0,.85,0,[0,0,0],[.28,.16,.28]),x.add(W,"#8d4a25",0,.94,0,[0,0,0],[.32,.05,.32]),x.add(W,"#f0a820",0,.92,0,[0,0,0],[.26,.04,.26]);for(let v of[0,2,4.2])x.add(L,"#f0a820",Math.cos(v)*.3,.85,Math.sin(v)*.3,[0,0,0],[.07,.16,.07]);for(let v=0;v<8;v++){let y=v/8*6.283;x.nl(L,"#e8d0a0",Math.cos(y)*.46,.42,Math.sin(y)*.46,[0,-y,0],[.03,.04,.04])}return x.mesh()};en.add(o()),Tt(en,.55,0,dt+2.45),cr.add(o()),Tt(cr,0,0,bt-3)}let zr=!1;M.add(en),M.add(cr);let lr=160,si=new Qs(j,new ds,lr);si.frustumCulled=!1,M.add(si);let go=Array.from({length:lr},()=>({t:0,x:0,y:0,s:0,vx:0,vy:0,vs:0,r:0,z:.1})),wi=0;for(let o=0;o<lr;o++)si.setColorAt(o,w.set("#fff"));function oe(o,x,v,y,T,A=5,R=.2,N=4){for(let H=0;H<y;H++){let it=go[wi];it.t=it.l=.4+Math.random()*.45,it.x=o,it.y=x,it.s=v,it.vx=(Math.random()-.5)*A*2,it.vs=(Math.random()-.3)*A*2,it.vy=Math.random()*N+1,it.z=R*(.5+Math.random()),it.r=Math.random()*6,si.setColorAt(wi,w.set(T[H%T.length])),wi=(wi+1)%lr}si.instanceColor.needsUpdate=!0}let wt,nn,hr;function dl(){if(wt){wt.resume();return}try{wt=t.AC||(t.AC=new(window.AudioContext||window.webkitAudioContext)),wt.resume(),nn=wt.createGain(),nn.gain.value=t.sessiz?0:.5,nn.connect(wt.destination),hr=wt.createBuffer(1,wt.sampleRate*.5,wt.sampleRate);let o=hr.getChannelData(0);for(let x=0;x<o.length;x++)o[x]=Math.random()*2-1;Ei=wt.currentTime+.1}catch{}}function He(o,x,v,y="square",T=.2,A=0){if(!wt)return;let R=A||wt.currentTime,N=wt.createOscillator(),H=wt.createGain();N.type=y,N.frequency.setValueAtTime(o,R),N.frequency.exponentialRampToValueAtTime(x,R+v),H.gain.setValueAtTime(T,R),H.gain.exponentialRampToValueAtTime(.001,R+v),N.connect(H).connect(nn),N.start(R),N.stop(R+v)}function Hn(o,x,v=.4,y=0){if(!wt)return;let T=y||wt.currentTime,A=wt.createBufferSource(),R=wt.createBiquadFilter(),N=wt.createGain();A.buffer=hr,R.type="bandpass",R.frequency.value=x,N.gain.setValueAtTime(v,T),N.gain.exponentialRampToValueAtTime(.001,T+o),A.connect(R).connect(N).connect(nn),A.start(T),A.stop(T+o)}function vs(){if(!wt)return;let o=wt.currentTime,x=wt.createOscillator(),v=wt.createOscillator(),y=wt.createGain(),T=wt.createBiquadFilter(),A=wt.createGain();x.type="sawtooth",x.frequency.setValueAtTime(430,o),x.frequency.linearRampToValueAtTime(340,o+.55),v.frequency.value=17,y.gain.value=38,v.connect(y).connect(x.frequency),T.type="bandpass",T.frequency.value=1150,T.Q.value=1.6,A.gain.setValueAtTime(.001,o),A.gain.linearRampToValueAtTime(.4,o+.05),A.gain.exponentialRampToValueAtTime(.001,o+.6),x.connect(T).connect(A).connect(nn),x.start(o),v.start(o),x.stop(o+.62),v.stop(o+.62)}function Ms(o=.7){if(!wt)return;let x=wt.currentTime,v=wt.createOscillator(),y=wt.createOscillator(),T=wt.createGain(),A=wt.createBiquadFilter(),R=wt.createGain();v.type="sawtooth",v.frequency.setValueAtTime(165,x),v.frequency.linearRampToValueAtTime(235,x+o*.3),v.frequency.linearRampToValueAtTime(150,x+o),y.frequency.value=7,T.gain.value=12,y.connect(T).connect(v.frequency),A.type="bandpass",A.frequency.setValueAtTime(520,x),A.frequency.linearRampToValueAtTime(760,x+o*.4),A.Q.value=2,R.gain.setValueAtTime(.001,x),R.gain.linearRampToValueAtTime(.5,x+.07),R.gain.exponentialRampToValueAtTime(.001,x+o),v.connect(A).connect(R).connect(nn),v.start(x),y.start(x),v.stop(x+o),y.stop(x+o)}let Hf=()=>{if(wt)for(let o=0;o<3;o++){let x=wt.currentTime+o*.11;He(o===2?900:720,o===2?620:560,.09,"square",.12,x)}},Vf=()=>{if(!wt)return;let o=wt.currentTime,x=wt.createOscillator(),v=wt.createBiquadFilter(),y=wt.createGain();x.type="sawtooth",x.frequency.setValueAtTime(520,o),x.frequency.linearRampToValueAtTime(880,o+.18),x.frequency.linearRampToValueAtTime(560,o+.45),v.type="bandpass",v.frequency.value=1300,v.Q.value=2.5,y.gain.setValueAtTime(.001,o),y.gain.linearRampToValueAtTime(.45,o+.05),y.gain.exponentialRampToValueAtTime(.001,o+.5),x.connect(v).connect(y).connect(nn),x.start(o),x.stop(o+.52)},Ti=null;function Wf(){if(!wt||Ti)return;if(i===4){let A=wt.createOscillator(),R=wt.createOscillator(),N=wt.createOscillator(),H=wt.createGain(),it=wt.createBiquadFilter(),lt=wt.createGain();A.type="sawtooth",A.frequency.value=205,R.type="sawtooth",R.frequency.value=232,N.frequency.value=11,H.gain.value=18,N.connect(H),H.connect(A.frequency),H.connect(R.frequency),it.type="bandpass",it.frequency.value=1100,it.Q.value=.8,lt.gain.value=0,lt.gain.setTargetAtTime(.16,wt.currentTime,.2),A.connect(it),R.connect(it),it.connect(lt).connect(nn),A.start(),R.start(),N.start(),Ti={n:N,o:{stop:()=>{A.stop(),R.stop()}},g:lt};return}let o=wt.createBufferSource(),x=wt.createBiquadFilter(),v=wt.createOscillator(),y=wt.createGain();o.buffer=hr,o.loop=!0,x.type="bandpass",x.frequency.value=900,x.Q.value=.6,v.type="sawtooth",v.frequency.value=96;let T=wt.createGain();T.gain.value=.05,y.gain.value=0,y.gain.setTargetAtTime(.22,wt.currentTime,.2),o.connect(x).connect(y),v.connect(T).connect(y),y.connect(nn),o.start(),v.start(),Ti={n:o,o:v,g:y}}function kr(){if(!Ti)return;let o=Ti;Ti=null;try{o.g.gain.setTargetAtTime(0,wt.currentTime,.08),setTimeout(()=>{try{o.n.stop(),o.o.stop()}catch{}},400)}catch{}}let Oe={pep:()=>{Hn(.5,1500,.35),He(180,760,.5,"sawtooth",.12),He(90,380,.5,"triangle",.3)},jump:()=>He(260,620,.16,"triangle",.3),ram:()=>{Hn(.16,700,.35),He(190,90,.16,"sawtooth",.12)},crate:()=>{Hn(.2,420,.9),He(150,60,.14,"square",.2)},simit:()=>{let o=[0,2,4,7,9,12][xo%6];xo++,yo=1,He(620*2**(o/12),640*2**(o/12),.11,"triangle",.24)},bell:()=>{for(let o of[880,1320,2210])He(o,o*.99,1.1,"sine",.17)},drum:()=>{He(190,60,.35,"sine",.9),Hn(.08,1200,.3)},hit:()=>{He(320,70,.35,"sawtooth",.25)},goose:()=>{He(520,300,.12,"sawtooth",.2),wt&&He(480,260,.16,"sawtooth",.2,wt.currentTime+.13)},win:()=>{[0,4,7,12,7,12].forEach((o,x)=>wt&&He(440*2**(o/12),440*2**(o/12),.28,"triangle",.3,wt.currentTime+x*.13))}},Ei=0,_o=0,xo=0,yo=0,Xf=[0,-1,1,4,5,4,1,0,-1,5,-1,7,5,4,5,4,1,-1,7,-1,8,7,5,4,5,7,-1,4,5,4,1,0,1,0,-1,-1];function qf(){if(!(!wt||wt.state!=="running"||Rt!=="play"))for(Ei<wt.currentTime-.3&&(Ei=wt.currentTime+.05);Ei<wt.currentTime+.15;){let o=Se?.135:.165,x=_o%9;x===0||x===4?He(120,50,.2,"sine",.42,Ei):(x===2||x===6||x===7)&&Hn(.05,2600,.16,Ei);let v=Xf[_o%36];v>=0&&He(293.7*2**((v+(Se?2:0))/12),293.7*2**((v+(Se?2:0))/12)*1.003,o*1.5,"sawtooth",.045,Ei),Ei+=o,_o++}}let m={x:0,y:0,s:0,vx:0,vy:0,vs:0,gr:!0,coy:0,buf:0,ram:0,rcd:0,airRam:!0,face:0,shield:!1,boost:0,lok:0,kz:!1,dj:!1,fat:0,ball:0,fv:0,roll:0,aim:0,key:!1,inv:0,sq:0,run:0,dx:0,ds:1},pl=!1,Rt="menu",Se=!1,xe=0,ri=0,bs=0,Ai=0,ai=0,$i=0,Un=0,vn=null,Xe=0,Ri=0,ve=0,Kt=0,We=0,M1=0,Vt={x:0,y:0,jump:!1,jumpHeld:!1,ram:!1,tgt:0,brake:!1},hn=!0;try{hn=localStorage.keci_mod!=="klasik"}catch{}let Nn=(o,x)=>{let v=-99;for(let y of _t)x>=y[0]&&x<=y[1]&&Math.abs(o-(y[4]||0))<=y[2]+.2&&(v=Math.max(v,Jt(y,x)));return v},ml=(o,x)=>Nt.find(v=>Math.abs(o-v.x)<v.hw+.2&&Math.abs(x-v.s)<v.hl+.15),vo=(o,x)=>Math.max(Nn(o,x),Nn(o,x-.22),Nn(o,x+.22),ml(o,x)?0:-99);function Mo(){vn={c:ye.map(o=>o.on),g:Ne.map(o=>o.on),s:wn.map(o=>o.on),n:jn.map(o=>o.on),t:zn.map(o=>o.on),p:Xi.map(o=>o.on),d:ot.map(o=>o.on),k:K.on,tb:I.map(o=>o.on),lk:xs.map(o=>o.on),ck:Fr.map(o=>o.on),got:ai,broke:$i}}function gl(){ye.forEach((o,x)=>{o.on=vn.c[x],o.y=o.y0,o.vy=0,o.m.visible=o.on}),Ne.forEach((o,x)=>{o.on=vn.g[x],o.fly=0,o.m.visible=o.on,o.m.rotation.set(0,0,0),o.m.position.set(o.x,o.y,-o.s)}),wn.forEach((o,x)=>o.on=vn.s[x]),jn.forEach((o,x)=>{o.on=vn.n[x],o.m.visible=o.on}),zn.forEach((o,x)=>{o.on=vn.t[x],o.m.visible=o.on}),Xi.forEach((o,x)=>{o.on=vn.p[x],o.m.visible=o.on}),ot.forEach((o,x)=>{o.on=vn.d[x],o.m.visible=o.on}),I.forEach((o,x)=>{o.on=vn.tb[x],o.m.visible=o.on}),xs.forEach((o,x)=>{o.on=vn.lk[x],o.m.visible=o.on}),Fr.forEach((o,x)=>o.on=vn.ck[x]),ye.forEach(o=>o.pop=0),K.on=vn.k,K.m.visible=K.on,m.key=!K.on,ai=vn.got,$i=vn.broke,Zi()}function Gr(){xt.role="",m.kz=pl&&Un>St&&Un<Dt,m.kzB=!1,m.kzX=Un>St,zr=Un>=bt-3,m.boost=m.ball=m.fat=m.aim=m.lok=0,m.dj=!1,kr(),xt.flat=0,bo=0,po.length=0,Vt.tgt=0,Vt.brake=!1,Object.assign(m,{x:0,y:vo(0,Un)+.02,s:Un,vx:0,vy:0,vs:0,ram:0,rcd:0,inv:1.5,gr:!0,sq:0,dx:0,ds:1,face:0,buf:0}),Se=Un>bt,xe=Un-13,kn.visible=i===1&&Se,ri=Se?1:0,Xe=0,_e.visible=!0,Xr="",ou()}function Yf(){ye.forEach(o=>o.on=!0),Ne.forEach(o=>o.on=!0),wn.forEach(o=>o.on=!0),jn.forEach(o=>o.on=!0),zn.forEach(o=>o.on=!0),Xi.forEach(o=>o.on=!0),ot.forEach(o=>o.on=!0),K.on=!0,I.forEach(o=>o.on=!0),xs.forEach(o=>o.on=!0),Fr.forEach(o=>o.on=!1),ii.forEach(o=>o.on=!1),ai=$i=Ai=bs=0,Un=0,m.shield=!1,Mo(),gl(),Gr()}function Hr(o){Xe||Rt!=="play"||(kr(),Ai++,Xe=.85,ve=.5,m.shield=!1,Oe.hit(),vs(),o||oe(m.x,m.y+.8,m.s,22,["#fffaf0","#f1e6d3","#d63d3d"],5,.22,6),_e.visible=!1,Zi())}function Vr(){m.inv>0||Xe||m.ball>0||(m.shield?(m.shield=!1,m.inv=1.4,ve=.3,Oe.hit(),oe(m.x,m.y+1.2,m.s,12,["#1746a8","#fff","#58b8ee"],4,.15),m.vy=6,Zi()):Hr())}function Wr(o){o.on=!1,o.m.visible=!1,$i++,oe(o.x,o.y+.5,o.s,11,i===4?["#8d5a35","#c9925a","#5c3322"]:i===3?["#ffffff","#3f6fb5","#e9e2d0"]:o.kd?["#d97a45","#b85c2e","#fff3df","#1f8f8a"]:["#c98743","#8a5426","#e0a765"],4.5,.28,6),Oe.crate(),ve=Math.max(ve,.16),Ri=.035,Zi()}function _l(o,x){if(i===4){o.fly=.01,o.on=!1,o.vx=m.x<o.x?4:-4,o.up=x?3:11,oe(o.x,o.y+.7,o.s,12,["#ffffff","#fffaf0","#e0302c"],3,.14,4),Hf(),ve=Math.max(ve,.15),Ri=.04;return}if(i===3){o.fly=.01,o.on=!1,o.vx=m.x<o.x?4:-4,o.up=x?3:11,oe(o.x,o.y+.7,o.s,10,o.cart?["#c9952f","#b8321f","#ffffff"]:["#f0a23a","#fff1dc"],3,.14,4),o.cart?Oe.crate():Vf(),ve=Math.max(ve,.15),Ri=.04;return}o.fly=.01,o.on=!1,o.vx=m.x<o.x?4:-4,o.up=x?3:11,oe(o.x,o.y+.7,o.s,10,["#fff","#f3f3ee"],3,.14,4),Oe.goose(),ve=Math.max(ve,.15),Ri=.04}let $f=()=>Se?"run":i===4?m.s<60?"selam":m.s<170?"yok":"b1":i===3?m.s<60?"selam":"b1":i===1?m.s<20?"selam":m.s<150?"b1":"b2":m.s<60?"selam":"b1",Zf=o=>{for(let x=1;x<Lt.length;x++)if(o>Lt[x-1][1]-1&&o<Lt[x][0]+1&&Lt[x][0]>bt)return Math.sin((o-Lt[x-1][1]+1)/(Lt[x][0]-Lt[x-1][1]+2)*Math.PI)*1.7;return 0};function Jf(o){let x=$f();if(x!==xt.role){xt.role=x,xt.fly=xt.flat=0,xt.seen=!1;let y=(i===1?{selam:[2.1,5.5],b1:[0,124],b2:[0,245],run:[m.x,xe+5]}:i===3?{selam:[2.1,5.5],b1:[0,132],run:[m.x,m.s-4]}:i===4?{selam:[2.1,5.5],yok:[0,-60],b1:[0,214],run:[m.x,m.s-4]}:{selam:[-2.1,5.5],b1:[0,142],run:[m.x,m.s-4]})[x];xt.x=y[0],xt.s=y[1],xt.y=Math.max(0,Nn(xt.x,xt.s)),xt.rot=x==="run"?0:Math.PI}if(xt.fly>0){xt.fly+=o,xt.x+=xt.vx*o,xt.s+=9*o,xt.vy-=20*o,xt.y+=xt.vy*o;return}if(xt.flat>0){xt.flat-=o;return}if(x==="run"){po[Math.round(m.s*4)]=[m.x,m.y],xt.s=i===1?l(xt.s+Math.max(5,8.2+(m.s-5-xt.s)*1.4)*o,xe+3.5,m.s-2.4):l(xt.s+Math.max(5,8.2+(m.s-2.7-xt.s)*3)*o,xe+2.8,m.s-1.9);let y=po[Math.round(xt.s*4)];xt.x=h(xt.x,y?y[0]:m.x,1-Math.exp(-9*o)),xt.y=h(xt.y,y?y[1]:Math.max(0,Nn(0,xt.s)),1-Math.exp(-18*o)),xt.run+=o*17;return}let v=xt.s-m.s;if(x==="selam"){xt.rot=h(xt.rot,v>0?Math.PI:.15,1-Math.exp(-7*o)),v<0&&!xt.seen&&(xt.seen=!0,Rt==="play"&&Ms(.8));return}if(v>0&&v<13){xt.seen||(xt.seen=!0,Ms(.5));let y=l(m.x*.7-xt.x,-1,1)*1.7*o;xt.x+=y,xt.run+=Math.abs(y)*7}v<-.5&&(xt.rot=h(xt.rot,0,1-Math.exp(-7*o))),!Xe&&Math.abs(v)<(m.ball>0?1.5:.85)&&Math.abs(xt.x-m.x)<(m.ball>0?1.6:.95)&&m.y<xt.y+1.9&&(m.ball>0?(xt.flat=2.6,ve=.4,Ri=.06,Ms(.9),Oe.drum(),oe(xt.x,.4,xt.s,12,["#ee3f5c","#fff","#8fc7e8"],4,.16,4),sn("Amca yufka oldu!")):m.ram>0||m.boost>0?(xt.fly=.01,xt.vy=11,xt.vx=m.x<=xt.x?2.5:-2.5,ve=.35,Ri=.06,Ms(1.1),Oe.crate(),oe(xt.x,xt.y+1.3,xt.s,16,["#ee3f5c","#fff","#8fc7e8"],4,.18,6),sn("Amca uçtu!")):m.inv<=0&&(m.shield||sn("Amca yakaladı!"),Vr()))}function Kf(){if(!wt)return;let o=wt.currentTime,x=wt.createOscillator(),v=wt.createOscillator(),y=wt.createGain(),T=wt.createBiquadFilter(),A=wt.createGain();x.type="sawtooth",x.frequency.setValueAtTime(95,o),x.frequency.linearRampToValueAtTime(125,o+.2),x.frequency.linearRampToValueAtTime(62,o+.75),v.type="square",v.frequency.value=27,y.gain.value=22,v.connect(y).connect(x.frequency),T.type="bandpass",T.frequency.setValueAtTime(620,o),T.frequency.linearRampToValueAtTime(880,o+.25),T.frequency.linearRampToValueAtTime(480,o+.75),T.Q.value=1.3,A.gain.setValueAtTime(.001,o),A.gain.linearRampToValueAtTime(.8,o+.05),A.gain.setValueAtTime(.8,o+.5),A.gain.exponentialRampToValueAtTime(.001,o+.8),x.connect(T).connect(A).connect(nn),x.start(o),v.start(o),x.stop(o+.82),v.stop(o+.82)}let bo=0;function jf(){for(let o of I)if(o.on){if(Se&&o.s<xe+1.6){o.on=!1,o.m.visible=!1,oe(o.x,.8,o.s,16,["#fffaf0","#ee3f5c","#5f8f35","#d99a3c"],5,.24,7),Oe.crate();continue}Math.abs(o.s-m.s)<o.hd+.35&&Math.abs(o.x-m.x)<o.hw+.32&&m.y<o.h&&(m.ball>0||m.boost>0?(o.on=!1,o.m.visible=!1,oe(o.x,.8,o.s,20,["#fffaf0","#ee3f5c","#5f8f35","#d99a3c"],5,.26,7),Oe.crate(),ve=.25):Vr())}}function xl(o){Kt+=o;for(let k of Nt){let pt=k.x;k.x=Math.sin(Kt*1.15+k.ph)*1.5,k.d=k.x-pt}for(let k of ye)if(k.on&&k.y0>0&&Math.abs(k.s-m.s)<30){let pt=k.y0>0?-99:0;pt=Nn(k.x,k.s);for(let Ot of ye)Ot!==k&&Ot.on&&Ot.s===k.s&&Ot.x===k.x&&Ot.y<k.y&&(pt=Math.max(pt,Ot.y+1.1));k.y>pt+.001?(k.vy-=28*o,k.y=Math.max(pt,k.y+k.vy*o)):k.vy=0}for(let k of Ne)if(k.on){let pt=k.x;k.x=k.x0+Math.sin(Kt*1.3+k.ph)*k.a,k.dir=k.x-pt}else k.fly>0&&k.fly<1.4&&(k.fly+=o,k.m.position.x+=k.vx*o,k.m.position.z-=12*o,k.m.position.y+=k.up*o,k.up-=20*o,k.m.rotation.x-=14*o,k.fly>=1.4&&(k.m.visible=!1));if(Rt==="menu"&&(xt.x=-1.5,xt.s=-.9,xt.y=0,xt.rot=Math.PI*0),Rt!=="play")return;if(Xe){Xe-=o,Xe<=0&&(gl(),Gr());return}if(bs+=o,Jf(o),Xe)return;m.boost=Math.max(0,m.boost-o),m.lok=Math.max(0,m.lok-o);let x=m.boost>0,v=m.ball>0;m.ball=Math.max(0,m.ball-o),v&&!m.ball&&(m.fat=0,m.inv=Math.max(m.inv,.5),Kf(),ve=.3,oe(m.x,m.y+1.3,m.s+1.2,14,["#b8e06a","#e6f5b8","#8fbf4d"],2.4,.3,2),sn("Geeeğk!"));let y=m.ball>0,T=x||y;if(jf(),Xe)return;m.inv-=o,m.rcd-=o,m.buf-=o,m.coy-=o,Vt.jump&&(m.buf=.15,Vt.jump=!1);let A=Vt.x,R=Vt.y;Se&&(A=-A,R=1);let N=hn?0:Math.min(1,Math.hypot(A,R)),H=x?12.4:y?9:Se?8.2:m.fat?7:7.6,it=A*H,lt=R*H;if(Se&&(it=A*7,lt=H),m.kz&&(it=A*8,lt=12),hn){Vt.tgt=l(Vt.tgt+A*7*o,-2.9,2.9);let k=Vt.tgt-m.x;it=l(k*11,x?-12:-8.5,x?12:8.5);let pt=i===3&&m.gr&&Me(m.s);if(m.kz&&(Vt.brake=!1),lt=m.kz?12:Vt.brake&&!Se&&!T?0:Se||T?H:m.fat?6.9:pt?7.8:7.3,R=lt?1:0,m.dx=0,m.ds=1,Math.abs(k)>.25){let Ot=Math.hypot(it,7.3);m.dx=it/Ot*.8,m.ds=Math.sqrt(1-m.dx*m.dx)}lt&&!T&&!m.kz&&m.rcd<=0&&m.ram<=0&&(ye.some(Ot=>Ot.on&&Ot.s>m.s&&Ot.s-m.s<2.1&&Math.abs(Ot.x-m.x)<1&&m.y<Ot.y+1&&m.y+1.3>Ot.y)||Ne.some(Ot=>Ot.on&&!Ot.cart&&Ot.s>m.s&&Ot.s-m.s<2.3&&Math.abs(Ot.x-m.x)<1.5&&Math.abs(Ot.y-m.y)<1))&&(Vt.ram=!0)}if(!hn&&(N>.12||Se)){let k=Math.hypot(it,lt)||1;m.dx=it/k,m.ds=lt/k}if(m.aim&&(m.gr?m.aim=0:lt=m.aim),Vt.ram&&(Vt.ram=!1,!y&&!m.aim&&!m.kz&&m.rcd<=0&&(m.gr||m.airRam)&&(m.ram=.3,m.rcd=hn?.36:.5,m.gr||(m.airRam=!1,m.vy=Math.max(m.vy,1.5)),Oe.ram(),oe(m.x,m.y+.2,m.s,6,["#f3e2c0","#fff"],2,.16,2))),m.ram>0)m.ram-=o,m.vx=m.dx*(Se?11.5:13.5),m.vs=m.ds*(Se?11.5:13.5);else{let k=1-Math.exp(-(m.gr?i===3&&Me(m.s)?3:16:9)*o);m.vx=h(m.vx,it,k),m.vs=h(m.vs,lt,k)}if(m.buf>0&&m.coy>0){let k=m.lok>0;m.vy=k?14.6:10.6,m.gr=!1,m.coy=0,m.buf=0,m.sq=k?.4:.22,m.cut=!k,k?(He(420,1260,.3,"triangle",.3),oe(m.x,m.y+.2,m.s,10,["#ff8fb6","#ffffff"],2.4,.15,1.5)):Oe.jump(),oe(m.x,m.y+.1,m.s,5,["#f3e2c0"],2,.13,1.5)}m.cut&&!hn&&!Vt.jumpHeld&&m.vy>5&&(m.vy=5,m.cut=!1),m.vy-=(m.vy<0?34:27)*o,m.vy=Math.max(m.vy,-24);let ht=m.gr&&ml(m.x,m.s);ht&&(m.x+=ht.d,Vt.tgt+=ht.d);let ut=l(m.x+m.vx*o,-2.9,2.9);Nn(ut,m.s)<=m.y+.3&&(m.x=ut);let G=Math.max(-6,m.s+m.vs*o);Nn(m.x,G+.2*Math.sign(m.vs))<=m.y+.3?m.s=G:!m.gr&&m.vy<0&&Nn(m.x,G+.2)<=m.y+.85&&m.vs>0&&(m.s=G+.1,m.y=Nn(m.x,G+.2)+.01,m.vy=0);let Q=m.y;m.y+=m.vy*o;for(let k of ye){if(!k.on||Math.abs(k.s-m.s)>2.2)continue;let pt=.95-Math.abs(k.x-m.x),Ot=.95-Math.abs(k.s-m.s),pn=k.y+1.08;if((m.ram>0||T||m.kz)&&m.y<pn&&m.y+1.3>k.y){let ws=k.x-m.x,aa=k.s-m.s;if(Math.abs(ws)<(y?1.5:1.05)&&Math.abs(aa)<(y?1.8:1.35)&&ws*m.dx+aa*m.ds>-.5){Wr(k);continue}}pt>0&&Ot>0&&m.y<pn&&m.y+1.3>k.y&&(m.vy<=0&&Q>=pn-.4?(Wr(k),m.y=pn,m.vy=Vt.jumpHeld?11:7.5,m.cut=!1,m.sq=.2,m.airRam=!0,m.gr=!1):m.vy>0&&m.y+1.3-k.y<.35?(m.vy=-1,Wr(k)):pt<Ot?m.x+=k.x>m.x?-pt:pt:m.s+=k.s>m.s?-Ot:Ot)}let mt=vo(m.x,m.s),Ut=m.gr;if(m.gr=!1,(m.vy<=0&&m.y<=mt+.02&&Q>=mt-.45||i===4&&Ut&&m.vy<=0&&m.y>mt&&m.y-mt<.7)&&(m.y=mt,!Ut&&m.vy<-6&&(m.sq=-.22,oe(m.x,m.y+.1,m.s,5,["#f3e2c0"],2,.12,1.5)),m.vy=0,m.gr=!0,m.coy=.12,m.airRam=!0,m.dj=!1),m.y<-4.2){Qf(),Hr(!0);return}if(i===4){!m.kz&&!m.kzB&&!m.kzX&&m.s>=St&&(Math.abs(m.x)>1.1||!m.gr)&&(m.kzX=!0),!m.kz&&!m.kzB&&!m.kzX&&m.s>=St&&m.s<St+1.5&&Math.abs(m.x)<=1.1&&m.gr&&(m.kz=!0,sn("Kızağa bin!"),He(300,600,.2,"triangle",.3),m.sq=.3),m.kz&&m.s>=Dt&&(m.kz=!1,ve=.4,Oe.crate(),oe(m.x,m.y+.4,m.s+1,22,["#7a4a25","#c9925a","#e8c25a"],5,.25,7),sn("Kızak bitti!"));for(let k of Ht)m.kz&&m.gr&&m.s>k-1.4&&m.s<k+.1&&!Xe&&(m.vy=12.5,m.gr=!1,m.coy=0,m.sq=.4,m.cut=!1,He(200,700,.3,"triangle",.3),oe(m.x,m.y+.2,m.s,10,["#86c24f","#e9f3dc"],3,.15,2));!zr&&m.s>bt-3&&(zr=!0,cr.visible=!1,oe(0,.6,bt-3,26,["#f0a820","#b5683a","#ffc531"],5,.25,7),Hn(.3,500,.6))}for(let k of Mi)k.t=Math.max(0,k.t-o*3),Math.hypot(k.x-m.x,k.s-m.s)<1.2&&m.y<k.y+.95&&m.y>k.y-.2&&m.vy<=0&&(m.y=k.y+.9,m.vy=16.2,m.cut=!1,m.gr=!1,m.coy=0,m.airRam=!0,m.sq=.35,k.t=1,Oe.drum());for(let k of Ne){let pt=(k.cart?1.2:.95)+(y?.5:0),Ot=(k.cart,1.45);k.on&&Math.abs(k.s-m.s)<1.2&&Math.abs(k.x-m.x)<pt&&m.y<k.y+Ot&&m.y>k.y-1&&(T||(m.ram>0||m.kz)&&!k.cart?(_l(k),k.cart&&(oe(k.x,1.2,k.s,18,["#f08a24","#f59a30","#2f7fb5"],5,.26,7),Oe.crate())):m.vy<-1&&m.y>k.y+(k.cart?.9:.45)?(k.cart||_l(k,!0),m.vy=Vt.jumpHeld?11:8,m.cut=!1,m.airRam=!0,m.sq=.2):Math.abs(k.s-m.s)<.85&&Vr())}for(let k of J)if(k.t=Math.max(0,k.t-o*3),m.vy<=0&&m.y<=U+.05&&Q>=U-.55&&Math.abs(m.x-k.x)<1.85&&Math.abs(m.s-k.s)<k.hl+.25){let pt=J.indexOf(k),Ot=J[pt+1],pn=Ot?Ot.s:122.6,ws=Ot?U:0,aa=E/27+Math.sqrt(2*(E*E/54+U-ws)/34);m.y=U+.02,m.vy=E,m.gr=!1,m.coy=0,m.cut=!1,m.airRam=!0,m.sq=.32,k.t=1,m.aim=(pn-m.s)/aa,m.vs=m.aim,Oe.drum()}for(let k of xs)if(k.on&&Math.hypot(k.x-m.x,k.s-m.s)<1.35&&m.y<2.2){k.on=!1,k.m.visible=!1,m.lok=3.4;for(let pt of[880,1175,1568])He(pt,pt,.25,"triangle",.18);oe(k.x,1.2,k.s,12,["#ff8fb6","#ffffff"],3,.14,3),sn("Lokum! Süper zıplama")}for(let k of Fr)if(!k.on&&m.s>k.s&&m.s<k.s+3){k.on=!0,ve=.35,Hn(.5,500,.6),sn("Örtü çekildi!");for(let pt of ye)pt.on&&pt.s>k.s&&pt.s<k.s+24&&(pt.pop=.12+(pt.s-k.s)/26)}for(let k of ye)k.on&&k.pop>0&&(k.pop-=o,k.pop<=0&&(k.pop=0,Wr(k),oe(k.x,k.y+1,k.s,8,["#ffffff","#3f6fb5"],2,.2,10)));for(let k of ot)k.on&&m.ball<=0&&Math.hypot(k.x-m.x,k.s-m.s)<1.35&&m.y<2&&(k.on=!1,k.m.visible=!1,m.fat++,m.sq=.3,He(240+m.fat*90,160+m.fat*90,.16,"sine",.5),Hn(.08,900,.3),oe(k.x,1,k.s,6,["#5f8f35","#f4ead0"],2,.14,3),m.fat>=3?(m.ball=4.2,m.ram=0,ve=.35,Oe.drum(),vs(),sn("Top gibi oldu!")):sn(m.fat===1?"Ye yavrum, ye!":"Bir tane daha!"));K.on&&Math.hypot(K.x-m.x,K.s-m.s)<1.6&&Math.abs(K.y-m.y-.7)<1.8&&(K.on=!1,K.m.visible=!1,m.key=!0,Oe.bell(),oe(K.x,K.y,K.s,14,["#ffc531","#fff3b8"],3,.15,4),sn(i===1?"Amcanın pantolonunu yuttu!":i===4?"Amcanın kasketini yuttu!":i===3?"Amcanın gözlüğünü yuttu!":"Amcanın anahtarını yuttu!"));for(let k of zn)k.on&&Math.abs(k.s-m.s)<.75&&Math.abs(k.x-m.x)<1.05&&m.y<k.y+.6&&m.y>k.y-1&&(T?(k.on=!1,k.m.visible=!1,oe(k.x,k.y+.4,k.s,14,["#4c7a3a","#e06a8f","#f3e6c2"],5,.24,6),Oe.crate(),ve=.2):m.kz?(m.kz=!1,m.kzB=!0,k.on=!1,k.m.visible=!1,m.inv=1,m.vs=4,m.vy=5,m.gr=!1,ve=.45,Oe.crate(),oe(m.x,m.y+.4,m.s,22,["#7a4a25","#c9925a","#8f8a86"],5,.25,7),sn("Kızak kırıldı!")):Vr());if(!Xe){for(let k of wn)k.p!=null&&(k.x=Nt[k.p].x),k.on&&(!k.kz||m.kz)&&Math.abs(k.s-m.s)<1.25&&Math.abs(k.x-m.x)<1.35&&Math.abs(k.y-m.y-.7)<1.6&&(k.on=!1,k.f=.16,ai++,Oe.simit(),oe(k.x,k.y,k.s,3,["#ffd36b"],1.5,.09,2),Zi());yo-=o,yo<0&&(xo=0);for(let k of Xi)k.on&&Math.hypot(k.x-m.x,k.s-m.s)<1.25&&Math.abs(m.y-k.y)<2&&(k.on=!1,k.m.visible=!1,m.boost=1.9,Oe.pep(),vs(),ve=.3,oe(k.x,1.2+k.y,k.s,16,["#ff5a1f","#ffc531","#e8271c"],4,.2,5),sn("Acı biber!"));for(let k of jn)k.on&&Math.hypot(k.x-m.x,k.s-m.s)<1.1&&Math.abs(m.y-k.y)<2&&(k.on=!1,k.m.visible=!1,m.shield=!0,Oe.bell(),sn("Nazar boncuğu bir kez korur"),Zi());for(let k of ii)k.t=Math.max(0,k.t-o),!k.on&&m.s>k.s&&(k.on=!0,k.t=2.2,Un=k.s,pl=m.kz,Mo(),Oe.bell(),oe(k.x,k.y+2.4,k.s,12,["#f0b429","#fff3d6"],3,.13,3),sn("Çan çaldı!"));if(!Se&&m.s>bt&&(Se=!0,xe=m.s-n.ara,kn.visible=i===1,ve=.6,vs(),sn(i===4?"Arılar!":"Kaç!",1),Ms(.8),xt.role="",i>=3&&Wf()),Se){let k=m.s-xe;if(xe+=l(7.5+(k-n.hedef)*.4,6.6,n.hiz)*o,i===2){let pt=Math.floor(xe/2.3);pt!==bo&&(bo=pt,ve=Math.max(ve,.13),He(85,42,.16,"sine",.55),oe(0,.15,xe,4,["#e9cf9f","#fff3df"],2.5,.22,2.5))}if(ve=Math.max(ve,.05),i===1&&(ve=Math.max(ve,.05)),m.s-xe<Ln+n.pay&&(sn(i===1?"Peynir ezdi!":i===4?"Arılar yakaladı!":i===3?"Süpürge çekti!":"Teyze yakaladı!"),Hr()),i===3&&!Xe){let pt=m.s-xe;pt<7.5&&(m.s-=(7.5-pt)*.3*o)}for(let pt of ye)pt.on&&pt.s<xe+Ln*.6&&pt.s>bt&&(pt.on=!1,pt.m.visible=!1,oe(pt.x,pt.y+.5,pt.s,5,["#c98743","#8a5426"],4,.25,5));for(let pt of zn)pt.on&&pt.s<xe+1.6&&pt.s>bt&&(pt.on=!1,pt.m.visible=!1,oe(pt.x,.5,pt.s,8,["#4c7a3a","#e06a8f"],4,.2,5));m.s>dt+1.5&&!Xe&&eu()}}}function Qf(){oe(m.x,-4,m.s,20,["#bff0ff","#fff","#58b8ee"],3,.2,9),Hn(.4,900,.5)}let So=!1,wo=!1;function tu(){if(!wt)return;let o=wt.currentTime;for(let[x,v,y]of[[700,.9,0],[480,1.1,.12]]){let T=wt.createBufferSource(),A=wt.createBiquadFilter(),R=wt.createGain();T.buffer=hr,T.loop=!0,A.type="bandpass",A.Q.value=1.4,A.frequency.setValueAtTime(x*1.5,o+y),A.frequency.exponentialRampToValueAtTime(x*.6,o+y+v),R.gain.setValueAtTime(.001,o+y),R.gain.linearRampToValueAtTime(.3,o+y+.15),R.gain.exponentialRampToValueAtTime(.001,o+y+v),T.connect(A).connect(R).connect(nn),T.start(o+y),T.stop(o+y+v)}}function eu(){kr(),m.kz=!1,So=wo=!1,m.ball=m.fat=m.aim=m.lok=0,m.boost=0,Rt="win",Tl(),a("br").hidden=a("bj").hidden=!0,a("toast").className="",We=0,ve=i===1?.9:.3,kn.visible=!1,i===3?oe(0,1,dt+1,18,["#fff3df","#ffffff"],5,.3,4):i===1?oe(0,2.5,dt-2,60,["#f6c431","#ffdf72","#d99a17"],7,.6,9):i===2&&oe(0,1,dt+1,24,["#fff3df","#e9cf9f"],5,.3,4),Oe.crate(),setTimeout(()=>Rt==="win"&&Oe.win(),n.muzik);let o=[1,ai===wn.length,Ai===0];document.querySelectorAll("#st svg").forEach((v,y)=>v.classList.toggle("on",!!o[y])),a("rA").textContent=m.key?"Bulundu":"Saklı kaldı",a("next").hidden=!(e.acik&&e.acik(i+1));let x=e.kaydet(i,{yildiz:o,esya:m.key,sure:bs});a("rT").textContent=yl(bs),a("rS").textContent=ai+"/"+wn.length,a("rK").textContent=$i,a("rH").textContent=ai===wn.length?"Bütün simitler senin!":n.bitis,a("rD").textContent=Ai,a("rB").textContent=!x||bs<x?"Yeni en iyi süren":"En iyi süren "+yl(x),setTimeout(()=>{Rt==="win"&&(a("end").hidden=!1)},n.kart)}let yl=o=>Math.floor(o/60)+":"+String(Math.floor(o%60)).padStart(2,"0");function Zi(){a("nS").textContent=ai+"/"+wn.length,a("nK").textContent=$i,a("nD").textContent=Ai,a("naz").hidden=!m.shield}let To;function sn(o,x){let v=a("toast");v.textContent=o,v.className=x?"big on":"on",clearTimeout(To),To=setTimeout(()=>v.className=x?"big":"",x?1100:1900)}let Ji=matchMedia("(pointer:coarse)").matches,Xr="",nu=[[-5,6,Ji?"Keçi kendi koşar, parmağını kaydırıp yönlendir":"Keçi kendi koşar, sol ve sağ okla yönlendir"],[9,16,"Kasalara ve kazlara kendisi toslar"],[20,30,Ji?"Zıplamak için ekrana dokun":"Boşluk tuşuyla zıpla"],[33,36,"Acı biberi ye, her şeyi ez geç"],[92,97,"Dikenlere toslanmaz, yanından geç"],[103,108,"Davula bas, yükseğe fırla"],[152,164,Ji?"Durmak için parmağını aşağı çekip tut":"Durmak için aşağı oku basılı tut"],[235,245,"Amcaya yakalanma, yanından geç"],[254,262,"Dikenlerden kaç, boşluklarda zıpla"]],iu=Ji?[[-5,8,"Sol tarafta parmağını sürükleyip koş"],[10,16,"Tosla düğmesiyle kasaları kır"],[22,30,"Zıpla düğmesiyle boşluğu aş"],[36,42,"Kazlara tosla ya da üstlerine zıpla"],[33,36,"Acı biberi ye, her şeyi ez geç"],[92,97,"Dikenlere toslanmaz, yanından geç"],[103,108,"Davula bas, yükseğe fırla"],[254,262,"Keçi kendi koşar, sen sağa sola kaçır"]]:[[-5,8,"Ok tuşlarıyla ya da WASD ile koş"],[10,16,"X ya da Shift ile kasalara tosla"],[22,30,"Boşluk tuşuyla zıpla"],[36,42,"Kazlara tosla ya da üstlerine zıpla"],[33,36,"Acı biberi ye, her şeyi ez geç"],[92,97,"Dikenlere toslanmaz, yanından geç"],[103,108,"Davula bas, yükseğe fırla"],[254,262,"Keçi kendi koşar, sen sağa sola kaçır"]],vl=[[-5,5,Ji?"Kaydırıp yönlendir, dokunup zıpla":"Oklarla yönlendir, boşlukla zıpla"],[9,21,"Teyzenin dolmalarından üç tane ye"],[54,60,"Zıpla!"],[65,73,"El arabasına toslanmaz, boş taraftan geç"],[88,97,"Tenteler zıplatır, sen sağa sola ayarla"],[124,133,"Üç dolma daha, amcaya sürpriz var"],[263,274,"Yüksek masanın yanından geç"],[281,288,"Alçak sofranın üstünden zıpla"]],Ml=[[-5,5,Ji?"Kaydırıp yönlendir, dokunup zıpla":"Oklarla yönlendir, boşlukla zıpla"],[28,32,"Lokum ye, süper zıpla"],[33,38,"Baklava kulesine zıpla"],[63,70,"Muşamba kaygan, erken dön"],[112,114,"Mindere bas, zıpla"],[150,153,"Bakır tepsilere zıpla"],[228,231,"Çay arabasına toslanmaz, üstünden atla"],[268,274,"Süpürgeden kaç, tencerelerin yanından geç"],[278.5,284.3,"Tabak sırasının üstünden zıpla"],[304.5,310.5,hn?"Tabak yığınlarına kendisi toslar":"Tabak yığınlarına tosla"]],bl=[[-5,5,Ji?"Kaydırıp yönlendir, dokunup zıpla":"Oklarla yönlendir, boşlukla zıpla"],[61,66,"Kızağın üstünden geç, bin!"],[67,73,"Kızakla hızlı, yürüyerek güvenli"],[86,90,"Kızakla rampadan uç, yürürken kütüğe zıpla"],[155,159,"Saman yığınına bas, zıpla"],[176,179,"Kütük sallara zıpla"],[218,223,"İneğe toslanmaz, üstünden zıpla"],[264,270,"Bal küpüne dokunma... çok geç!"],[277,283,"Arılardan kaç, saman rulolarının yanından geç"],[287,292.3,"Kütüğün üstünden zıpla"]],su=i===1?nu:i===3?Ml:i===4?bl:vl,ru=i===1?iu:i===3?Ml:i===4?bl:vl;function au(){let o=Rt==="play"&&!Xe&&(hn?su:ru).find(v=>m.s>=v[0]&&m.s<=v[1]),x=o?o[2]:"";x!==Xr&&(Xr=x,x&&(a("hint").textContent=x),a("hint").className=x?"on":"")}function qr(){dl(),a("br").hidden=a("bj").hidden=hn,a("end").hidden=a("pause").hidden=!0,a("ui").hidden=!1,Yf(),Rt="play",vs()}a("again").onclick=qr,a("next").hidden=!0,a("next").onclick=()=>e.gec(i+1),a("evh").onclick=a("pzh").onclick=()=>e.harita(),a("rE").textContent=n.esya,a("mu").classList.toggle("off",!!t.sessiz),a("pz").onclick=()=>Yr(),a("res").onclick=()=>{dl(),a("pause").hidden=!0,Rt="play"},a("rst").onclick=qr;function Yr(){Rt==="play"&&(Rt="pause",a("pause").hidden=!1,Tl())}document.addEventListener("visibilitychange",()=>{document.hidden&&Yr()},r),a("mu").onclick=()=>{t.sessiz=!t.sessiz,nn&&(nn.gain.value=t.sessiz?0:.5),a("mu").classList.toggle("off",t.sessiz),a("mu").setAttribute("aria-label",t.sessiz?"Sesi aç":"Sesi kapat")};let Ki=null,fr=0,ur=0,$r=a("pad"),ji=a("ring"),Eo=a("nub");function Ao(o){hn=o;try{localStorage.keci_mod=o?"rahat":"klasik"}catch{}for(let x of document.querySelectorAll("[data-m]"))x.setAttribute("aria-pressed",String(x.dataset.m==="r"===o));Vt.tgt=m.x,Vt.brake=!1,a("br").hidden=a("bj").hidden=o,Xr=""}for(let o of document.querySelectorAll("#oyun [data-m]"))o.onclick=()=>Ao(o.dataset.m==="r");let Sl=0,Ro=0,b1=0,wl=0,Zr=0,Jr=0,Kr=0,jr=!1;function Tl(){Vt.brake=!1,Vt.x=Vt.y=0,Vt.jumpHeld=!1,Ki=null,ji.className="",Eo.style.transform="";for(let o in dr)dr[o]=0}$r.addEventListener("pointerdown",o=>{if(o.preventDefault(),Ki!==null){hn&&(Vt.jump=!0);return}Ki=o.pointerId;try{$r.setPointerCapture(Ki)}catch{}if(hn){Sl=Kr=o.timeStamp,Ro=wl=o.clientX,Zr=Jr=o.clientY,jr=!1;return}fr=o.clientX,ur=o.clientY,ji.style.left=fr+"px",ji.style.top=ur+"px",ji.className="on"}),$r.addEventListener("pointermove",o=>{if(o.pointerId!==Ki)return;if(hn){let N=o.timeStamp;Vt.tgt=l(Vt.tgt+(Se?-1:1)*(o.clientX-Ro)*5.8/Math.min(innerWidth*.48,230),-2.9,2.9),Ro=o.clientX,!jr&&Jr-o.clientY>30&&(Vt.jump=!0,jr=!0,Zr=Jr=o.clientY,Kr=N),N-Kr>170&&(Kr=N,Jr=o.clientY,jr=!1),Vt.brake=o.clientY-Zr>42;return}let x=o.clientX-fr,v=o.clientY-ur,y=Math.hypot(x,v),T=46;y>T&&(y>T*1.5&&(fr+=x*(1-T*1.5/y),ur+=v*(1-T*1.5/y),ji.style.left=fr+"px",ji.style.top=ur+"px"),x*=T/y,v*=T/y),Eo.style.transform=`translate(${x}px,${v}px)`;let A=y<7?0:1;Vt.x=A*x/T,Vt.y=-A*v/T;let R=Math.hypot(Vt.x,Vt.y);R>.45&&(Vt.x/=R,Vt.y/=R)});for(let o of["pointerup","pointercancel"])$r.addEventListener(o,x=>{x.pointerId===Ki&&(Ki=null,hn&&o==="pointerup"&&x.timeStamp-Sl<350&&Math.hypot(x.clientX-wl,x.clientY-Zr)<14&&(Vt.jump=!0),Vt.brake=!1,Vt.x=Vt.y=0,ji.className="",Eo.style.transform="")});let El=(o,x,v)=>{let y=a(o);y.addEventListener("pointerdown",T=>{T.preventDefault(),y.classList.add("dn"),x()});for(let T of["pointerup","pointercancel","pointerleave"])y.addEventListener(T,()=>{y.classList.remove("dn"),v&&v()})};El("bj",()=>{Vt.jump=Vt.jumpHeld=!0},()=>Vt.jumpHeld=!1),El("br",()=>Vt.ram=!0);for(let o of["touchstart","touchmove","touchend"])a("ui").addEventListener(o,x=>{x.target.closest(".top")||x.preventDefault()},{passive:!1});let dr={},Al=()=>{let o=(...T)=>T.some(A=>dr[A])?1:0,x=o("ArrowRight","KeyD")-o("ArrowLeft","KeyA"),v=o("ArrowUp","KeyW")-o("ArrowDown","KeyS"),y=Math.hypot(x,v)||1;Vt.x=x/y,Vt.y=v/y,hn&&(Vt.x=x,Vt.brake=v<0)};addEventListener("keydown",o=>{Rt==="play"&&(/^(Arrow|Space)/.test(o.code)&&o.preventDefault(),!o.repeat&&(dr[o.code]=1,o.code==="Space"?Vt.jump=Vt.jumpHeld=!0:o.code==="KeyX"||o.code.startsWith("Shift")?Vt.ram=!0:o.code==="Escape"?Yr():Al()))},r),addEventListener("keyup",o=>{dr[o.code]=0,o.code==="Space"?Vt.jumpHeld=!1:Rt==="play"&&!o.code.startsWith("Shift")&&o.code!=="KeyX"&&Al()},r),addEventListener("blur",()=>Yr(),r);let ti=new Z,pr=new Z,Ss=new Z,Qr=new Z,ei=0;function Rl(){let o=g.aspect<1,x=ri*ri*(3-2*ri),v=[m.x*.75,ei+(o?5.4:4.5),-m.s+(o?7.6:7.4)],y=[m.x*.75,ei+.6,-m.s-4.5],T=[m.x*.6,ei+(o?6.8:5.2),-m.s-(o?11.5:10.5)],A=[m.x*.6,ei+.3,-m.s-(o?.6:-.2)];Ss.set(h(v[0],T[0],x)+Math.sin(x*Math.PI)*3,h(v[1],T[1],x)+Math.sin(x*Math.PI)*3,h(v[2],T[2],x)),Qr.set(h(y[0],A[0],x),h(y[1],A[1],x),h(y[2],A[2],x))}function ou(){ei=m.y,Rl(),ti.copy(Ss),pr.copy(Qr)}let qe=new on,Co=0;function cu(o){if(Co-=o,Co>0)return;Co=.12;let x=v=>v>m.s-26&&v<m.s+64;for(let v of[ye,zn,Xi,jn,ot,I])for(let y of v)y.m.visible=y.on&&x(y.s);for(let v of Ne)v.m.visible=(v.on||v.fly>0&&v.fly<1.4)&&x(v.s);for(let v of[Mi,Nt,J])for(let y of v)y.m.visible=x(y.s);K.m.visible=K.on&&x(K.s)}let S1=new Jn,lu=new Z(0,1,0),ta=new Z,ea=new Z,na=new Z,Po=new Z,mr=new Z;function hu(o){if(i!==3)return;for(let v of xs)v.on&&(v.m.rotation.y=Kt*2,v.m.position.y=1+Math.sin(Kt*3+v.s)*.14);if(Rt==="play"&&o)for(let v of zn)v.on&&v.m.visible&&Math.abs(v.s-m.s)<30&&Math.random()<.06&&oe(v.x+.1,v.y+1.25,v.s,1,["#ffffff"],.3,.22,1.4);let x=Se&&(Rt==="play"||Rt==="pause");ar.visible=Yi.visible=x;for(let v of ys)v.visible=x;if(Rt==="play"||Rt==="pause")if(!Se&&m.s<75)Re.visible=!0,cn.visible=!0,Gn.visible=!1,Re.scale.setScalar(3.2),Re.position.set(6.3,-4.6+Math.abs(Math.sin(Kt*2))*.06,-16),Re.rotation.set(0,-Math.atan2(m.x-6.3,m.s-16)*.5-.6,0);else if(x){Re.visible=!0,cn.visible=Gn.visible=!1,Re.scale.setScalar(3.2),Re.position.set(-6.4,-4.6+Math.abs(Math.sin(xe*.9))*.15,-(xe-2.6)),Re.rotation.set(0,-.55,Math.sin(xe*.9)*.04);let v=h(Yi.position.x,m.x*.35,1-Math.exp(-3*o));Yi.position.set(v,0,-xe),Yi.rotation.z=Math.sin(Kt*30)*.015,ar.position.set(-8.2,-3.6,-(xe-7.5)),ta.set(-8.2,-3.2,-(xe-8.9)),ea.set(-4.3,2.4,-(xe-1.4)),na.set(v,.95,-(xe-.35));for(let y=0;y<ys.length;y++){let T=(R,N)=>{let H=1-R;return N.set(H*H*ta.x+2*H*R*ea.x+R*R*na.x,H*H*ta.y+2*H*R*ea.y+R*R*na.y,H*H*ta.z+2*H*R*ea.z+R*R*na.z)};T(y/ys.length,Po),T((y+1)/ys.length,mr);let A=ys[y];A.position.copy(Po).add(mr).multiplyScalar(.5),mr.sub(Po),A.scale.set(.19,mr.length()+.04,.19),A.quaternion.setFromUnitVectors(lu,mr.normalize())}if(Rt==="play"&&o&&Math.random()<.7){let y=go[wi];y.t=y.l=.5,y.x=(Math.random()-.5)*5.6,y.y=.15+Math.random()*.5,y.s=xe+1.5+Math.random()*5,y.vx=(v-y.x)*1.6,y.vy=1.5,y.vs=-9,y.z=.07+Math.random()*.06,y.r=0,si.setColorAt(wi,w.set(["#ffffff","#f2e6cf","#d9a860"][Math.random()*3|0])),wi=(wi+1)%lr,si.instanceColor.needsUpdate=!0}Ti&&Ti.g.gain.setTargetAtTime(Rt==="play"?.22:0,wt.currentTime,.05)}else Re.visible=!1;if(Rt==="win"){let v=We;if(v>2.15&&v<3.4&&(fe.rotation.x=h(fe.rotation.x,.42,1-Math.exp(-8*o))),v>2.55){let y=Math.min(1,(v-2.55)*2.2);if(qi.position.set(y*.4,.6+Math.sin(y*Math.PI)*1.1,y*.2),qi.rotation.set(y*2.4,0,-y*1.2),!Si.userData.p){Si.userData.p=1,Hn(.12,1800,.4),He(300,900,.25,"triangle",.25);for(let T=0;T<rr.length;T++){let A=rr[T];A.x=Si.position.x,A.y=.7,A.s=-Si.position.z,A.vx=(T-1.5)*1.1,A.vy=7.5+T%2*1.6,A.vs=.3+Math.random()*.9,A.m.visible=!0}}}for(let y of rr)y.m.visible&&(y.vy-=16*o,y.x+=y.vx*o,y.y+=y.vy*o,y.s+=y.vs*o,y.y<.16?(y.y=.16,y.vy=0,y.vx*=.8,y.vs*=.8):y.m.rotation.x+=o*9,y.m.position.set(y.x,y.y,-y.s),y.m.rotation.y+=o*3)}else{Si.userData.p=0,qi.position.set(0,.6,0),qi.rotation.set(0,0,0);for(let v of rr)v.m.visible=!1}}let oi=new Z;function fu(o){if(i!==4)return;or.visible=m.kz&&Rt!=="win",Br.visible=!m.kz&&!m.kzB&&!(m.kzX&&m.s>St)&&m.s<St+3,$e.visible=!m.key,m.kz&&Rt==="play"&&(Pe.forEach((v,y)=>v.rotation.x=y<2?-1.1:1.2),we.position.y=-.18,we.rotation.x=-.12,o&&m.gr&&Math.random()<.5&&oe(m.x+(Math.random()-.5)*.8,m.y+.1,m.s-1,1,["#e9f3dc","#86c24f"],1.2,.12,1.5)),cr.visible=!zr;let x=Se&&(Rt==="play"||Rt==="pause");if(Dn.visible=x||Rt==="win"&&We>3,x){let v=h(Dn.userData.x||0,m.x*.5,1-Math.exp(-3*o));Dn.userData.x=v;let y=Math.max(0,Nn(0,xe))+1.4;Gf.forEach((T,A)=>{T.a+=o*T.w,T.b+=o*T.w*.7;let R=1+T.r;qe.position.set(v+Math.cos(T.a)*R*1.4,y+Math.sin(T.b)*R*.8+Math.sin(Kt*9+A)*.1,-(xe+Math.sin(T.a*1.3)*R*1.1)),qe.rotation.set(0,T.a+1.57,0),qe.scale.setScalar(.24),qe.updateMatrix(),Dn.setMatrixAt(A,qe.matrix)}),Dn.count=mo,Dn.instanceMatrix.needsUpdate=!0}if(Rt==="win"){let v=We;if(v>2.15&&v<2.6&&(fe.rotation.x=h(fe.rotation.x,.5,1-Math.exp(-8*o))),v>2.5){fe.getWorldPosition(oi);let y=Math.min(1,(v-2.5)*3);en.position.lerp(oi.set(oi.x,oi.y+.5,oi.z+.28),y<1?y*.6:1),en.rotation.x=h(0,Math.PI,y),en.scale.setScalar(h(1,1.42,y)),y>=.8&&(fe.visible=!1),en.userData.p||(en.userData.p=1,Hn(.15,600,.5),He(160,90,.3,"sine",.4))}if(v>2.8&&(_e.rotation.z=Math.sin(v*7)*.16,_e.position.x=m.x+Math.sin(v*3.5)*.25,en.userData.q||(en.userData.q=1,setTimeout(()=>{if(Rt==="win"&&wt){let y=wt.currentTime,T=wt.createOscillator(),A=wt.createBiquadFilter(),R=wt.createGain();T.type="sawtooth",T.frequency.setValueAtTime(380,y),T.frequency.linearRampToValueAtTime(300,y+.5),A.type="lowpass",A.frequency.value=500,R.gain.setValueAtTime(.4,y),R.gain.exponentialRampToValueAtTime(.001,y+.55),T.connect(A).connect(R).connect(nn),T.start(y),T.stop(y+.6)}},100))),v>3){en.getWorldPosition(oi);for(let y=0;y<5;y++){let T=Kt*3+y*1.26;qe.position.set(oi.x+Math.cos(T)*.95,oi.y-.2+Math.sin(Kt*5+y)*.15,oi.z+Math.sin(T)*.95),qe.rotation.set(0,-T,0),qe.scale.setScalar(.12),qe.updateMatrix(),Dn.setMatrixAt(y,qe.matrix)}Dn.count=5,Dn.instanceMatrix.needsUpdate=!0}}else en.userData.p&&(en.userData.p=en.userData.q=0,en.position.set(.55,0,-(dt+2.45)),en.rotation.set(0,0,0),en.scale.setScalar(1),_e.rotation.z=0,fe.visible=!0)}function Cl(o){if(ri=l(ri+(Se?o:-o)/.9,0,1),m.gr||m.y<ei?ei=h(ei,Math.max(m.y,-1),1-Math.exp(-6*o)):ei=h(ei,m.y,1-Math.exp(-1.5*o)),Rt==="menu"){let G=.1+Math.sin(Kt*.35)*.22;g.position.set(Math.sin(G-.1)*4,2.2,-m.s-Math.cos(G-.1)*(g.aspect<1?7.1:5.2)),g.lookAt(0,g.aspect<1?.6:1.1,-m.s)}else if(Rt==="win"){We+=o;{let G=g.aspect<1,Q=i!==2?-.85:-1.15,mt=i!==2?0:l((We-2.3)*2,0,1);ti.lerp(Ss.set(Q,2.1,-m.s-(i!==2?G?6.2:5.4:h(G?6.9:5.6,G?7.4:6,mt))),1-Math.exp(-4*o)),pr.lerp(Qr.set(Q+(G?0:-1.7),G?i!==2?-.55:h(-.7,-.8,mt):1,-m.s),1-Math.exp(-4*o))}g.position.copy(ti),g.lookAt(pr)}else{Rl();let G=1-Math.exp(-14*o);ti.x=h(ti.x,Ss.x,G),ti.y=h(ti.y,Ss.y,G),ti.z=h(ti.z,Ss.z,G),pr.lerp(Qr,G),g.position.copy(ti),g.lookAt(pr)}ve=Math.max(0,ve-o*1.3),ve>0&&!Io&&(g.position.x+=(Math.random()-.5)*ve*.5,g.position.y+=(Math.random()-.5)*ve*.5);{let G=(g.aspect<1?70:52)+(m.boost>0&&Rt==="play"&&!Io?13:0)+(m.kz&&Rt==="play"&&!Io?7:0);Math.abs(g.fov-G)>.05&&(g.fov=h(g.fov,G,1-Math.exp(-7*o)),g.updateProjectionMatrix())}let x=m.boost>0&&Rt==="play",v=Rt==="win"&&We>.75&&(i===1||We<(i>2?2.8:3.05)),y=Rt==="win"&&We>.75&&(i===1||We<(i>2?2.9:3.3)),T=Se&&Rt!=="menu"&&!v||m.ball>0&&Rt==="play";if(i>1&&Rt==="win"&&We>(i>2?2.8:3.05)&&!wo&&(wo=!0,vs(),setTimeout(()=>Rt==="win"&&Ms(.6),300)),te.visible=T||x,jt.visible=v,qt.visible=!T&&!v&&!x,ee.forEach((G,Q)=>{let mt=(Kt*1.5+Q*.25)%1,Ut=Q%2?1:-1;G.visible=T,G.position.set(Ut*(.36+mt*.22),.42+Math.sin(mt*Math.PI)*.22-mt*.25,-.15),G.scale.setScalar(1.2-mt*.6)}),T||x){let G=1+Math.sin(Kt*31)*.025;te.scale.set(G,1/G,1)}if(Tn.visible=qt.visible&&!(m.inv>1&&Ai)&&!(Rt==="menu"&&Math.sin(Kt*.9)>.985),x&&!Xe&&o)for(let G=0;G<2;G++)oe(m.x+(Math.random()-.5)*.4,m.y+.5+Math.random()*.4,m.s-.6,1,[["#ff5a1f","#ffc531","#e8271c","#fff3b8"][Math.random()*4|0]],.9,.19,2);let A=m.ball>0&&Rt==="play",R=m.lok>0&&Rt==="play"&&!x&&!A;a("pep").hidden=!x&&!A&&!R,a("pb").style.transform=`scaleX(${A?m.ball/4.2:R?m.lok/3.4:m.boost/1.9})`,a("pb").style.background=A?"#7fb243":R?"#ff7fb0":"#ff5a1f";{let G=xt.role==="run"&&Rt==="play",Q=G||xt.fly>0||xt.role==="selam"||Rt==="menu"||Rt==="win"&&!y;if(Rt==="win"){let k=1-Math.exp(-5*o);xt.x=h(xt.x,i===2?-2.4:-1.75,k),xt.s=h(xt.s,m.s-.15,k),xt.flat=0,xt.y=h(xt.y,0,k),xt.rot=0,xt.fly=0,y||(xt.run+=o*17)}En.visible=!y,Qn.visible=!y,Vi.visible=y,ln.visible=!(xt.fly>1.6)&&!(i>2&&Se&&ri<.85&&Rt==="play"),ln.position.set(xt.x,xt.y,-xt.s),ln.rotation.set(0,xt.rot,0),yn.rotation.x=xt.fly>0?-xt.fly*9:G?-.2:0,ln.scale.set(1.06*(xt.flat>0?1.5:1),1.06*(xt.flat>0?xt.flat<.25?h(1.25,.1,xt.flat/.25):.1:1),1.06*(xt.flat>0?1.5:1)),i===3&&(ln.scale.x*=1.22,ln.scale.z*=1.22),yn.position.y=G?Math.abs(Math.sin(xt.run))*.14:Math.abs(Math.sin(Kt*6))*.03;let mt=Math.sin(Kt*(G?22:13))*.16;Wi.forEach((k,pt)=>{let Ot=pt?1:-1;k.rotation.z=Q?Ot*(2.65+mt*Ot):Ot*(1.25+Math.sin(Kt*5)*.2),k.rotation.x=Q?0:.55}),uo.forEach((k,pt)=>k.rotation.x=xt.fly>0?Math.sin(Kt*25+pt*3)*.9:G||xt.run&&xt.role[0]==="b"?Math.sin(xt.run+pt*Math.PI)*(G?1:.5):0);let Ut=Q?1.35+Math.sin(Kt*20)*.05:1;if(En.scale.set(Ut,Ut*(Q?1.2:1),1.1),Qn.scale.set(1,Q?1.35+Math.sin(Kt*17)*.2:.25,1),Qn.position.y=Q?-.36:-.27,$e.position.y=Q?.46+Math.abs(Math.sin(Kt*9))*.07:.33,$e.rotation.z=Q?-.16:0,y){let k=Math.min(1,(We-.75)*3),pt=Math.sin(We*4)*.16;Wi[0].rotation.set(0,0,-.35-Math.sin(We*2)*.05),Wi[1].rotation.set(.75*k,0,(2.72+pt)*k),yn.position.y=0,yn.scale.set(1+Math.sin(We*2.6)*.02,1+Math.sin(We*2.6)*.025,1),Le.rotation.x=.08+Math.sin(We*2.6)*.06,uo.forEach(Ot=>Ot.rotation.x=0)}else yn.scale.set(1,1,1),Le.rotation.x=0;Le.rotation.y=G?Math.sin(Kt*5)*.25:0}for(let G of Xi)G.on&&(G.m.rotation.y=Kt*2.2,G.m.position.y=G.y+1.1+Math.sin(Kt*4)*.12);_e.position.set(m.x,m.y,-m.s);let H=(Rt==="menu"||Rt==="win"?Rt==="win"?0:-.1:Math.atan2(-m.dx,m.ds))-m.face;H=Math.atan2(Math.sin(H),Math.cos(H)),m.face+=H*(1-Math.exp(-16*o)),_e.rotation.y=m.face;let it=Rt==="play"?Math.hypot(m.vx,m.vs):0;m.run+=it*o*2.1,m.sq*=Math.exp(-9*o),we.scale.set(1-m.sq*.6,1+m.sq,1-m.sq*.6);let lt=m.ram>0&&Rt==="play";if(Pe.forEach((G,Q)=>{let mt=Q===0||Q===3?0:Math.PI;G.rotation.x=!m.gr&&Rt==="play"?Q<2?-.9:.9:Math.sin(m.run+mt)*Math.min(1,it/6)*.95}),we.position.y=m.gr?Math.abs(Math.sin(m.run))*.1*Math.min(1,it/6):0,we.rotation.x=lt?-.32:m.gr?0:l(m.vy*.025,-.3,.25),fe.rotation.x=h(fe.rotation.x,lt?-1:Rt==="win"?v?.14+Math.sin(We*2.6)*.1:0:Math.sin(m.run*2)*.07*Math.min(1,it/6),1-Math.exp(-25*o)),fe.position.z=lt?-.78:-.62,fe.rotation.z=Rt==="menu"?Math.sin(Kt*1.4)*.12:0,fe.rotation.y=Rt==="menu"?Math.sin(Kt*.8)*.25:0,Rt==="win"&&(m.y=Math.max(0,m.y-o*5),m.x=h(m.x,0,1-Math.exp(-5*o)),m.gr=!0,v)){let G=Math.sin(We*2.6);if(we.scale.set(1+G*.03,1+G*.03,1),!So){So=!0,tu();for(let[Q,mt]of[[m.x,1.25],[xt.x,1.85]])oe(Q,mt,m.s+.9,5,["#ffffff","#eef8ff"],.7,.16,.6)}}{let G=m.ball>0?1:m.fat*.3;m.fv=h(m.fv,G,1-Math.exp(-(G>m.fv?11:8)*o));let Q=m.fv,mt=.42+Q*.6;if(se.visible=Q>.04,se.scale.setScalar(mt),se.position.set(0,.82+Q*.2,.05),fe.position.y=1.3+Q*.22,fe.position.z=(lt?-.78:-.62)-Q*.42,Pe.forEach((Ut,k)=>{let pt=k%2?1:-1;Ut.position.set(pt*(.22+Q*.5),.52-Q*.02,(k<2?-.3:.38)*(1+Q*.4)),Ut.rotation.z=pt*Q*.85}),m.ball>0&&Rt==="play"){m.roll+=it*o/1.05;let Ut=-m.roll;we.rotation.x=Ut,we.position.set(0,1.02-1.02*Math.cos(Ut)+Math.abs(Math.sin(m.roll))*.16,-1.02*Math.sin(Ut))}else m.roll=0,we.position.x=we.position.z=0}Xe||(_e.visible=!(m.inv>0&&Ai&&Rt==="play"&&Math.sin(Kt*40)>.3));let ht=vo(m.x,m.s);for(let G of J)Math.abs(m.x-G.x)<1.6&&Math.abs(m.s-G.s)<G.hl&&(ht=U);_s.visible=!Xe&&ht>-50,_s.position.set(m.x,Math.max(ht,m.y>2&&0)+.03,-m.s),ht>-50&&(_s.position.y=ht+.03),_s.scale.setScalar(l(1.1-(m.y-ht)*.1,.5,1.1)*(1+m.fv*.8)),sr.visible=m.shield&&!Xe&&Rt!=="win",sr.position.set(m.x+Math.cos(Kt*2.5)*1,m.y+1.5+Math.sin(Kt*3)*.15,-m.s+Math.sin(Kt*2.5)*1),sr.rotation.y=Kt*2,cu(o);for(let G of ce)G.rotation.x=Kt*.8;for(let G of Nt)G.m.position.x=G.x;for(let G of ye)G.on&&(G.m.position.y=G.y+.54);for(let G of Ne)G.on&&(G.m.position.set(G.x,G.y+Math.abs(Math.sin(Kt*7+G.ph))*.07,-G.s),G.cart?(G.m.position.y=G.y,G.m.rotation.y=h(G.m.rotation.y,G.dir>0?-1.57:1.57,.12)):(G.m.rotation.y=h(G.m.rotation.y,G.dir>0?-1.1+Math.PI:1.1+Math.PI,.15),G.m.rotation.z=Math.sin(Kt*7+G.ph)*.1));for(let G of Mi){let Q=Math.sin(G.t*14)*G.t*.25;G.m.scale.set(1+Q,1-Q,1+Q)}for(let G of jn)G.on&&(G.m.rotation.y=Math.sin(Kt*2)*.7,G.m.position.y=G.y+1+Math.sin(Kt*3)*.12);for(let G of ii)G.bell.rotation.z=Math.sin(G.t*14)*G.t*.35;let ut=0;for(let G of wn){if(G.f>0&&(G.f-=o),!G.on&&G.f<=0||Math.abs(G.s-m.s)>62||Rt==="menu")continue;let Q=G.f>0?1-G.f/.16:0;qe.position.set(h(G.x,m.x,Q),h(G.y+Math.sin(Kt*3+G.s)*.07,m.y+1.1,Q),h(-G.s,-m.s-.5,Q)),qe.rotation.set(0,Kt*2.4+G.s*.3,0),qe.scale.setScalar(Rt==="menu"?0:G.on?1.05:G.f>0?1.05*(1-Q*.6):0),qe.updateMatrix(),bi.setMatrixAt(ut++,qe.matrix)}bi.count=ut,bi.instanceMatrix.needsUpdate=!0,go.forEach((G,Q)=>{G.t>0&&(G.t-=o,G.vy-=16*o,G.x+=G.vx*o,G.y+=G.vy*o,G.s+=G.vs*o,G.r+=o*9),qe.position.set(G.x,G.y,-G.s),qe.rotation.set(G.r,G.r*.7,0),qe.scale.setScalar(G.t>0?G.z*Math.min(1,G.t*4):0),qe.updateMatrix(),si.setMatrixAt(Q,qe.matrix)}),si.instanceMatrix.needsUpdate=!0,kn.visible&&(kn.position.set(0,Ln+Math.abs(Math.sin(Kt*9))*.12,-xe),kn.rotation.x=-xe/Ln,Rt==="play"&&Math.random()<.4&&oe((Math.random()-.5)*3,.2,xe,1,["#e9cf9f"],2,.3,3));for(let G of ot)G.on&&(G.m.rotation.set(0,Kt*2,.25),G.m.position.y=1+Math.sin(Kt*3.5+G.s)*.12);K.on&&(K.m.rotation.y=Kt*2.5,K.m.position.y=K.y+Math.sin(Kt*3)*.15);for(let G of J){let Q=Math.sin(G.t*12)*G.t;G.m.position.y=U-Q*.28,G.m.scale.y=1+Q*.3}{let G=2.35,Q=m.s<70?11:124,mt=0,Ut=1.08,k=-Math.atan2(m.x-G,m.s-Q),pt=!1,Ot=0;if(Re.visible=i===2&&(m.s<150||Rt==="win"||Se),i>2&&(Re.visible=!1),Rt==="menu")G=1.55,Q=-.7,k=0;else if(Rt==="win"){pt=!0;let pn=l((We-2.5)*2.2,0,1),ws=pn*pn*(3-2*pn);Re.visible=i===2&&pn>0,G=-1.2,Q=m.s-.55,mt=h(-2.7,.12,ws),k=0}else Se&&(pt=!0,Ut=1.95,Q=xe,Re.userData.x=G=h(Re.userData.x||0,m.x*.5,1-Math.exp(-2*o)),mt=Zf(xe)+Math.abs(Math.sin(xe/2.3*Math.PI))*.4,k=Math.sin(xe/2.3*Math.PI)*.1,Ot=-.1);Gn.visible=pt,cn.visible=!pt,Re.scale.setScalar(Ut),Re.position.set(G,mt+(pt?0:Math.abs(Math.sin(Kt*5))*.06),-Q),Re.rotation.set(Ot,k,Se&&Rt==="play"?Math.cos(xe/2.3*Math.PI)*.07:0),Ie.rotation.z=Math.sin(Kt*3)*.1,cn.rotation.x=.08+Math.sin(Kt*4)*.1,cn.position.z=-.04-Math.max(0,Math.sin(Kt*4))*.12,Gn.position.y=Rt==="win"?.86:1.16,Gn.position.z=Rt==="win"?-.1-l((We-3.2)*1.5,0,1)*.28:0,Se&&Rt==="play"&&o&&Math.random()<.1&&oe(G,4,Q+1.6,1,["#5f8f35"],1.2,.3,3)}hu(o),fu(o),d.position.set(m.x-9,22,-m.s+(ri>.5?-9:9)),d.target.position.set(0,0,-m.s-(ri>.5?-1:5)),kt.position.z=-m.s,a("bar").style.transform=`scaleX(${l(m.s/dt,0,1)})`,au(),b.render(M,g)}let Io=matchMedia("(prefers-reduced-motion:reduce)").matches,ia=0,sa=0,Lo=0,ra=0;function uu(o){if(Rt!=="play"||t.kBitti||o>.25||(sa+=o,Lo++,sa<2))return;if(ia=sa/Lo,sa=Lo=0,ra){if(ia>ra*.9){t.oran=t.oranE,t.kBitti=!0,P();return}ra=0}let x=Math.min(devicePixelRatio||1,t.oran||2);ia>1/45&&x>1.25&&(t.oranE=x,t.oran=Math.max(1.25,x-.4),ra=ia,P())}let Do=0,Uo=0;function Pl(o){if(c)return;requestAnimationFrame(Pl);let x=(o-Do)/1e3||0,v=Math.min(.05,x);if(Do=o,uu(x),!window.__manual){if(Rt!=="pause")if(Ri>0)Ri-=v;else for(Uo+=v;Uo>=1/120;)xl(1/120),Uo-=1/120;qf(),Cl(Rt==="pause"?0:v)}}Ao(hn),Mo(),Gr(),Zi();{let o=[];M.traverse(v=>{v.frustumCulled&&(o.push(v),v.frustumCulled=!1)});let x=[];M.traverse(v=>{v.visible||(x.push(v),v.visible=!0)}),b.render(M,g);for(let v of o)v.frustumCulled=!0;for(let v of x)v.visible=!1}return qr(),Do=performance.now(),requestAnimationFrame(Pl),window.__k={LV:i,kzS:St,kzE:Dt,rampDef:Ht,loks:xs,raf:yt,kay:gt,ZEM:_t,floorAt:Nn,bells:ii,CHASE:bt,oldur:()=>{m.inv=0,m.shield=!1,Hr()},dols:ot,awns:J,tabs:I,key:K,TZ:Re,cam:g,scene:M,goat:_e,DE:ln,A:xt,peps:Xi,setMode:Ao,P:m,inp:Vt,step:xl,draw:Cl,start:qr,get:()=>({mode:Rt,chase:Se,cs:xe,deaths:Ai,got:ai,broke:$i,time:bs,dead:Xe,cp:Un}),setCp:o=>{Un=o,Gr()},crates:ye,geese:Ne,thorns:zn,plats:Nt,simits:wn,seg:Lt,R:b},()=>{c=!0,Rt="kapali",kr(),s.abort(),clearTimeout(To),nn&&nn.disconnect(),M.traverse(o=>{o.geometry&&o.geometry.dispose()}),b.dispose(),b.forceContextLoss()}}var De="#2a1830",If="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.2L12 17.9l-6.4 3.6L7 14.3l-5.3-5 7.2-.9z",Hi=[{ad:"Köy",x:112,y:655},{ad:"Pazar",x:276,y:545},{ad:"Teyzenin evi",x:112,y:432},{ad:"Yayla",x:272,y:322},{ad:"Düğün",x:150,y:212}],al="M112 655C190 660 300 625 276 545C255 470 130 515 112 432C98 360 250 395 272 322C290 262 170 280 150 212",ol=(i,t,e,n,s)=>`<g transform="translate(${i} ${t}) scale(${e})" stroke="${De}" stroke-width="3" stroke-linejoin="round"><path d="M-22 -28h44v30h-44z" fill="${n}"/><path d="M-30 -26L0 -52L30 -26Z" fill="${s}"/><path d="M-6 -16h12v18h-12z" fill="#6b3d22"/><path d="M-18 -20h9v9h-9zM9 -20h9v9h-9z" fill="#58b8ee" stroke-width="2"/></g>`,Ur=(i,t,e)=>`<path d="M${i} ${t-e}Q${i+13} ${t-e*.4} ${i} ${t-6}Q${i-13} ${t-e*.4} ${i} ${t-e}Z" fill="#3f8f5f" stroke="${De}" stroke-width="3"/><path d="M${i} ${t-8}V${t+3}" stroke="${De}" stroke-width="5"/>`,cl=(i,t,e,n)=>`<g transform="translate(${i} ${t}) scale(${n})" stroke="${De}" stroke-width="3"><path d="M-27 -14V10M27 -14V10"/><path d="M-30 -2h60v13h-60z" fill="#a9713f"/>${[0,1,2,3,4].map(s=>`<path d="M${-30+s*12} -30h12l${((s-2)*1.6+1.6).toFixed(1)} 16a6 6 0 0 1 -13.5 0z" fill="${s%2?"#fff3df":e}" stroke-width="2"/>`).join("")}${[[-16,"#e0452c"],[-4,"#f0a02c"],[8,"#6aa83a"],[19,"#e0452c"]].map(([s,r])=>`<circle cx="${s}" cy="-6" r="6" fill="${r}" stroke-width="2"/>`).join("")}</g>`,ll=(i,t,e,n)=>`<path d="M${i-e} ${t}L${i} ${t-n}L${i+e} ${t}Z" fill="#8a9fb5" stroke="${De}" stroke-width="3" stroke-linejoin="round"/><path d="M${i-e*.36} ${t-n*.64}L${i} ${t-n}L${i+e*.36} ${t-n*.64}L${i+e*.14} ${t-n*.54}L${i} ${t-n*.68}L${i-e*.16} ${t-n*.52}Z" fill="#fff" stroke="${De}" stroke-width="3" stroke-linejoin="round"/>`,ir=(i,t)=>`<path d="${i}" fill="${t}" stroke="${De}" stroke-width="3"/>`;function _1(i,t){let e=Hi[i],n=t.tur,s={bitti:"#ffc531",sirada:"#ff5a5f",kilit:"#b9a98f"}[n],r=e.ad.length*9.6+26,c=t.yildiz.filter(Boolean).length;return`<g class="dg ${n}" data-b="${i+1}" role="button" tabindex="0" aria-label="${i+1}. bölüm ${e.ad}, ${n==="kilit"?"kilitli":c+" yıldız"}" transform="translate(${e.x} ${e.y})">${n==="sirada"?'<circle class="hal" r="49" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="12 8"/>':""}<circle r="52" fill="transparent"/><ellipse cy="9" rx="38" ry="34" fill="${De}"/><g class="ic"><circle r="36" fill="${s}" stroke="${De}" stroke-width="5"/><path d="M-24 -12A27 27 0 0 1 12 -24" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="5" stroke-linecap="round"/>${n==="kilit"?`<path d="M-8 -4V-10a8 8 0 0 1 16 0V-4" fill="none" stroke="${De}" stroke-width="5"/><rect x="-14" y="-5" width="28" height="21" rx="4" fill="#fff3d6" stroke="${De}" stroke-width="4"/><circle cy="5" r="3.5" fill="${De}"/>`:`<text y="14" font-size="40" fill="${n==="sirada"?"#fff":De}" text-anchor="middle">${i+1}</text>`}</g><rect x="${-r/2}" y="46" width="${r}" height="27" rx="13" fill="#fff3d6" stroke="${De}" stroke-width="3"/><text y="65" font-size="16" fill="${De}" text-anchor="middle">${e.ad}</text>${n==="kilit"?"":[0,1,2].map(a=>`<path transform="translate(${-39+a*27} ${a===1?-68:-62}) scale(1.05)" d="${If}" fill="${a<c?"#ffc531":"#e8dcc0"}" stroke="${De}" stroke-width="2.4" stroke-linejoin="round"/>`).join("")}</g>`}function Lf(i,t,e,n){let s=Hi[t],r=s.x>200,c=s.x+(r?62:-62),a=s.y-25;return`<svg viewBox="0 0 390 760" xmlns="http://www.w3.org/2000/svg"><rect width="390" height="230" fill="#f08a6a"/><circle cx="318" cy="150" r="46" fill="#ffd98a"/>
${ir("M-3 190Q100 130 210 170T393 160V340H-3Z","#c9657a")}${ir("M-3 300Q120 235 230 275T393 250V470H-3Z","#cfe3ea")}${ll(50,320,62,92)}${ll(350,312,46,66)}${ll(116,338,44,60)}${ir("M-3 395Q110 350 220 385T393 365V600H-3Z","#f2b8a0")}${ir("M-3 520Q130 470 250 495T393 470V700H-3Z","#ecc983")}${ir("M-3 620Q120 590 220 615T393 630V763H-3Z","#79ab48")}${ir("M393 668Q300 660 262 700T180 763H250Q290 720 393 712Z","#3fb0cf")}
${ol(36,642,.95,"#fff3df","#c9502f")}${Ur(64,742,46)}${Ur(26,730,54)}${Ur(352,655,44)}${cl(50,560,"#d63d3d",.95)}${cl(140,578,"#1f8f8a",.8)}${cl(352,612,"#7a4fb0",.82)}${ol(212,462,1.35,"#f7d6e0","#c42a6e")}${Ur(350,445,52)}${Ur(322,452,40)}${ol(255,215,.9,"#fff","#e7a020")}
${Array.from({length:15},(l,h)=>`<path d="M${20+h*25} ${(166-Math.abs(h-7)*2.2).toFixed(1)}h14l-7 15z" fill="${["#d63d3d","#f4d03f","#1f8f8a","#fff"][h%4]}" stroke="${De}" stroke-width="2"/>`).join("")}
<path d="${al}" fill="none" stroke="${De}" stroke-width="22" stroke-linecap="round"/><path d="${al}" fill="none" stroke="#fff3d6" stroke-width="14" stroke-linecap="round"/><path d="${al}" fill="none" stroke="#d9a860" stroke-width="4" stroke-dasharray="2 13" stroke-linecap="round"/>
${Hi.map((l,h)=>_1(h,i(h))).join("")}
<g class="kc" transform="translate(${c} ${a})" pointer-events="none"><clipPath id="kc"><circle r="27"/></clipPath><circle r="31" fill="${De}"/><image href="icon-192.png" x="-29" y="-29" width="58" height="58" clip-path="url(#kc)"/><path d="${r?"M-30 10L-40 18L-22 23Z":"M30 10L40 18L22 23Z"}" fill="${De}"/></g>
<text x="195" y="66" font-size="48" text-anchor="middle" fill="#ffdf3d" stroke="${De}" stroke-width="13" paint-order="stroke" stroke-linejoin="round" transform="rotate(-3 195 60)">KEÇİ KAÇTI!</text>
<g transform="translate(12 90)" role="img" aria-label="${e} yıldız"><rect width="84" height="38" rx="12" fill="#fff3d6" stroke="${De}" stroke-width="3"/><path transform="translate(7 7)" d="${If}" fill="#ffc531" stroke="${De}" stroke-width="2"/><text x="56" y="25" font-size="17" text-anchor="middle" fill="${De}">${e}/15</text></g>
<g transform="translate(294 90)" role="img" aria-label="Amcanın eşyalarından ${n} tanesi bulundu"><rect width="84" height="38" rx="12" fill="#fff3d6" stroke="${De}" stroke-width="3"/><path d="M12 8h18l3 22h-9l-3-13l-3 13h-9z" fill="#3f5fa8" stroke="${De}" stroke-width="2"/><text x="58" y="25" font-size="17" text-anchor="middle" fill="${De}">${n}/5</text></g></svg>`}var xn=i=>document.getElementById(i),Nf=4,oo={AC:null,sessiz:!1},x1=xn("oyun").innerHTML,co=null,lo={};var Df,hl=!1;try{let i=JSON.parse(localStorage.keci_ilerleme||"{}");i&&typeof i=="object"&&(lo=i)}catch{}var Nr=i=>{let t=lo[i]||{};return{yildiz:Array.isArray(t.yildiz)?t.yildiz:[0,0,0],esya:!!t.esya,sure:+t.sure||0}},Of=i=>!!Nr(i).yildiz[0],ho=i=>i<=Nf&&(i===1||Of(i-1)||typeof DENEME<"u"&&i>=3);function y1(i,t){let e=Nr(i),n=e.sure;lo[i]={yildiz:t.yildiz.map((s,r)=>s||e.yildiz[r]?1:0),esya:t.esya||e.esya,sure:n?Math.min(n,t.sure):t.sure};try{localStorage.keci_ilerleme=JSON.stringify(lo)}catch{}return n}function ul(i){let t=xn("msj");t.textContent=i,t.className="on",clearTimeout(Df),Df=setTimeout(()=>t.className="",2200)}function Ff(i){try{localStorage.keci_mod=i?"rahat":"klasik"}catch{}for(let t of xn("harita").querySelectorAll("[data-m]"))t.setAttribute("aria-pressed",String(t.dataset.m==="r"===i))}function v1(){let i=0,t=0,e=0;for(let r=1;r<=5;r++)i+=Nr(r).yildiz.filter(Boolean).length,Nr(r).esya&&t++,ho(r)&&(e=r-1);xn("hs").innerHTML=Lf(r=>({tur:ho(r+1)?Of(r+1)?"bitti":"sirada":"kilit",yildiz:Nr(r+1).yildiz}),e,i,t);for(let r of xn("hs").querySelectorAll(".dg"))r.onclick=()=>Uf(+r.dataset.b),r.onkeydown=c=>{(c.key==="Enter"||c.key===" ")&&(c.preventDefault(),Uf(+r.dataset.b))};let n=!1;try{n=localStorage.keci_mod==="klasik"}catch{}Ff(!n);let s=xn("harita");s.scrollTop=Math.max(0,s.scrollHeight*Hi[e].y/760-s.clientHeight*.6)}function Uf(i){ho(i)?zf(i):ul(i>Nf?Hi[i-1].ad+" yakında geliyor":"Önce "+Hi[i-2].ad+" bölümünü bitir")}function Bf(){co&&(co(),co=null),xn("oyun").innerHTML=x1}function zf(i){if(!hl){hl=!0;try{oo.AC=oo.AC||new(window.AudioContext||window.webkitAudioContext),oo.AC.resume()}catch{}xn("yad").textContent=i+". bölüm: "+Hi[i-1].ad,xn("yuk").hidden=!1,setTimeout(()=>{try{Bf(),xn("oyun").hidden=!1,xn("harita").hidden=!0,co=Pf(i,oo,{kaydet:y1,gec:zf,harita:fl,acik:ho})}catch(t){console.error(t),fl(),ul("Bölüm açılamadı, tekrar dene")}xn("yuk").hidden=!0,hl=!1},60)}}function fl(){Bf(),xn("oyun").hidden=!0,xn("harita").hidden=!1,v1()}for(let i of xn("harita").querySelectorAll("[data-m]"))i.onclick=()=>{Ff(i.dataset.m==="r"),ul(i.dataset.m==="r"?"Keçi kendi koşar ve toslar":"Koşmak, toslamak ve zıplamak sende")};for(let i of["contextmenu","gesturestart"])document.addEventListener(i,t=>t.preventDefault());fl();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
