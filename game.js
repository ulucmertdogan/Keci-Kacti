(()=>{var Pu=0,ql=1,Iu=2;var yf=1,cl=2,di=3,zi=0,dn=1,Xn=2;var Ni=0,Zs=1,Yl=2,$l=3,Zl=4,Lu=5,ss=100,Du=101,Uu=102,Jl=103,Kl=104,Nu=200,Ou=201,Fu=202,zu=203,wc=204,Tc=205,Bu=206,ku=207,Gu=208,Hu=209,Vu=210,Wu=211,Xu=212,qu=213,Yu=214,$u=0,Zu=1,Ju=2,Ba=3,Ku=4,ju=5,Qu=6,td=7,ll=0,ed=1,nd=2,Oi=0,id=1,sd=2,rd=3,ad=4,od=5,cd=6;var vf=300,js=301,Qs=302,Ec=303,Ac=304,ho=306,Rc=1e3,qn=1001,Cc=1002,gn=1003,jl=1004;var qo=1005;var Fn=1006,ld=1007;var Pr=1008;var Fi=1009,hd=1010,fd=1011,hl=1012,Mf=1013,Di=1014,Ui=1015,Ir=1016,bf=1017,Sf=1018,as=1020,ud=1021,Yn=1023,dd=1024,pd=1025,os=1026,tr=1027,md=1028,wf=1029,gd=1030,Tf=1031,Ef=1033,Yo=33776,$o=33777,Zo=33778,Jo=33779,Ql=35840,th=35841,eh=35842,nh=35843,Af=36196,ih=37492,sh=37496,rh=37808,ah=37809,oh=37810,ch=37811,lh=37812,hh=37813,fh=37814,uh=37815,dh=37816,ph=37817,mh=37818,gh=37819,xh=37820,_h=37821,Ko=36492,yh=36494,vh=36495,xd=36283,Mh=36284,bh=36285,Sh=36286;var ka=2300,Ga=2301,jo=2302,wh=2400,Th=2401,Eh=2402;var Rf=3e3,cs=3001,_d=3200,yd=3201,Cf=0,vd=1,zn="",an="srgb",gi="srgb-linear",fl="display-p3",fo="display-p3-linear",Ha="linear",Oe="srgb",Va="rec709",Wa="p3";var Cs=7680;var Ah=519,Md=512,bd=513,Sd=514,Pf=515,wd=516,Td=517,Ed=518,Ad=519,Rh=35044;var Ch="300 es",Pc=1035,mi=2e3,Xa=2001,Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,c=s.length;r<c;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qo=Math.PI/180,Ic=180/Math.PI;function zr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function Sn(i,t,e){return Math.max(t,Math.min(e,i))}function Rd(i,t){return(i%t+t)%t}function tc(i,t,e){return(1-e)*i+e*t}function Ph(i){return(i&i-1)===0&&i!==0}function Lc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Mr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ge=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,c=this.y-t.y;return this.x=r*n-c*s+t.x,this.y=r*s+c*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pe=class i{constructor(t,e,n,s,r,c,a,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,c,a,l,h)}set(t,e,n,s,r,c,a,l,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=c,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,c=n[0],a=n[3],l=n[6],h=n[1],u=n[4],g=n[7],f=n[2],_=n[5],T=n[8],w=s[0],y=s[3],p=s[6],L=s[1],E=s[4],N=s[7],W=s[2],k=s[5],D=s[8];return r[0]=c*w+a*L+l*W,r[3]=c*y+a*E+l*k,r[6]=c*p+a*N+l*D,r[1]=h*w+u*L+g*W,r[4]=h*y+u*E+g*k,r[7]=h*p+u*N+g*D,r[2]=f*w+_*L+T*W,r[5]=f*y+_*E+T*k,r[8]=f*p+_*N+T*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],c=t[4],a=t[5],l=t[6],h=t[7],u=t[8];return e*c*u-e*a*h-n*r*u+n*a*l+s*r*h-s*c*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],c=t[4],a=t[5],l=t[6],h=t[7],u=t[8],g=u*c-a*h,f=a*l-u*r,_=h*r-c*l,T=e*g+n*f+s*_;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/T;return t[0]=g*w,t[1]=(s*h-u*n)*w,t[2]=(a*n-s*c)*w,t[3]=f*w,t[4]=(u*e-s*l)*w,t[5]=(s*r-a*e)*w,t[6]=_*w,t[7]=(n*l-h*e)*w,t[8]=(c*e-n*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,c,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*c+h*a)+c+t,-s*h,s*l,-s*(-h*c+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ec.makeScale(t,e)),this}rotate(t){return this.premultiply(ec.makeRotation(-t)),this}translate(t,e){return this.premultiply(ec.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ec=new pe;function If(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cd(){let i=qa("canvas");return i.style.display="block",i}var Ih={};function Rr(i){i in Ih||(Ih[i]=!0,console.warn(i))}var Lh=new pe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Dh=new pe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ma={[gi]:{transfer:Ha,primaries:Va,toReference:i=>i,fromReference:i=>i},[an]:{transfer:Oe,primaries:Va,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[fo]:{transfer:Ha,primaries:Wa,toReference:i=>i.applyMatrix3(Dh),fromReference:i=>i.applyMatrix3(Lh)},[fl]:{transfer:Oe,primaries:Wa,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Dh),fromReference:i=>i.applyMatrix3(Lh).convertLinearToSRGB()}},Pd=new Set([gi,fo]),Re={enabled:!0,_workingColorSpace:gi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Pd.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=ma[t].toReference,s=ma[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return ma[i].primaries},getTransfer:function(i){return i===zn?Ha:ma[i].transfer}};function Js(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ps,Ya=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ps===void 0&&(Ps=qa("canvas")),Ps.width=t.width,Ps.height=t.height;let n=Ps.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ps}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let c=0;c<r.length;c++)r[c]=Js(r[c]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Js(e[n]/255)*255):e[n]=Js(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Id=0,$a=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=zr(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let c=0,a=s.length;c<a;c++)s[c].isDataTexture?r.push(ic(s[c].image)):r.push(ic(s[c]))}else r=ic(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ld=0,$n=class i extends Bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qn,s=qn,r=Fn,c=Pr,a=Yn,l=Fi,h=i.DEFAULT_ANISOTROPY,u=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=zr(),this.name="",this.source=new $a(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=c,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Rr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===cs?an:zn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rc:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case Cc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rc:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case Cc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Rr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===an?cs:Rf}set encoding(t){Rr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===cs?an:zn}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=vf;$n.DEFAULT_ANISOTROPY=1;var en=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,c=t.elements;return this.x=c[0]*e+c[4]*n+c[8]*s+c[12]*r,this.y=c[1]*e+c[5]*n+c[9]*s+c[13]*r,this.z=c[2]*e+c[6]*n+c[10]*s+c[14]*r,this.w=c[3]*e+c[7]*n+c[11]*s+c[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],u=l[4],g=l[8],f=l[1],_=l[5],T=l[9],w=l[2],y=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(g-w)<.01&&Math.abs(T-y)<.01){if(Math.abs(u+f)<.1&&Math.abs(g+w)<.1&&Math.abs(T+y)<.1&&Math.abs(h+_+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(h+1)/2,N=(_+1)/2,W=(p+1)/2,k=(u+f)/4,D=(g+w)/4,et=(T+y)/4;return E>N&&E>W?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=k/n,r=D/n):N>W?N<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(N),n=k/s,r=et/s):W<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(W),n=D/r,s=et/r),this.set(n,s,r,e),this}let L=Math.sqrt((y-T)*(y-T)+(g-w)*(g-w)+(f-u)*(f-u));return Math.abs(L)<.001&&(L=1),this.x=(y-T)/L,this.y=(g-w)/L,this.z=(f-u)/L,this.w=Math.acos((h+_+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dc=class extends Bi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new en(0,0,t,e),this.scissorTest=!1,this.viewport=new en(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(Rr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===cs?an:zn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new $n(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new $a(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends Dc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Za=class extends $n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Uc=class extends $n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,c,a){let l=n[s+0],h=n[s+1],u=n[s+2],g=n[s+3],f=r[c+0],_=r[c+1],T=r[c+2],w=r[c+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=u,t[e+3]=g;return}if(a===1){t[e+0]=f,t[e+1]=_,t[e+2]=T,t[e+3]=w;return}if(g!==w||l!==f||h!==_||u!==T){let y=1-a,p=l*f+h*_+u*T+g*w,L=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let W=Math.sqrt(E),k=Math.atan2(W,p*L);y=Math.sin(y*k)/W,a=Math.sin(a*k)/W}let N=a*L;if(l=l*y+f*N,h=h*y+_*N,u=u*y+T*N,g=g*y+w*N,y===1-a){let W=1/Math.sqrt(l*l+h*h+u*u+g*g);l*=W,h*=W,u*=W,g*=W}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,s,r,c){let a=n[s],l=n[s+1],h=n[s+2],u=n[s+3],g=r[c],f=r[c+1],_=r[c+2],T=r[c+3];return t[e]=a*T+u*g+l*_-h*f,t[e+1]=l*T+u*f+h*g-a*_,t[e+2]=h*T+u*_+a*f-l*g,t[e+3]=u*T-a*g-l*f-h*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,c=t._order,a=Math.cos,l=Math.sin,h=a(n/2),u=a(s/2),g=a(r/2),f=l(n/2),_=l(s/2),T=l(r/2);switch(c){case"XYZ":this._x=f*u*g+h*_*T,this._y=h*_*g-f*u*T,this._z=h*u*T+f*_*g,this._w=h*u*g-f*_*T;break;case"YXZ":this._x=f*u*g+h*_*T,this._y=h*_*g-f*u*T,this._z=h*u*T-f*_*g,this._w=h*u*g+f*_*T;break;case"ZXY":this._x=f*u*g-h*_*T,this._y=h*_*g+f*u*T,this._z=h*u*T+f*_*g,this._w=h*u*g-f*_*T;break;case"ZYX":this._x=f*u*g-h*_*T,this._y=h*_*g+f*u*T,this._z=h*u*T-f*_*g,this._w=h*u*g+f*_*T;break;case"YZX":this._x=f*u*g+h*_*T,this._y=h*_*g+f*u*T,this._z=h*u*T-f*_*g,this._w=h*u*g-f*_*T;break;case"XZY":this._x=f*u*g-h*_*T,this._y=h*_*g-f*u*T,this._z=h*u*T+f*_*g,this._w=h*u*g+f*_*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],c=e[1],a=e[5],l=e[9],h=e[2],u=e[6],g=e[10],f=n+a+g;if(f>0){let _=.5/Math.sqrt(f+1);this._w=.25/_,this._x=(u-l)*_,this._y=(r-h)*_,this._z=(c-s)*_}else if(n>a&&n>g){let _=2*Math.sqrt(1+n-a-g);this._w=(u-l)/_,this._x=.25*_,this._y=(s+c)/_,this._z=(r+h)/_}else if(a>g){let _=2*Math.sqrt(1+a-n-g);this._w=(r-h)/_,this._x=(s+c)/_,this._y=.25*_,this._z=(l+u)/_}else{let _=2*Math.sqrt(1+g-n-a);this._w=(c-s)/_,this._x=(r+h)/_,this._y=(l+u)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Sn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,c=t._w,a=e._x,l=e._y,h=e._z,u=e._w;return this._x=n*u+c*a+s*h-r*l,this._y=s*u+c*l+r*a-n*h,this._z=r*u+c*h+n*l-s*a,this._w=c*u-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,c=this._w,a=c*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=c,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let _=1-e;return this._w=_*c+e*this._w,this._x=_*n+e*this._x,this._y=_*s+e*this._y,this._z=_*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),u=Math.atan2(h,a),g=Math.sin((1-e)*u)/h,f=Math.sin(e*u)/h;return this._w=c*g+this._w*f,this._x=n*g+this._x*f,this._y=s*g+this._y*f,this._z=r*g+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,c=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*c,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*c,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*c,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,c=t.y,a=t.z,l=t.w,h=2*(c*s-a*n),u=2*(a*e-r*s),g=2*(r*n-c*e);return this.x=e+l*h+c*g-a*u,this.y=n+l*u+a*h-r*g,this.z=s+l*g+r*u-c*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,c=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*c-n*l,this.z=n*a-s*c,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sc.copy(this).projectOnVector(t),this.sub(sc)}reflect(t){return this.sub(sc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sc=new j,Uh=new Zn,_i=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let c=0,a=r.count;c<a;c++)t.isMesh===!0?t.getVertexPosition(c,Hn):Hn.fromBufferAttribute(r,c),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ga.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(t.matrixWorld),this.union(ga)}let s=t.children;for(let r=0,c=s.length;r<c;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(br),xa.subVectors(this.max,br),Is.subVectors(t.a,br),Ls.subVectors(t.b,br),Ds.subVectors(t.c,br),Ri.subVectors(Ls,Is),Ci.subVectors(Ds,Ls),Qi.subVectors(Is,Ds);let e=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-Qi.z,Qi.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,Qi.z,0,-Qi.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-Qi.y,Qi.x,0];return!rc(e,Is,Ls,Ds,xa)||(e=[1,0,0,0,1,0,0,0,1],!rc(e,Is,Ls,Ds,xa))?!1:(_a.crossVectors(Ri,Ci),e=[_a.x,_a.y,_a.z],rc(e,Is,Ls,Ds,xa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ci=[new j,new j,new j,new j,new j,new j,new j,new j],Hn=new j,ga=new _i,Is=new j,Ls=new j,Ds=new j,Ri=new j,Ci=new j,Qi=new j,br=new j,xa=new j,_a=new j,ts=new j;function rc(i,t,e,n,s){for(let r=0,c=i.length-3;r<=c;r+=3){ts.fromArray(i,r);let a=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=t.dot(ts),h=e.dot(ts),u=n.dot(ts);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>a)return!1}return!0}var Dd=new _i,Sr=new j,ac=new j,ls=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,c=t.length;r<c;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sr.subVectors(t,this.center);let e=Sr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sr.copy(t.center).add(ac)),this.expandByPoint(Sr.copy(t.center).sub(ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},li=new j,oc=new j,ya=new j,Pi=new j,cc=new j,va=new j,lc=new j,Nc=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oc.copy(t).add(e).multiplyScalar(.5),ya.copy(e).sub(t).normalize(),Pi.copy(this.origin).sub(oc);let r=t.distanceTo(e)*.5,c=-this.direction.dot(ya),a=Pi.dot(this.direction),l=-Pi.dot(ya),h=Pi.lengthSq(),u=Math.abs(1-c*c),g,f,_,T;if(u>0)if(g=c*l-a,f=c*a-l,T=r*u,g>=0)if(f>=-T)if(f<=T){let w=1/u;g*=w,f*=w,_=g*(g+c*f+2*a)+f*(c*g+f+2*l)+h}else f=r,g=Math.max(0,-(c*f+a)),_=-g*g+f*(f+2*l)+h;else f=-r,g=Math.max(0,-(c*f+a)),_=-g*g+f*(f+2*l)+h;else f<=-T?(g=Math.max(0,-(-c*r+a)),f=g>0?-r:Math.min(Math.max(-r,-l),r),_=-g*g+f*(f+2*l)+h):f<=T?(g=0,f=Math.min(Math.max(-r,-l),r),_=f*(f+2*l)+h):(g=Math.max(0,-(c*r+a)),f=g>0?r:Math.min(Math.max(-r,-l),r),_=-g*g+f*(f+2*l)+h);else f=c>0?-r:r,g=Math.max(0,-(c*f+a)),_=-g*g+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(oc).addScaledVector(ya,f),_}intersectSphere(t,e){li.subVectors(t.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;let c=Math.sqrt(r-s),a=n-c,l=n+c;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,c,a,l,h=1/this.direction.x,u=1/this.direction.y,g=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),u>=0?(r=(t.min.y-f.y)*u,c=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,c=(t.min.y-f.y)*u),n>c||r>s||((r>n||isNaN(n))&&(n=r),(c<s||isNaN(s))&&(s=c),g>=0?(a=(t.min.z-f.z)*g,l=(t.max.z-f.z)*g):(a=(t.max.z-f.z)*g,l=(t.min.z-f.z)*g),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){cc.subVectors(e,t),va.subVectors(n,t),lc.crossVectors(cc,va);let c=this.direction.dot(lc),a;if(c>0){if(s)return null;a=1}else if(c<0)a=-1,c=-c;else return null;Pi.subVectors(this.origin,t);let l=a*this.direction.dot(va.crossVectors(Pi,va));if(l<0)return null;let h=a*this.direction.dot(cc.cross(Pi));if(h<0||l+h>c)return null;let u=-a*Pi.dot(lc);return u<0?null:this.at(u/c,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class i{constructor(t,e,n,s,r,c,a,l,h,u,g,f,_,T,w,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,c,a,l,h,u,g,f,_,T,w,y)}set(t,e,n,s,r,c,a,l,h,u,g,f,_,T,w,y){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=c,p[9]=a,p[13]=l,p[2]=h,p[6]=u,p[10]=g,p[14]=f,p[3]=_,p[7]=T,p[11]=w,p[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Us.setFromMatrixColumn(t,0).length(),r=1/Us.setFromMatrixColumn(t,1).length(),c=1/Us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*c,e[9]=n[9]*c,e[10]=n[10]*c,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,c=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let f=c*u,_=c*g,T=a*u,w=a*g;e[0]=l*u,e[4]=-l*g,e[8]=h,e[1]=_+T*h,e[5]=f-w*h,e[9]=-a*l,e[2]=w-f*h,e[6]=T+_*h,e[10]=c*l}else if(t.order==="YXZ"){let f=l*u,_=l*g,T=h*u,w=h*g;e[0]=f+w*a,e[4]=T*a-_,e[8]=c*h,e[1]=c*g,e[5]=c*u,e[9]=-a,e[2]=_*a-T,e[6]=w+f*a,e[10]=c*l}else if(t.order==="ZXY"){let f=l*u,_=l*g,T=h*u,w=h*g;e[0]=f-w*a,e[4]=-c*g,e[8]=T+_*a,e[1]=_+T*a,e[5]=c*u,e[9]=w-f*a,e[2]=-c*h,e[6]=a,e[10]=c*l}else if(t.order==="ZYX"){let f=c*u,_=c*g,T=a*u,w=a*g;e[0]=l*u,e[4]=T*h-_,e[8]=f*h+w,e[1]=l*g,e[5]=w*h+f,e[9]=_*h-T,e[2]=-h,e[6]=a*l,e[10]=c*l}else if(t.order==="YZX"){let f=c*l,_=c*h,T=a*l,w=a*h;e[0]=l*u,e[4]=w-f*g,e[8]=T*g+_,e[1]=g,e[5]=c*u,e[9]=-a*u,e[2]=-h*u,e[6]=_*g+T,e[10]=f-w*g}else if(t.order==="XZY"){let f=c*l,_=c*h,T=a*l,w=a*h;e[0]=l*u,e[4]=-g,e[8]=h*u,e[1]=f*g+w,e[5]=c*u,e[9]=_*g-T,e[2]=T*g-_,e[6]=a*u,e[10]=w*g+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ud,t,Nd)}lookAt(t,e,n){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ii.crossVectors(n,Tn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ii.crossVectors(n,Tn)),Ii.normalize(),Ma.crossVectors(Tn,Ii),s[0]=Ii.x,s[4]=Ma.x,s[8]=Tn.x,s[1]=Ii.y,s[5]=Ma.y,s[9]=Tn.y,s[2]=Ii.z,s[6]=Ma.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,c=n[0],a=n[4],l=n[8],h=n[12],u=n[1],g=n[5],f=n[9],_=n[13],T=n[2],w=n[6],y=n[10],p=n[14],L=n[3],E=n[7],N=n[11],W=n[15],k=s[0],D=s[4],et=s[8],A=s[12],P=s[1],O=s[5],Y=s[9],$=s[13],B=s[2],X=s[6],I=s[10],J=s[14],ht=s[3],nt=s[7],V=s[11],ut=s[15];return r[0]=c*k+a*P+l*B+h*ht,r[4]=c*D+a*O+l*X+h*nt,r[8]=c*et+a*Y+l*I+h*V,r[12]=c*A+a*$+l*J+h*ut,r[1]=u*k+g*P+f*B+_*ht,r[5]=u*D+g*O+f*X+_*nt,r[9]=u*et+g*Y+f*I+_*V,r[13]=u*A+g*$+f*J+_*ut,r[2]=T*k+w*P+y*B+p*ht,r[6]=T*D+w*O+y*X+p*nt,r[10]=T*et+w*Y+y*I+p*V,r[14]=T*A+w*$+y*J+p*ut,r[3]=L*k+E*P+N*B+W*ht,r[7]=L*D+E*O+N*X+W*nt,r[11]=L*et+E*Y+N*I+W*V,r[15]=L*A+E*$+N*J+W*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],c=t[1],a=t[5],l=t[9],h=t[13],u=t[2],g=t[6],f=t[10],_=t[14],T=t[3],w=t[7],y=t[11],p=t[15];return T*(+r*l*g-s*h*g-r*a*f+n*h*f+s*a*_-n*l*_)+w*(+e*l*_-e*h*f+r*c*f-s*c*_+s*h*u-r*l*u)+y*(+e*h*g-e*a*_-r*c*g+n*c*_+r*a*u-n*h*u)+p*(-s*a*u-e*l*g+e*a*f+s*c*g-n*c*f+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],c=t[4],a=t[5],l=t[6],h=t[7],u=t[8],g=t[9],f=t[10],_=t[11],T=t[12],w=t[13],y=t[14],p=t[15],L=g*y*h-w*f*h+w*l*_-a*y*_-g*l*p+a*f*p,E=T*f*h-u*y*h-T*l*_+c*y*_+u*l*p-c*f*p,N=u*w*h-T*g*h+T*a*_-c*w*_-u*a*p+c*g*p,W=T*g*l-u*w*l-T*a*f+c*w*f+u*a*y-c*g*y,k=e*L+n*E+s*N+r*W;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/k;return t[0]=L*D,t[1]=(w*f*r-g*y*r-w*s*_+n*y*_+g*s*p-n*f*p)*D,t[2]=(a*y*r-w*l*r+w*s*h-n*y*h-a*s*p+n*l*p)*D,t[3]=(g*l*r-a*f*r-g*s*h+n*f*h+a*s*_-n*l*_)*D,t[4]=E*D,t[5]=(u*y*r-T*f*r+T*s*_-e*y*_-u*s*p+e*f*p)*D,t[6]=(T*l*r-c*y*r-T*s*h+e*y*h+c*s*p-e*l*p)*D,t[7]=(c*f*r-u*l*r+u*s*h-e*f*h-c*s*_+e*l*_)*D,t[8]=N*D,t[9]=(T*g*r-u*w*r-T*n*_+e*w*_+u*n*p-e*g*p)*D,t[10]=(c*w*r-T*a*r+T*n*h-e*w*h-c*n*p+e*a*p)*D,t[11]=(u*a*r-c*g*r-u*n*h+e*g*h+c*n*_-e*a*_)*D,t[12]=W*D,t[13]=(u*w*s-T*g*s+T*n*f-e*w*f-u*n*y+e*g*y)*D,t[14]=(T*a*s-c*w*s-T*n*l+e*w*l+c*n*y-e*a*y)*D,t[15]=(c*g*s-u*a*s+u*n*l-e*g*l-c*n*f+e*a*f)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,c=t.x,a=t.y,l=t.z,h=r*c,u=r*a;return this.set(h*c+n,h*a-s*l,h*l+s*a,0,h*a+s*l,u*a+n,u*l-s*c,0,h*l-s*a,u*l+s*c,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,c){return this.set(1,n,r,0,t,1,c,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,c=e._y,a=e._z,l=e._w,h=r+r,u=c+c,g=a+a,f=r*h,_=r*u,T=r*g,w=c*u,y=c*g,p=a*g,L=l*h,E=l*u,N=l*g,W=n.x,k=n.y,D=n.z;return s[0]=(1-(w+p))*W,s[1]=(_+N)*W,s[2]=(T-E)*W,s[3]=0,s[4]=(_-N)*k,s[5]=(1-(f+p))*k,s[6]=(y+L)*k,s[7]=0,s[8]=(T+E)*D,s[9]=(y-L)*D,s[10]=(1-(f+w))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Us.set(s[0],s[1],s[2]).length(),c=Us.set(s[4],s[5],s[6]).length(),a=Us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Vn.copy(this);let h=1/r,u=1/c,g=1/a;return Vn.elements[0]*=h,Vn.elements[1]*=h,Vn.elements[2]*=h,Vn.elements[4]*=u,Vn.elements[5]*=u,Vn.elements[6]*=u,Vn.elements[8]*=g,Vn.elements[9]*=g,Vn.elements[10]*=g,e.setFromRotationMatrix(Vn),n.x=r,n.y=c,n.z=a,this}makePerspective(t,e,n,s,r,c,a=mi){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),g=(e+t)/(e-t),f=(n+s)/(n-s),_,T;if(a===mi)_=-(c+r)/(c-r),T=-2*c*r/(c-r);else if(a===Xa)_=-c/(c-r),T=-c*r/(c-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=g,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=T,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,c,a=mi){let l=this.elements,h=1/(e-t),u=1/(n-s),g=1/(c-r),f=(e+t)*h,_=(n+s)*u,T,w;if(a===mi)T=(c+r)*g,w=-2*g;else if(a===Xa)T=r*g,w=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-_,l[2]=0,l[6]=0,l[10]=w,l[14]=-T,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Us=new j,Vn=new We,Ud=new j(0,0,0),Nd=new j(1,1,1),Ii=new j,Ma=new j,Tn=new j,Nh=new We,Oh=new Zn,er=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],c=s[4],a=s[8],l=s[1],h=s[5],u=s[9],g=s[2],f=s[6],_=s[10];switch(e){case"XYZ":this._y=Math.asin(Sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,_),this._z=Math.atan2(-c,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Sn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,_),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Sn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-g,_),this._z=Math.atan2(-c,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Sn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(f,_),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-c,h));break;case"YZX":this._z=Math.asin(Sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(a,_));break;case"XZY":this._z=Math.asin(-Sn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Oh.setFromEuler(this),this.setFromQuaternion(Oh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};er.DEFAULT_ORDER="XYZ";var Ja=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Od=0,Fh=new j,Ns=new Zn,hi=new We,ba=new j,wr=new j,Fd=new j,zd=new Zn,zh=new j(1,0,0),Bh=new j(0,1,0),kh=new j(0,0,1),Bd={type:"added"},kd={type:"removed"},cn=class i extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new j,e=new er,n=new Zn,s=new j(1,1,1);function r(){n.setFromEuler(e,!1)}function c(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new pe}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(zh,t)}rotateY(t){return this.rotateOnAxis(Bh,t)}rotateZ(t){return this.rotateOnAxis(kh,t)}translateOnAxis(t,e){return Fh.copy(t).applyQuaternion(this.quaternion),this.position.add(Fh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zh,t)}translateY(t){return this.translateOnAxis(Bh,t)}translateZ(t){return this.translateOnAxis(kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ba.copy(t):ba.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(wr,ba,this.up):hi.lookAt(ba,wr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(hi),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Bd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kd)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let c=this.children[n].getObjectByProperty(t,e);if(c!==void 0)return c}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,c=s.length;r<c;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,Fd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,zd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,c=s.length;r<c;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let g=l[h];r(t.shapes,g)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=c(t.geometries),l=c(t.materials),h=c(t.textures),u=c(t.images),g=c(t.shapes),f=c(t.skeletons),_=c(t.animations),T=c(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),g.length>0&&(n.shapes=g),f.length>0&&(n.skeletons=f),_.length>0&&(n.animations=_),T.length>0&&(n.nodes=T)}return n.object=s,n;function c(a){let l=[];for(let h in a){let u=a[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};cn.DEFAULT_UP=new j(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=new j,fi=new j,hc=new j,ui=new j,Os=new j,Fs=new j,Gh=new j,fc=new j,uc=new j,dc=new j,Sa=!1,qs=class i{constructor(t=new j,e=new j,n=new j){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wn.subVectors(s,e),fi.subVectors(n,e),hc.subVectors(t,e);let c=Wn.dot(Wn),a=Wn.dot(fi),l=Wn.dot(hc),h=fi.dot(fi),u=fi.dot(hc),g=c*h-a*a;if(g===0)return r.set(0,0,0),null;let f=1/g,_=(h*l-a*u)*f,T=(c*u-a*l)*f;return r.set(1-_-T,T,_)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getUV(t,e,n,s,r,c,a,l){return Sa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Sa=!0),this.getInterpolation(t,e,n,s,r,c,a,l)}static getInterpolation(t,e,n,s,r,c,a,l){return this.getBarycoord(t,e,n,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(c,ui.y),l.addScaledVector(a,ui.z),l)}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),fi.subVectors(t,e),Wn.cross(fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Wn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Sa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Sa=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,c,a;Os.subVectors(s,n),Fs.subVectors(r,n),fc.subVectors(t,n);let l=Os.dot(fc),h=Fs.dot(fc);if(l<=0&&h<=0)return e.copy(n);uc.subVectors(t,s);let u=Os.dot(uc),g=Fs.dot(uc);if(u>=0&&g<=u)return e.copy(s);let f=l*g-u*h;if(f<=0&&l>=0&&u<=0)return c=l/(l-u),e.copy(n).addScaledVector(Os,c);dc.subVectors(t,r);let _=Os.dot(dc),T=Fs.dot(dc);if(T>=0&&_<=T)return e.copy(r);let w=_*h-l*T;if(w<=0&&h>=0&&T<=0)return a=h/(h-T),e.copy(n).addScaledVector(Fs,a);let y=u*T-_*g;if(y<=0&&g-u>=0&&_-T>=0)return Gh.subVectors(r,s),a=(g-u)/(g-u+(_-T)),e.copy(s).addScaledVector(Gh,a);let p=1/(y+w+f);return c=w*p,a=f*p,e.copy(n).addScaledVector(Os,c).addScaledVector(Fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},wa={h:0,s:0,l:0};function pc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var me=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Re.workingColorSpace){return this.r=t,this.g=e,this.b=n,Re.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Re.workingColorSpace){if(t=Rd(t,1),e=Sn(e,0,1),n=Sn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,c=2*n-r;this.r=pc(c,r,t+1/3),this.g=pc(c,r,t),this.b=pc(c,r,t-1/3)}return Re.toWorkingColorSpace(this,s),this}setStyle(t,e=an){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,c=s[1],a=s[2];switch(c){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],c=r.length;if(c===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(c===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let n=Lf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}copyLinearToSRGB(t){return this.r=nc(t.r),this.g=nc(t.g),this.b=nc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return Re.fromWorkingColorSpace(un.copy(this),t),Math.round(Sn(un.r*255,0,255))*65536+Math.round(Sn(un.g*255,0,255))*256+Math.round(Sn(un.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.fromWorkingColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,c=Math.max(n,s,r),a=Math.min(n,s,r),l,h,u=(a+c)/2;if(a===c)l=0,h=0;else{let g=c-a;switch(h=u<=.5?g/(c+a):g/(2-c-a),c){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=Re.workingColorSpace){return Re.fromWorkingColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=an){Re.fromWorkingColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(wa);let n=tc(Li.h,wa.h,e),s=tc(Li.s,wa.s,e),r=tc(Li.l,wa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new me;me.NAMES=Lf;var Gd=0,hs=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=zr(),this.name="",this.type="Material",this.blending=Zs,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wc,this.blendDst=Tc,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=Ba,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(n.blending=this.blending),this.side!==zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wc&&(n.blendSrc=this.blendSrc),this.blendDst!==Tc&&(n.blendDst=this.blendDst),this.blendEquation!==ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ba&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ah&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let c=[];for(let a in r){let l=r[a];delete l.metadata,c.push(l)}return c}if(e){let r=s(t.textures),c=s(t.images);r.length>0&&(n.textures=r),c.length>0&&(n.images=c)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},yi=class extends hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ze=new j,Ta=new ge,on=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ta.fromBufferAttribute(this,e),Ta.applyMatrix3(t),this.setXY(e,Ta.x,Ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Mr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=bn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mr(e,this.array)),e}setX(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mr(e,this.array)),e}setY(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mr(e,this.array)),e}setW(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array),s=bn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array),s=bn(s,this.array),r=bn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rh&&(t.usage=this.usage),t}};var Ka=class extends on{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ja=class extends on{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Fe=class extends on{constructor(t,e,n){super(new Float32Array(t),e,n)}};var Hd=0,On=new We,mc=new cn,zs=new j,En=new _i,Tr=new _i,tn=new j,wn=class i extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=zr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(If(t)?ja:Ka)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return mc.lookAt(t),mc.updateMatrix(),this.applyMatrix4(mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Fe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new j,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,c=e.length;r<c;r++){let a=e[r];Tr.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(En.min,Tr.min),En.expandByPoint(tn),tn.addVectors(En.max,Tr.max),En.expandByPoint(tn)):(En.expandByPoint(Tr.min),En.expandByPoint(Tr.max))}En.getCenter(n);let s=0;for(let r=0,c=t.count;r<c;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(tn));if(e)for(let r=0,c=e.length;r<c;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)tn.fromBufferAttribute(a,h),l&&(zs.fromBufferAttribute(t,h),tn.add(zs)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,c=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,h=[],u=[];for(let P=0;P<a;P++)h[P]=new j,u[P]=new j;let g=new j,f=new j,_=new j,T=new ge,w=new ge,y=new ge,p=new j,L=new j;function E(P,O,Y){g.fromArray(s,P*3),f.fromArray(s,O*3),_.fromArray(s,Y*3),T.fromArray(c,P*2),w.fromArray(c,O*2),y.fromArray(c,Y*2),f.sub(g),_.sub(g),w.sub(T),y.sub(T);let $=1/(w.x*y.y-y.x*w.y);isFinite($)&&(p.copy(f).multiplyScalar(y.y).addScaledVector(_,-w.y).multiplyScalar($),L.copy(_).multiplyScalar(w.x).addScaledVector(f,-y.x).multiplyScalar($),h[P].add(p),h[O].add(p),h[Y].add(p),u[P].add(L),u[O].add(L),u[Y].add(L))}let N=this.groups;N.length===0&&(N=[{start:0,count:n.length}]);for(let P=0,O=N.length;P<O;++P){let Y=N[P],$=Y.start,B=Y.count;for(let X=$,I=$+B;X<I;X+=3)E(n[X+0],n[X+1],n[X+2])}let W=new j,k=new j,D=new j,et=new j;function A(P){D.fromArray(r,P*3),et.copy(D);let O=h[P];W.copy(O),W.sub(D.multiplyScalar(D.dot(O))).normalize(),k.crossVectors(et,O);let $=k.dot(u[P])<0?-1:1;l[P*4]=W.x,l[P*4+1]=W.y,l[P*4+2]=W.z,l[P*4+3]=$}for(let P=0,O=N.length;P<O;++P){let Y=N[P],$=Y.start,B=Y.count;for(let X=$,I=$+B;X<I;X+=3)A(n[X+0]),A(n[X+1]),A(n[X+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,_=n.count;f<_;f++)n.setXYZ(f,0,0,0);let s=new j,r=new j,c=new j,a=new j,l=new j,h=new j,u=new j,g=new j;if(t)for(let f=0,_=t.count;f<_;f+=3){let T=t.getX(f+0),w=t.getX(f+1),y=t.getX(f+2);s.fromBufferAttribute(e,T),r.fromBufferAttribute(e,w),c.fromBufferAttribute(e,y),u.subVectors(c,r),g.subVectors(s,r),u.cross(g),a.fromBufferAttribute(n,T),l.fromBufferAttribute(n,w),h.fromBufferAttribute(n,y),a.add(u),l.add(u),h.add(u),n.setXYZ(T,a.x,a.y,a.z),n.setXYZ(w,l.x,l.y,l.z),n.setXYZ(y,h.x,h.y,h.z)}else for(let f=0,_=e.count;f<_;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),c.fromBufferAttribute(e,f+2),u.subVectors(c,r),g.subVectors(s,r),u.cross(g),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,l){let h=a.array,u=a.itemSize,g=a.normalized,f=new h.constructor(l.length*u),_=0,T=0;for(let w=0,y=l.length;w<y;w++){a.isInterleavedBufferAttribute?_=l[w]*a.data.stride+a.offset:_=l[w]*u;for(let p=0;p<u;p++)f[T++]=h[_++]}return new on(f,u,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let u=0,g=h.length;u<g;u++){let f=h[u],_=t(f,n);l.push(_)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let a=0,l=c.length;a<l;a++){let h=c[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let g=0,f=h.length;g<f;g++){let _=h[g];u.push(_.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],g=r[h];for(let f=0,_=g.length;f<_;f++)u.push(g[f].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let c=t.groups;for(let h=0,u=c.length;h<u;h++){let g=c[h];this.addGroup(g.start,g.count,g.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hh=new We,es=new Nc,Ea=new ls,Vh=new j,Bs=new j,ks=new j,Gs=new j,gc=new j,Aa=new j,Ra=new ge,Ca=new ge,Pa=new ge,Wh=new j,Xh=new j,qh=new j,Ia=new j,La=new j,Ge=class extends cn{constructor(t=new wn,e=new yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,c=s.length;r<c;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,c=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Aa.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let u=a[l],g=r[l];u!==0&&(gc.fromBufferAttribute(g,t),c?Aa.addScaledVector(gc,u):Aa.addScaledVector(gc.sub(e),u))}e.add(Aa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(Ea.containsPoint(es.origin)===!1&&(es.intersectSphere(Ea,Vh)===null||es.origin.distanceToSquared(Vh)>(t.far-t.near)**2))&&(Hh.copy(r).invert(),es.copy(t.ray).applyMatrix4(Hh),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,r=this.geometry,c=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,g=r.attributes.normal,f=r.groups,_=r.drawRange;if(a!==null)if(Array.isArray(c))for(let T=0,w=f.length;T<w;T++){let y=f[T],p=c[y.materialIndex],L=Math.max(y.start,_.start),E=Math.min(a.count,Math.min(y.start+y.count,_.start+_.count));for(let N=L,W=E;N<W;N+=3){let k=a.getX(N),D=a.getX(N+1),et=a.getX(N+2);s=Da(this,p,t,n,h,u,g,k,D,et),s&&(s.faceIndex=Math.floor(N/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let T=Math.max(0,_.start),w=Math.min(a.count,_.start+_.count);for(let y=T,p=w;y<p;y+=3){let L=a.getX(y),E=a.getX(y+1),N=a.getX(y+2);s=Da(this,c,t,n,h,u,g,L,E,N),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(c))for(let T=0,w=f.length;T<w;T++){let y=f[T],p=c[y.materialIndex],L=Math.max(y.start,_.start),E=Math.min(l.count,Math.min(y.start+y.count,_.start+_.count));for(let N=L,W=E;N<W;N+=3){let k=N,D=N+1,et=N+2;s=Da(this,p,t,n,h,u,g,k,D,et),s&&(s.faceIndex=Math.floor(N/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let T=Math.max(0,_.start),w=Math.min(l.count,_.start+_.count);for(let y=T,p=w;y<p;y+=3){let L=y,E=y+1,N=y+2;s=Da(this,c,t,n,h,u,g,L,E,N),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};function Vd(i,t,e,n,s,r,c,a){let l;if(t.side===dn?l=n.intersectTriangle(c,r,s,!0,a):l=n.intersectTriangle(s,r,c,t.side===zi,a),l===null)return null;La.copy(a),La.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(La);return h<e.near||h>e.far?null:{distance:h,point:La.clone(),object:i}}function Da(i,t,e,n,s,r,c,a,l,h){i.getVertexPosition(a,Bs),i.getVertexPosition(l,ks),i.getVertexPosition(h,Gs);let u=Vd(i,t,e,n,Bs,ks,Gs,Ia);if(u){s&&(Ra.fromBufferAttribute(s,a),Ca.fromBufferAttribute(s,l),Pa.fromBufferAttribute(s,h),u.uv=qs.getInterpolation(Ia,Bs,ks,Gs,Ra,Ca,Pa,new ge)),r&&(Ra.fromBufferAttribute(r,a),Ca.fromBufferAttribute(r,l),Pa.fromBufferAttribute(r,h),u.uv1=qs.getInterpolation(Ia,Bs,ks,Gs,Ra,Ca,Pa,new ge),u.uv2=u.uv1),c&&(Wh.fromBufferAttribute(c,a),Xh.fromBufferAttribute(c,l),qh.fromBufferAttribute(c,h),u.normal=qs.getInterpolation(Ia,Bs,ks,Gs,Wh,Xh,qh,new j),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let g={a,b:l,c:h,normal:new j,materialIndex:0};qs.getNormal(Bs,ks,Gs,g.normal),u.face=g}return u}var fs=class i extends wn{constructor(t=1,e=1,n=1,s=1,r=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:c};let a=this;s=Math.floor(s),r=Math.floor(r),c=Math.floor(c);let l=[],h=[],u=[],g=[],f=0,_=0;T("z","y","x",-1,-1,n,e,t,c,r,0),T("z","y","x",1,-1,n,e,-t,c,r,1),T("x","z","y",1,1,t,n,e,s,c,2),T("x","z","y",1,-1,t,n,-e,s,c,3),T("x","y","z",1,-1,t,e,n,s,r,4),T("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Fe(h,3)),this.setAttribute("normal",new Fe(u,3)),this.setAttribute("uv",new Fe(g,2));function T(w,y,p,L,E,N,W,k,D,et,A){let P=N/D,O=W/et,Y=N/2,$=W/2,B=k/2,X=D+1,I=et+1,J=0,ht=0,nt=new j;for(let V=0;V<I;V++){let ut=V*O-$;for(let bt=0;bt<X;bt++){let tt=bt*P-Y;nt[w]=tt*L,nt[y]=ut*E,nt[p]=B,h.push(nt.x,nt.y,nt.z),nt[w]=0,nt[y]=0,nt[p]=k>0?1:-1,u.push(nt.x,nt.y,nt.z),g.push(bt/D),g.push(1-V/et),J+=1}}for(let V=0;V<et;V++)for(let ut=0;ut<D;ut++){let bt=f+ut+X*V,tt=f+ut+X*(V+1),pt=f+(ut+1)+X*(V+1),St=f+(ut+1)+X*V;l.push(bt,tt,St),l.push(tt,pt,St),ht+=6}a.addGroup(_,ht,A),_+=ht,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function nr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=nr(i[e]);for(let s in n)t[s]=n[s]}return t}function Wd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Df(i){return i.getRenderTarget()===null?i.outputColorSpace:Re.workingColorSpace}var Xd={clone:nr,merge:mn},qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vi=class extends hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qd,this.fragmentShader=Yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=Wd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let c=this.uniforms[s].value;c&&c.isTexture?e.uniforms[s]={type:"t",value:c.toJSON(t).uuid}:c&&c.isColor?e.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?e.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?e.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?e.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?e.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?e.uniforms[s]={type:"m4",value:c.toArray()}:e.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Qa=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xn=class extends Qa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ic*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ic*2*Math.atan(Math.tan(Qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,c){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,c=this.view;if(this.view!==null&&this.view.enabled){let l=c.fullWidth,h=c.fullHeight;r+=c.offsetX*s/l,e-=c.offsetY*n/h,s*=c.width/l,n*=c.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Hs=-90,Vs=1,Oc=class extends cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(Hs,Vs,t,e);s.layers=this.layers,this.add(s);let r=new xn(Hs,Vs,t,e);r.layers=this.layers,this.add(r);let c=new xn(Hs,Vs,t,e);c.layers=this.layers,this.add(c);let a=new xn(Hs,Vs,t,e);a.layers=this.layers,this.add(a);let l=new xn(Hs,Vs,t,e);l.layers=this.layers,this.add(l);let h=new xn(Hs,Vs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,c,a,l]=e;for(let h of e)this.remove(h);if(t===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,c,a,l,h,u]=this.children,g=t.getRenderTarget(),f=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),T=t.xr.enabled;t.xr.enabled=!1;let w=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,c),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=w,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(g,f,_),t.xr.enabled=T,n.texture.needsPMREMUpdate=!0}},to=class extends $n{constructor(t,e,n,s,r,c,a,l,h,u){t=t!==void 0?t:[],e=e!==void 0?e:js,super(t,e,n,s,r,c,a,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fc=class extends xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Rr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===cs?an:zn),this.texture=new to(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fs(5,5,5),r=new vi({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Ni});r.uniforms.tEquirect.value=e;let c=new Ge(s,r),a=e.minFilter;return e.minFilter===Pr&&(e.minFilter=Fn),new Oc(1,10,this).update(t,c),e.minFilter=a,c.geometry.dispose(),c.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let c=0;c<6;c++)t.setRenderTarget(this,c),t.clear(e,n,s);t.setRenderTarget(r)}},xc=new j,$d=new j,Zd=new pe,pi=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=xc.subVectors(n,e).cross($d.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(xc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zd.getNormalMatrix(t),s=this.coplanarPoint(xc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new ls,Ua=new j,Lr=class{constructor(t=new pi,e=new pi,n=new pi,s=new pi,r=new pi,c=new pi){this.planes=[t,e,n,s,r,c]}set(t,e,n,s,r,c){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(c),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mi){let n=this.planes,s=t.elements,r=s[0],c=s[1],a=s[2],l=s[3],h=s[4],u=s[5],g=s[6],f=s[7],_=s[8],T=s[9],w=s[10],y=s[11],p=s[12],L=s[13],E=s[14],N=s[15];if(n[0].setComponents(l-r,f-h,y-_,N-p).normalize(),n[1].setComponents(l+r,f+h,y+_,N+p).normalize(),n[2].setComponents(l+c,f+u,y+T,N+L).normalize(),n[3].setComponents(l-c,f-u,y-T,N-L).normalize(),n[4].setComponents(l-a,f-g,y-w,N-E).normalize(),e===mi)n[5].setComponents(l+a,f+g,y+w,N+E).normalize();else if(e===Xa)n[5].setComponents(a,g,w,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ua.x=s.normal.x>0?t.max.x:t.min.x,Ua.y=s.normal.y>0?t.max.y:t.min.y,Ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Uf(){let i=null,t=!1,e=null,n=null;function s(r,c){e(r,c),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Jd(i,t){let e=t.isWebGL2,n=new WeakMap;function s(h,u){let g=h.array,f=h.usage,_=g.byteLength,T=i.createBuffer();i.bindBuffer(u,T),i.bufferData(u,g,f),h.onUploadCallback();let w;if(g instanceof Float32Array)w=i.FLOAT;else if(g instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(e)w=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else w=i.UNSIGNED_SHORT;else if(g instanceof Int16Array)w=i.SHORT;else if(g instanceof Uint32Array)w=i.UNSIGNED_INT;else if(g instanceof Int32Array)w=i.INT;else if(g instanceof Int8Array)w=i.BYTE;else if(g instanceof Uint8Array)w=i.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)w=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:T,type:w,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:_}}function r(h,u,g){let f=u.array,_=u._updateRange,T=u.updateRanges;if(i.bindBuffer(g,h),_.count===-1&&T.length===0&&i.bufferSubData(g,0,f),T.length!==0){for(let w=0,y=T.length;w<y;w++){let p=T[w];e?i.bufferSubData(g,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):i.bufferSubData(g,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}u.clearUpdateRanges()}_.count!==-1&&(e?i.bufferSubData(g,_.offset*f.BYTES_PER_ELEMENT,f,_.offset,_.count):i.bufferSubData(g,_.offset*f.BYTES_PER_ELEMENT,f.subarray(_.offset,_.offset+_.count)),_.count=-1),u.onUploadCallback()}function c(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let u=n.get(h);u&&(i.deleteBuffer(u.buffer),n.delete(h))}function l(h,u){if(h.isGLBufferAttribute){let f=n.get(h);(!f||f.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let g=n.get(h);if(g===void 0)n.set(h,s(h,u));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,h,u),g.version=h.version}}return{get:c,remove:a,update:l}}var Dr=class i extends wn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,c=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,u=l+1,g=t/a,f=e/l,_=[],T=[],w=[],y=[];for(let p=0;p<u;p++){let L=p*f-c;for(let E=0;E<h;E++){let N=E*g-r;T.push(N,-L,0),w.push(0,0,1),y.push(E/a),y.push(1-p/l)}}for(let p=0;p<l;p++)for(let L=0;L<a;L++){let E=L+h*p,N=L+h*(p+1),W=L+1+h*(p+1),k=L+1+h*p;_.push(E,N,k),_.push(N,W,k)}this.setIndex(_),this.setAttribute("position",new Fe(T,3)),this.setAttribute("normal",new Fe(w,3)),this.setAttribute("uv",new Fe(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jd=`#ifdef USE_ALPHAHASH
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
#endif`,Qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ep=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ip=`#ifdef USE_AOMAP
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
#endif`,sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rp=`#ifdef USE_BATCHING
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
#endif`,ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hp=`#ifdef USE_IRIDESCENCE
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
#endif`,fp=`#ifdef USE_BUMPMAP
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
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,vp=`#define PI 3.141592653589793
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
} // validated`,Mp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bp=`vec3 transformedNormal = objectNormal;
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
#endif`,Sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rp=`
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
}`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zp=`#ifdef USE_GRADIENTMAP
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
}`,Bp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vp=`uniform bool receiveShadow;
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
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zp=`PhysicalMaterial material;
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
#endif`,Jp=`struct PhysicalMaterial {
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
}`,Kp=`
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
#endif`,jp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,i0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,s0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o0=`#if defined( USE_POINTS_UV )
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
#endif`,c0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f0=`#ifdef USE_MORPHNORMALS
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
#endif`,u0=`#ifdef USE_MORPHTARGETS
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
#endif`,d0=`#ifdef USE_MORPHTARGETS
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
#endif`,p0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,y0=`#ifdef USE_NORMALMAP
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
#endif`,v0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N0=`float getShadowMask() {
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
}`,O0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F0=`#ifdef USE_SKINNING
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
#endif`,z0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,k0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#ifdef USE_TRANSMISSION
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,J0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K0=`uniform sampler2D t2D;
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nm=`#include <common>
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
}`,im=`#if DEPTH_PACKING == 3200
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
}`,sm=`#define DISTANCE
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
}`,rm=`#define DISTANCE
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,om=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`uniform float scale;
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
}`,hm=`#include <common>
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#define MATCAP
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
}`,mm=`#define MATCAP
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
}`,gm=`#define NORMAL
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
}`,xm=`#define NORMAL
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
}`,_m=`#define PHONG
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
}`,ym=`#define PHONG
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
}`,vm=`#define STANDARD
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
}`,Mm=`#define STANDARD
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
}`,Sm=`#define TOON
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,Am=`uniform vec3 color;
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
}`,Rm=`uniform float rotation;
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
}`,fe={alphahash_fragment:Kd,alphahash_pars_fragment:jd,alphamap_fragment:Qd,alphamap_pars_fragment:tp,alphatest_fragment:ep,alphatest_pars_fragment:np,aomap_fragment:ip,aomap_pars_fragment:sp,batching_pars_vertex:rp,batching_vertex:ap,begin_vertex:op,beginnormal_vertex:cp,bsdfs:lp,iridescence_fragment:hp,bumpmap_pars_fragment:fp,clipping_planes_fragment:up,clipping_planes_pars_fragment:dp,clipping_planes_pars_vertex:pp,clipping_planes_vertex:mp,color_fragment:gp,color_pars_fragment:xp,color_pars_vertex:_p,color_vertex:yp,common:vp,cube_uv_reflection_fragment:Mp,defaultnormal_vertex:bp,displacementmap_pars_vertex:Sp,displacementmap_vertex:wp,emissivemap_fragment:Tp,emissivemap_pars_fragment:Ep,colorspace_fragment:Ap,colorspace_pars_fragment:Rp,envmap_fragment:Cp,envmap_common_pars_fragment:Pp,envmap_pars_fragment:Ip,envmap_pars_vertex:Lp,envmap_physical_pars_fragment:Wp,envmap_vertex:Dp,fog_vertex:Up,fog_pars_vertex:Np,fog_fragment:Op,fog_pars_fragment:Fp,gradientmap_pars_fragment:zp,lightmap_fragment:Bp,lightmap_pars_fragment:kp,lights_lambert_fragment:Gp,lights_lambert_pars_fragment:Hp,lights_pars_begin:Vp,lights_toon_fragment:Xp,lights_toon_pars_fragment:qp,lights_phong_fragment:Yp,lights_phong_pars_fragment:$p,lights_physical_fragment:Zp,lights_physical_pars_fragment:Jp,lights_fragment_begin:Kp,lights_fragment_maps:jp,lights_fragment_end:Qp,logdepthbuf_fragment:t0,logdepthbuf_pars_fragment:e0,logdepthbuf_pars_vertex:n0,logdepthbuf_vertex:i0,map_fragment:s0,map_pars_fragment:r0,map_particle_fragment:a0,map_particle_pars_fragment:o0,metalnessmap_fragment:c0,metalnessmap_pars_fragment:l0,morphcolor_vertex:h0,morphnormal_vertex:f0,morphtarget_pars_vertex:u0,morphtarget_vertex:d0,normal_fragment_begin:p0,normal_fragment_maps:m0,normal_pars_fragment:g0,normal_pars_vertex:x0,normal_vertex:_0,normalmap_pars_fragment:y0,clearcoat_normal_fragment_begin:v0,clearcoat_normal_fragment_maps:M0,clearcoat_pars_fragment:b0,iridescence_pars_fragment:S0,opaque_fragment:w0,packing:T0,premultiplied_alpha_fragment:E0,project_vertex:A0,dithering_fragment:R0,dithering_pars_fragment:C0,roughnessmap_fragment:P0,roughnessmap_pars_fragment:I0,shadowmap_pars_fragment:L0,shadowmap_pars_vertex:D0,shadowmap_vertex:U0,shadowmask_pars_fragment:N0,skinbase_vertex:O0,skinning_pars_vertex:F0,skinning_vertex:z0,skinnormal_vertex:B0,specularmap_fragment:k0,specularmap_pars_fragment:G0,tonemapping_fragment:H0,tonemapping_pars_fragment:V0,transmission_fragment:W0,transmission_pars_fragment:X0,uv_pars_fragment:q0,uv_pars_vertex:Y0,uv_vertex:$0,worldpos_vertex:Z0,background_vert:J0,background_frag:K0,backgroundCube_vert:j0,backgroundCube_frag:Q0,cube_vert:tm,cube_frag:em,depth_vert:nm,depth_frag:im,distanceRGBA_vert:sm,distanceRGBA_frag:rm,equirect_vert:am,equirect_frag:om,linedashed_vert:cm,linedashed_frag:lm,meshbasic_vert:hm,meshbasic_frag:fm,meshlambert_vert:um,meshlambert_frag:dm,meshmatcap_vert:pm,meshmatcap_frag:mm,meshnormal_vert:gm,meshnormal_frag:xm,meshphong_vert:_m,meshphong_frag:ym,meshphysical_vert:vm,meshphysical_frag:Mm,meshtoon_vert:bm,meshtoon_frag:Sm,points_vert:wm,points_frag:Tm,shadow_vert:Em,shadow_frag:Am,sprite_vert:Rm,sprite_frag:Cm},Rt={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},ei={basic:{uniforms:mn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:mn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new me(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:mn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:mn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:mn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new me(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:mn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:mn([Rt.points,Rt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:mn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:mn([Rt.common,Rt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:mn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:mn([Rt.sprite,Rt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:mn([Rt.common,Rt.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:mn([Rt.lights,Rt.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};ei.physical={uniforms:mn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Na={r:0,b:0,g:0};function Pm(i,t,e,n,s,r,c){let a=new me(0),l=r===!0?0:1,h,u,g=null,f=0,_=null;function T(y,p){let L=!1,E=p.isScene===!0?p.background:null;E&&E.isTexture&&(E=(p.backgroundBlurriness>0?e:t).get(E)),E===null?w(a,l):E&&E.isColor&&(w(E,1),L=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,c):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,c),(i.autoClear||L)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),E&&(E.isCubeTexture||E.mapping===ho)?(u===void 0&&(u=new Ge(new fs(1,1,1),new vi({name:"BackgroundCubeMaterial",uniforms:nr(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(W,k,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.toneMapped=Re.getTransfer(E.colorSpace)!==Oe,(g!==E||f!==E.version||_!==i.toneMapping)&&(u.material.needsUpdate=!0,g=E,f=E.version,_=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(h===void 0&&(h=new Ge(new Dr(2,2),new vi({name:"BackgroundMaterial",uniforms:nr(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=E,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=Re.getTransfer(E.colorSpace)!==Oe,E.matrixAutoUpdate===!0&&E.updateMatrix(),h.material.uniforms.uvTransform.value.copy(E.matrix),(g!==E||f!==E.version||_!==i.toneMapping)&&(h.material.needsUpdate=!0,g=E,f=E.version,_=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function w(y,p){y.getRGB(Na,Df(i)),n.buffers.color.setClear(Na.r,Na.g,Na.b,p,c)}return{getClearColor:function(){return a},setClearColor:function(y,p=1){a.set(y),l=p,w(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,w(a,l)},render:T}}function Im(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),c=n.isWebGL2||r!==null,a={},l=y(null),h=l,u=!1;function g(B,X,I,J,ht){let nt=!1;if(c){let V=w(J,I,X);h!==V&&(h=V,_(h.object)),nt=p(B,J,I,ht),nt&&L(B,J,I,ht)}else{let V=X.wireframe===!0;(h.geometry!==J.id||h.program!==I.id||h.wireframe!==V)&&(h.geometry=J.id,h.program=I.id,h.wireframe=V,nt=!0)}ht!==null&&e.update(ht,i.ELEMENT_ARRAY_BUFFER),(nt||u)&&(u=!1,et(B,X,I,J),ht!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ht).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function _(B){return n.isWebGL2?i.bindVertexArray(B):r.bindVertexArrayOES(B)}function T(B){return n.isWebGL2?i.deleteVertexArray(B):r.deleteVertexArrayOES(B)}function w(B,X,I){let J=I.wireframe===!0,ht=a[B.id];ht===void 0&&(ht={},a[B.id]=ht);let nt=ht[X.id];nt===void 0&&(nt={},ht[X.id]=nt);let V=nt[J];return V===void 0&&(V=y(f()),nt[J]=V),V}function y(B){let X=[],I=[],J=[];for(let ht=0;ht<s;ht++)X[ht]=0,I[ht]=0,J[ht]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:I,attributeDivisors:J,object:B,attributes:{},index:null}}function p(B,X,I,J){let ht=h.attributes,nt=X.attributes,V=0,ut=I.getAttributes();for(let bt in ut)if(ut[bt].location>=0){let pt=ht[bt],St=nt[bt];if(St===void 0&&(bt==="instanceMatrix"&&B.instanceMatrix&&(St=B.instanceMatrix),bt==="instanceColor"&&B.instanceColor&&(St=B.instanceColor)),pt===void 0||pt.attribute!==St||St&&pt.data!==St.data)return!0;V++}return h.attributesNum!==V||h.index!==J}function L(B,X,I,J){let ht={},nt=X.attributes,V=0,ut=I.getAttributes();for(let bt in ut)if(ut[bt].location>=0){let pt=nt[bt];pt===void 0&&(bt==="instanceMatrix"&&B.instanceMatrix&&(pt=B.instanceMatrix),bt==="instanceColor"&&B.instanceColor&&(pt=B.instanceColor));let St={};St.attribute=pt,pt&&pt.data&&(St.data=pt.data),ht[bt]=St,V++}h.attributes=ht,h.attributesNum=V,h.index=J}function E(){let B=h.newAttributes;for(let X=0,I=B.length;X<I;X++)B[X]=0}function N(B){W(B,0)}function W(B,X){let I=h.newAttributes,J=h.enabledAttributes,ht=h.attributeDivisors;I[B]=1,J[B]===0&&(i.enableVertexAttribArray(B),J[B]=1),ht[B]!==X&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](B,X),ht[B]=X)}function k(){let B=h.newAttributes,X=h.enabledAttributes;for(let I=0,J=X.length;I<J;I++)X[I]!==B[I]&&(i.disableVertexAttribArray(I),X[I]=0)}function D(B,X,I,J,ht,nt,V){V===!0?i.vertexAttribIPointer(B,X,I,ht,nt):i.vertexAttribPointer(B,X,I,J,ht,nt)}function et(B,X,I,J){if(n.isWebGL2===!1&&(B.isInstancedMesh||J.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;E();let ht=J.attributes,nt=I.getAttributes(),V=X.defaultAttributeValues;for(let ut in nt){let bt=nt[ut];if(bt.location>=0){let tt=ht[ut];if(tt===void 0&&(ut==="instanceMatrix"&&B.instanceMatrix&&(tt=B.instanceMatrix),ut==="instanceColor"&&B.instanceColor&&(tt=B.instanceColor)),tt!==void 0){let pt=tt.normalized,St=tt.itemSize,It=e.get(tt);if(It===void 0)continue;let zt=It.buffer,ne=It.type,ie=It.bytesPerElement,Kt=n.isWebGL2===!0&&(ne===i.INT||ne===i.UNSIGNED_INT||tt.gpuType===Mf);if(tt.isInterleavedBufferAttribute){let xe=tt.data,ot=xe.stride,nn=tt.offset;if(xe.isInstancedInterleavedBuffer){for(let $t=0;$t<bt.locationSize;$t++)W(bt.location+$t,xe.meshPerAttribute);B.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let $t=0;$t<bt.locationSize;$t++)N(bt.location+$t);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let $t=0;$t<bt.locationSize;$t++)D(bt.location+$t,St/bt.locationSize,ne,pt,ot*ie,(nn+St/bt.locationSize*$t)*ie,Kt)}else{if(tt.isInstancedBufferAttribute){for(let xe=0;xe<bt.locationSize;xe++)W(bt.location+xe,tt.meshPerAttribute);B.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let xe=0;xe<bt.locationSize;xe++)N(bt.location+xe);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let xe=0;xe<bt.locationSize;xe++)D(bt.location+xe,St/bt.locationSize,ne,pt,St*ie,St/bt.locationSize*xe*ie,Kt)}}else if(V!==void 0){let pt=V[ut];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(bt.location,pt);break;case 3:i.vertexAttrib3fv(bt.location,pt);break;case 4:i.vertexAttrib4fv(bt.location,pt);break;default:i.vertexAttrib1fv(bt.location,pt)}}}}k()}function A(){Y();for(let B in a){let X=a[B];for(let I in X){let J=X[I];for(let ht in J)T(J[ht].object),delete J[ht];delete X[I]}delete a[B]}}function P(B){if(a[B.id]===void 0)return;let X=a[B.id];for(let I in X){let J=X[I];for(let ht in J)T(J[ht].object),delete J[ht];delete X[I]}delete a[B.id]}function O(B){for(let X in a){let I=a[X];if(I[B.id]===void 0)continue;let J=I[B.id];for(let ht in J)T(J[ht].object),delete J[ht];delete I[B.id]}}function Y(){$(),u=!0,h!==l&&(h=l,_(h.object))}function $(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:g,reset:Y,resetDefaultState:$,dispose:A,releaseStatesOfGeometry:P,releaseStatesOfProgram:O,initAttributes:E,enableAttribute:N,disableUnusedAttributes:k}}function Lm(i,t,e,n){let s=n.isWebGL2,r;function c(u){r=u}function a(u,g){i.drawArrays(r,u,g),e.update(g,r,1)}function l(u,g,f){if(f===0)return;let _,T;if(s)_=i,T="drawArraysInstanced";else if(_=t.get("ANGLE_instanced_arrays"),T="drawArraysInstancedANGLE",_===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}_[T](r,u,g,f),e.update(g,r,f)}function h(u,g,f){if(f===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let T=0;T<f;T++)this.render(u[T],g[T]);else{_.multiDrawArraysWEBGL(r,u,0,g,0,f);let T=0;for(let w=0;w<f;w++)T+=g[w];e.update(T,r,1)}}this.setMode=c,this.render=a,this.renderInstances=l,this.renderMultiDraw=h}function Dm(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let h=c||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),T=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),w=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),L=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=f>0,N=c||t.has("OES_texture_float"),W=E&&N,k=c?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:c,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:g,maxVertexTextures:f,maxTextureSize:_,maxCubemapSize:T,maxAttributes:w,maxVertexUniforms:y,maxVaryings:p,maxFragmentUniforms:L,vertexTextures:E,floatFragmentTextures:N,floatVertexTextures:W,maxSamples:k}}function Um(i){let t=this,e=null,n=0,s=!1,r=!1,c=new pi,a=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,f){let _=g.length!==0||f||n!==0||s;return s=f,n=g.length,_},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,f){e=u(g,f,0)},this.setState=function(g,f,_){let T=g.clippingPlanes,w=g.clipIntersection,y=g.clipShadows,p=i.get(g);if(!s||T===null||T.length===0||r&&!y)r?u(null):h();else{let L=r?0:n,E=L*4,N=p.clippingState||null;l.value=N,N=u(T,f,E,_);for(let W=0;W!==E;++W)N[W]=e[W];p.clippingState=N,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=L}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(g,f,_,T){let w=g!==null?g.length:0,y=null;if(w!==0){if(y=l.value,T!==!0||y===null){let p=_+w*4,L=f.matrixWorldInverse;a.getNormalMatrix(L),(y===null||y.length<p)&&(y=new Float32Array(p));for(let E=0,N=_;E!==w;++E,N+=4)c.copy(g[E]).applyMatrix4(L,a),c.normal.toArray(y,N),y[N+3]=c.constant}l.value=y,l.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,y}}function Nm(i){let t=new WeakMap;function e(c,a){return a===Ec?c.mapping=js:a===Ac&&(c.mapping=Qs),c}function n(c){if(c&&c.isTexture){let a=c.mapping;if(a===Ec||a===Ac)if(t.has(c)){let l=t.get(c).texture;return e(l,c.mapping)}else{let l=c.image;if(l&&l.height>0){let h=new Fc(l.height/2);return h.fromEquirectangularTexture(i,c),t.set(c,h),c.addEventListener("dispose",s),e(h.texture,c.mapping)}else return null}}return c}function s(c){let a=c.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var eo=class extends Qa{constructor(t=-1,e=1,n=1,s=-1,r=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=c,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,c=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,c=r+h*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,c,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ys=4,Yh=[.125,.215,.35,.446,.526,.582],rs=20,_c=new eo,$h=new me,yc=null,vc=0,Mc=0,is=(1+Math.sqrt(5))/2,Ws=1/is,Zh=[new j(1,1,1),new j(-1,1,1),new j(1,1,-1),new j(-1,1,-1),new j(0,is,Ws),new j(0,is,-Ws),new j(Ws,0,is),new j(-Ws,0,is),new j(is,Ws,0),new j(-is,Ws,0)],no=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){yc=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yc,vc,Mc),t.scissorTest=!1,Oa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===js||t.mapping===Qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yc=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:Ir,format:Yn,colorSpace:gi,depthBuffer:!1},s=Jh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Om(r)),this._blurMaterial=Fm(r,t,e)}return s}_compileMaterial(t){let e=new Ge(this._lodPlanes[0],t);this._renderer.compile(e,_c)}_sceneToCubeUV(t,e,n,s){let a=new xn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,g=u.autoClear,f=u.toneMapping;u.getClearColor($h),u.toneMapping=Oi,u.autoClear=!1;let _=new yi({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),T=new Ge(new fs,_),w=!1,y=t.background;y?y.isColor&&(_.color.copy(y),t.background=null,w=!0):(_.color.copy($h),w=!0);for(let p=0;p<6;p++){let L=p%3;L===0?(a.up.set(0,l[p],0),a.lookAt(h[p],0,0)):L===1?(a.up.set(0,0,l[p]),a.lookAt(0,h[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,h[p]));let E=this._cubeSize;Oa(s,L*E,p>2?E:0,E,E),u.setRenderTarget(s),w&&u.render(T,a),u.render(t,a)}T.geometry.dispose(),T.material.dispose(),u.toneMapping=f,u.autoClear=g,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===js||t.mapping===Qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kh());let r=s?this._cubemapMaterial:this._equirectMaterial,c=new Ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Oa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(c,_c)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),c=Zh[(s-1)%Zh.length];this._blur(t,s-1,s,r,c)}e.autoClear=n}_blur(t,e,n,s,r){let c=this._pingPongRenderTarget;this._halfBlur(t,c,e,n,s,"latitudinal",r),this._halfBlur(c,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,c,a){let l=this._renderer,h=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,g=new Ge(this._lodPlanes[s],h),f=h.uniforms,_=this._sizeLods[n]-1,T=isFinite(r)?Math.PI/(2*_):2*Math.PI/(2*rs-1),w=r/T,y=isFinite(r)?1+Math.floor(u*w):rs;y>rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${rs}`);let p=[],L=0;for(let D=0;D<rs;++D){let et=D/w,A=Math.exp(-et*et/2);p.push(A),D===0?L+=A:D<y&&(L+=2*A)}for(let D=0;D<p.length;D++)p[D]=p[D]/L;f.envMap.value=t.texture,f.samples.value=y,f.weights.value=p,f.latitudinal.value=c==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:E}=this;f.dTheta.value=T,f.mipInt.value=E-n;let N=this._sizeLods[s],W=3*N*(s>E-Ys?s-E+Ys:0),k=4*(this._cubeSize-N);Oa(e,W,k,3*N,2*N),l.setRenderTarget(e),l.render(g,_c)}};function Om(i){let t=[],e=[],n=[],s=i,r=i-Ys+1+Yh.length;for(let c=0;c<r;c++){let a=Math.pow(2,s);e.push(a);let l=1/a;c>i-Ys?l=Yh[c-i+Ys-1]:c===0&&(l=0),n.push(l);let h=1/(a-2),u=-h,g=1+h,f=[u,u,g,u,g,g,u,u,g,g,u,g],_=6,T=6,w=3,y=2,p=1,L=new Float32Array(w*T*_),E=new Float32Array(y*T*_),N=new Float32Array(p*T*_);for(let k=0;k<_;k++){let D=k%3*2/3-1,et=k>2?0:-1,A=[D,et,0,D+2/3,et,0,D+2/3,et+1,0,D,et,0,D+2/3,et+1,0,D,et+1,0];L.set(A,w*T*k),E.set(f,y*T*k);let P=[k,k,k,k,k,k];N.set(P,p*T*k)}let W=new wn;W.setAttribute("position",new on(L,w)),W.setAttribute("uv",new on(E,y)),W.setAttribute("faceIndex",new on(N,p)),t.push(W),s>Ys&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jh(i,t,e){let n=new xi(i,t,e);return n.texture.mapping=ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Fm(i,t,e){let n=new Float32Array(rs),s=new j(0,1,0);return new vi({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ul(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Kh(){return new vi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ul(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function jh(){return new vi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function ul(){return`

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
	`}function zm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,h=l===Ec||l===Ac,u=l===js||l===Qs;if(h||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let g=t.get(a);return e===null&&(e=new no(i)),g=h?e.fromEquirectangular(a,g):e.fromCubemap(a,g),t.set(a,g),g.texture}else{if(t.has(a))return t.get(a).texture;{let g=a.image;if(h&&g&&g.height>0||u&&g&&s(g)){e===null&&(e=new no(i));let f=h?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let l=0,h=6;for(let u=0;u<h;u++)a[u]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function c(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:c}}function Bm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function km(i,t,e,n){let s={},r=new WeakMap;function c(g){let f=g.target;f.index!==null&&t.remove(f.index);for(let T in f.attributes)t.remove(f.attributes[T]);for(let T in f.morphAttributes){let w=f.morphAttributes[T];for(let y=0,p=w.length;y<p;y++)t.remove(w[y])}f.removeEventListener("dispose",c),delete s[f.id];let _=r.get(f);_&&(t.remove(_),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(g,f){return s[f.id]===!0||(f.addEventListener("dispose",c),s[f.id]=!0,e.memory.geometries++),f}function l(g){let f=g.attributes;for(let T in f)t.update(f[T],i.ARRAY_BUFFER);let _=g.morphAttributes;for(let T in _){let w=_[T];for(let y=0,p=w.length;y<p;y++)t.update(w[y],i.ARRAY_BUFFER)}}function h(g){let f=[],_=g.index,T=g.attributes.position,w=0;if(_!==null){let L=_.array;w=_.version;for(let E=0,N=L.length;E<N;E+=3){let W=L[E+0],k=L[E+1],D=L[E+2];f.push(W,k,k,D,D,W)}}else if(T!==void 0){let L=T.array;w=T.version;for(let E=0,N=L.length/3-1;E<N;E+=3){let W=E+0,k=E+1,D=E+2;f.push(W,k,k,D,D,W)}}else return;let y=new(If(f)?ja:Ka)(f,1);y.version=w;let p=r.get(g);p&&t.remove(p),r.set(g,y)}function u(g){let f=r.get(g);if(f){let _=g.index;_!==null&&f.version<_.version&&h(g)}else h(g);return r.get(g)}return{get:a,update:l,getWireframeAttribute:u}}function Gm(i,t,e,n){let s=n.isWebGL2,r;function c(_){r=_}let a,l;function h(_){a=_.type,l=_.bytesPerElement}function u(_,T){i.drawElements(r,T,a,_*l),e.update(T,r,1)}function g(_,T,w){if(w===0)return;let y,p;if(s)y=i,p="drawElementsInstanced";else if(y=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",y===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}y[p](r,T,a,_*l,w),e.update(T,r,w)}function f(_,T,w){if(w===0)return;let y=t.get("WEBGL_multi_draw");if(y===null)for(let p=0;p<w;p++)this.render(_[p]/l,T[p]);else{y.multiDrawElementsWEBGL(r,T,0,a,_,0,w);let p=0;for(let L=0;L<w;L++)p+=T[L];e.update(p,r,1)}}this.setMode=c,this.setIndex=h,this.render=u,this.renderInstances=g,this.renderMultiDraw=f}function Hm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,c,a){switch(e.calls++,c){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Vm(i,t){return i[0]-t[0]}function Wm(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Xm(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,c=new en,a=[];for(let h=0;h<8;h++)a[h]=[h,0];function l(h,u,g){let f=h.morphTargetInfluences;if(t.isWebGL2===!0){let _=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,T=_!==void 0?_.length:0,w=r.get(u);if(w===void 0||w.count!==T){let B=function(){Y.dispose(),r.delete(u),u.removeEventListener("dispose",B)};w!==void 0&&w.texture.dispose();let L=u.morphAttributes.position!==void 0,E=u.morphAttributes.normal!==void 0,N=u.morphAttributes.color!==void 0,W=u.morphAttributes.position||[],k=u.morphAttributes.normal||[],D=u.morphAttributes.color||[],et=0;L===!0&&(et=1),E===!0&&(et=2),N===!0&&(et=3);let A=u.attributes.position.count*et,P=1;A>t.maxTextureSize&&(P=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let O=new Float32Array(A*P*4*T),Y=new Za(O,A,P,T);Y.type=Ui,Y.needsUpdate=!0;let $=et*4;for(let X=0;X<T;X++){let I=W[X],J=k[X],ht=D[X],nt=A*P*4*X;for(let V=0;V<I.count;V++){let ut=V*$;L===!0&&(c.fromBufferAttribute(I,V),O[nt+ut+0]=c.x,O[nt+ut+1]=c.y,O[nt+ut+2]=c.z,O[nt+ut+3]=0),E===!0&&(c.fromBufferAttribute(J,V),O[nt+ut+4]=c.x,O[nt+ut+5]=c.y,O[nt+ut+6]=c.z,O[nt+ut+7]=0),N===!0&&(c.fromBufferAttribute(ht,V),O[nt+ut+8]=c.x,O[nt+ut+9]=c.y,O[nt+ut+10]=c.z,O[nt+ut+11]=ht.itemSize===4?c.w:1)}}w={count:T,texture:Y,size:new ge(A,P)},r.set(u,w),u.addEventListener("dispose",B)}let y=0;for(let L=0;L<f.length;L++)y+=f[L];let p=u.morphTargetsRelative?1:1-y;g.getUniforms().setValue(i,"morphTargetBaseInfluence",p),g.getUniforms().setValue(i,"morphTargetInfluences",f),g.getUniforms().setValue(i,"morphTargetsTexture",w.texture,e),g.getUniforms().setValue(i,"morphTargetsTextureSize",w.size)}else{let _=f===void 0?0:f.length,T=n[u.id];if(T===void 0||T.length!==_){T=[];for(let E=0;E<_;E++)T[E]=[E,0];n[u.id]=T}for(let E=0;E<_;E++){let N=T[E];N[0]=E,N[1]=f[E]}T.sort(Wm);for(let E=0;E<8;E++)E<_&&T[E][1]?(a[E][0]=T[E][0],a[E][1]=T[E][1]):(a[E][0]=Number.MAX_SAFE_INTEGER,a[E][1]=0);a.sort(Vm);let w=u.morphAttributes.position,y=u.morphAttributes.normal,p=0;for(let E=0;E<8;E++){let N=a[E],W=N[0],k=N[1];W!==Number.MAX_SAFE_INTEGER&&k?(w&&u.getAttribute("morphTarget"+E)!==w[W]&&u.setAttribute("morphTarget"+E,w[W]),y&&u.getAttribute("morphNormal"+E)!==y[W]&&u.setAttribute("morphNormal"+E,y[W]),s[E]=k,p+=k):(w&&u.hasAttribute("morphTarget"+E)===!0&&u.deleteAttribute("morphTarget"+E),y&&u.hasAttribute("morphNormal"+E)===!0&&u.deleteAttribute("morphNormal"+E),s[E]=0)}let L=u.morphTargetsRelative?1:1-p;g.getUniforms().setValue(i,"morphTargetBaseInfluence",L),g.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function qm(i,t,e,n){let s=new WeakMap;function r(l){let h=n.render.frame,u=l.geometry,g=t.get(l,u);if(s.get(g)!==h&&(t.update(g),s.set(g,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return g}function c(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:c}}var io=class extends $n{constructor(t,e,n,s,r,c,a,l,h,u){if(u=u!==void 0?u:os,u!==os&&u!==tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===os&&(n=Di),n===void 0&&u===tr&&(n=as),super(null,s,r,c,a,l,u,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:gn,this.minFilter=l!==void 0?l:gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Nf=new $n,Of=new io(1,1);Of.compareFunction=Pf;var Ff=new Za,zf=new Uc,Bf=new to,Qh=[],tf=[],ef=new Float32Array(16),nf=new Float32Array(9),sf=new Float32Array(4);function ar(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Qh[s];if(r===void 0&&(r=new Float32Array(s),Qh[s]=r),t!==0){n.toArray(r,0);for(let c=1,a=0;c!==t;++c)a+=e,i[c].toArray(r,a)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function uo(i,t){let e=tf[t];e===void 0&&(e=new Int32Array(t),tf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ym(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function Jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function Km(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;sf.set(n),i.uniformMatrix2fv(this.addr,!1,sf),Ke(e,n)}}function jm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;nf.set(n),i.uniformMatrix3fv(this.addr,!1,nf),Ke(e,n)}}function Qm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;ef.set(n),i.uniformMatrix4fv(this.addr,!1,ef),Ke(e,n)}}function tg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function sg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function cg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Of:Nf;e.setTexture2D(t||r,s)}function lg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zf,s)}function hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Bf,s)}function fg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ff,s)}function ug(i){switch(i){case 5126:return Ym;case 35664:return $m;case 35665:return Zm;case 35666:return Jm;case 35674:return Km;case 35675:return jm;case 35676:return Qm;case 5124:case 35670:return tg;case 35667:case 35671:return eg;case 35668:case 35672:return ng;case 35669:case 35673:return ig;case 5125:return sg;case 36294:return rg;case 36295:return ag;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return hg;case 36289:case 36303:case 36311:case 36292:return fg}}function dg(i,t){i.uniform1fv(this.addr,t)}function pg(i,t){let e=ar(t,this.size,2);i.uniform2fv(this.addr,e)}function mg(i,t){let e=ar(t,this.size,3);i.uniform3fv(this.addr,e)}function gg(i,t){let e=ar(t,this.size,4);i.uniform4fv(this.addr,e)}function xg(i,t){let e=ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _g(i,t){let e=ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function yg(i,t){let e=ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function vg(i,t){i.uniform1iv(this.addr,t)}function Mg(i,t){i.uniform2iv(this.addr,t)}function bg(i,t){i.uniform3iv(this.addr,t)}function Sg(i,t){i.uniform4iv(this.addr,t)}function wg(i,t){i.uniform1uiv(this.addr,t)}function Tg(i,t){i.uniform2uiv(this.addr,t)}function Eg(i,t){i.uniform3uiv(this.addr,t)}function Ag(i,t){i.uniform4uiv(this.addr,t)}function Rg(i,t,e){let n=this.cache,s=t.length,r=uo(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let c=0;c!==s;++c)e.setTexture2D(t[c]||Nf,r[c])}function Cg(i,t,e){let n=this.cache,s=t.length,r=uo(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let c=0;c!==s;++c)e.setTexture3D(t[c]||zf,r[c])}function Pg(i,t,e){let n=this.cache,s=t.length,r=uo(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let c=0;c!==s;++c)e.setTextureCube(t[c]||Bf,r[c])}function Ig(i,t,e){let n=this.cache,s=t.length,r=uo(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let c=0;c!==s;++c)e.setTexture2DArray(t[c]||Ff,r[c])}function Lg(i){switch(i){case 5126:return dg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return xg;case 35675:return _g;case 35676:return yg;case 5124:case 35670:return vg;case 35667:case 35671:return Mg;case 35668:case 35672:return bg;case 35669:case 35673:return Sg;case 5125:return wg;case 36294:return Tg;case 36295:return Eg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Ig}}var zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ug(e.type)}},Bc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lg(e.type)}},kc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,c=s.length;r!==c;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},bc=/(\w+)(\])?(\[|\.)?/g;function rf(i,t){i.seq.push(t),i.map[t.id]=t}function Dg(i,t,e){let n=i.name,s=n.length;for(bc.lastIndex=0;;){let r=bc.exec(n),c=bc.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&c+2===s){rf(e,h===void 0?new zc(a,i,t):new Bc(a,i,t));break}else{let g=e.map[a];g===void 0&&(g=new kc(a),rf(e,g)),e=g}}}var Ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),c=t.getUniformLocation(e,r.name);Dg(r,c,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,c=e.length;r!==c;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let c=t[s];c.id in e&&n.push(c)}return n}};function af(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ug=37297,Ng=0;function Og(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let c=s;c<r;c++){let a=c+1;n.push(`${a===t?">":" "} ${a}: ${e[c]}`)}return n.join(`
`)}function Fg(i){let t=Re.getPrimaries(Re.workingColorSpace),e=Re.getPrimaries(i),n;switch(t===e?n="":t===Wa&&e===Va?n="LinearDisplayP3ToLinearSRGB":t===Va&&e===Wa&&(n="LinearSRGBToLinearDisplayP3"),i){case gi:case fo:return[n,"LinearTransferOETF"];case an:case fl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function of(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let c=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Og(i.getShaderSource(t),c)}else return s}function zg(i,t){let e=Fg(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Bg(i,t){let e;switch(t){case id:e="Linear";break;case sd:e="Reinhard";break;case rd:e="OptimizedCineon";break;case ad:e="ACESFilmic";break;case cd:e="AgX";break;case od:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function kg(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter($s).join(`
`)}function Gg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter($s).join(`
`)}function Hg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Vg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),c=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[c]={type:r.type,location:i.getAttribLocation(t,c),locationSize:a}}return e}function $s(i){return i!==""}function cf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gc(i){return i.replace(Wg,qg)}var Xg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function qg(i,t){let e=fe[t];if(e===void 0){let n=Xg.get(t);if(n!==void 0)e=fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Gc(e)}var Yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hf(i){return i.replace(Yg,$g)}function $g(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ff(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Zg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===cl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function Jg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case js:case Qs:t="ENVMAP_TYPE_CUBE";break;case ho:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Kg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Qs&&(t="ENVMAP_MODE_REFRACTION"),t}function jg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ll:t="ENVMAP_BLENDING_MULTIPLY";break;case ed:t="ENVMAP_BLENDING_MIX";break;case nd:t="ENVMAP_BLENDING_ADD";break}return t}function Qg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function t1(i,t,e,n){let s=i.getContext(),r=e.defines,c=e.vertexShader,a=e.fragmentShader,l=Zg(e),h=Jg(e),u=Kg(e),g=jg(e),f=Qg(e),_=e.isWebGL2?"":kg(e),T=Gg(e),w=Hg(r),y=s.createProgram(),p,L,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,w].filter($s).join(`
`),p.length>0&&(p+=`
`),L=[_,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,w].filter($s).join(`
`),L.length>0&&(L+=`
`)):(p=[ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,w,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),L=[_,ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,w,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+g:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?fe.tonemapping_pars_fragment:"",e.toneMapping!==Oi?Bg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,zg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($s).join(`
`)),c=Gc(c),c=cf(c,e),c=lf(c,e),a=Gc(a),a=cf(a,e),a=lf(a,e),c=hf(c),a=hf(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,p=[T,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,L=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+L);let N=E+p+c,W=E+L+a,k=af(s,s.VERTEX_SHADER,N),D=af(s,s.FRAGMENT_SHADER,W);s.attachShader(y,k),s.attachShader(y,D),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function et(Y){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(y).trim(),B=s.getShaderInfoLog(k).trim(),X=s.getShaderInfoLog(D).trim(),I=!0,J=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,k,D);else{let ht=of(s,k,"vertex"),nt=of(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Program Info Log: `+$+`
`+ht+`
`+nt)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(B===""||X==="")&&(J=!1);J&&(Y.diagnostics={runnable:I,programLog:$,vertexShader:{log:B,prefix:p},fragmentShader:{log:X,prefix:L}})}s.deleteShader(k),s.deleteShader(D),A=new Ks(s,y),P=Vg(s,y)}let A;this.getUniforms=function(){return A===void 0&&et(this),A};let P;this.getAttributes=function(){return P===void 0&&et(this),P};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(y,Ug)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ng++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=k,this.fragmentShader=D,this}var e1=0,Hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),c=this._getShaderCacheForMaterial(t);return c.has(s)===!1&&(c.add(s),s.usedTimes++),c.has(r)===!1&&(c.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vc(t),e.set(t,n)),n}},Vc=class{constructor(t){this.id=e1++,this.code=t,this.usedTimes=0}};function n1(i,t,e,n,s,r,c){let a=new Ja,l=new Hc,h=[],u=s.isWebGL2,g=s.logarithmicDepthBuffer,f=s.vertexTextures,_=s.precision,T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(A){return A===0?"uv":`uv${A}`}function y(A,P,O,Y,$){let B=Y.fog,X=$.geometry,I=A.isMeshStandardMaterial?Y.environment:null,J=(A.isMeshStandardMaterial?e:t).get(A.envMap||I),ht=J&&J.mapping===ho?J.image.height:null,nt=T[A.type];A.precision!==null&&(_=s.getMaxPrecision(A.precision),_!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",_,"instead."));let V=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ut=V!==void 0?V.length:0,bt=0;X.morphAttributes.position!==void 0&&(bt=1),X.morphAttributes.normal!==void 0&&(bt=2),X.morphAttributes.color!==void 0&&(bt=3);let tt,pt,St,It;if(nt){let sn=ei[nt];tt=sn.vertexShader,pt=sn.fragmentShader}else tt=A.vertexShader,pt=A.fragmentShader,l.update(A),St=l.getVertexShaderID(A),It=l.getFragmentShaderID(A);let zt=i.getRenderTarget(),ne=$.isInstancedMesh===!0,ie=$.isBatchedMesh===!0,Kt=!!A.map,xe=!!A.matcap,ot=!!J,nn=!!A.aoMap,$t=!!A.lightMap,ee=!!A.bumpMap,Gt=!!A.normalMap,De=!!A.displacementMap,ae=!!A.emissiveMap,F=!!A.metalnessMap,R=!!A.roughnessMap,at=A.anisotropy>0,vt=A.clearcoat>0,xt=A.iridescence>0,Mt=A.sheen>0,Ht=A.transmission>0,wt=at&&!!A.anisotropyMap,Nt=vt&&!!A.clearcoatMap,qt=vt&&!!A.clearcoatNormalMap,oe=vt&&!!A.clearcoatRoughnessMap,gt=xt&&!!A.iridescenceMap,Me=xt&&!!A.iridescenceThicknessMap,ce=Mt&&!!A.sheenColorMap,Qt=Mt&&!!A.sheenRoughnessMap,Vt=!!A.specularMap,Ut=!!A.specularColorMap,Bt=!!A.specularIntensityMap,be=Ht&&!!A.transmissionMap,ze=Ht&&!!A.thicknessMap,le=!!A.gradientMap,Et=!!A.alphaMap,q=A.alphaTest>0,Ct=!!A.alphaHash,Pt=!!A.extensions,jt=!!X.attributes.uv1,Zt=!!X.attributes.uv2,we=!!X.attributes.uv3,Te=Oi;return A.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(Te=i.toneMapping),{isWebGL2:u,shaderID:nt,shaderType:A.type,shaderName:A.name,vertexShader:tt,fragmentShader:pt,defines:A.defines,customVertexShaderID:St,customFragmentShaderID:It,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:_,batching:ie,instancing:ne,instancingColor:ne&&$.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:gi,map:Kt,matcap:xe,envMap:ot,envMapMode:ot&&J.mapping,envMapCubeUVHeight:ht,aoMap:nn,lightMap:$t,bumpMap:ee,normalMap:Gt,displacementMap:f&&De,emissiveMap:ae,normalMapObjectSpace:Gt&&A.normalMapType===vd,normalMapTangentSpace:Gt&&A.normalMapType===Cf,metalnessMap:F,roughnessMap:R,anisotropy:at,anisotropyMap:wt,clearcoat:vt,clearcoatMap:Nt,clearcoatNormalMap:qt,clearcoatRoughnessMap:oe,iridescence:xt,iridescenceMap:gt,iridescenceThicknessMap:Me,sheen:Mt,sheenColorMap:ce,sheenRoughnessMap:Qt,specularMap:Vt,specularColorMap:Ut,specularIntensityMap:Bt,transmission:Ht,transmissionMap:be,thicknessMap:ze,gradientMap:le,opaque:A.transparent===!1&&A.blending===Zs,alphaMap:Et,alphaTest:q,alphaHash:Ct,combine:A.combine,mapUv:Kt&&w(A.map.channel),aoMapUv:nn&&w(A.aoMap.channel),lightMapUv:$t&&w(A.lightMap.channel),bumpMapUv:ee&&w(A.bumpMap.channel),normalMapUv:Gt&&w(A.normalMap.channel),displacementMapUv:De&&w(A.displacementMap.channel),emissiveMapUv:ae&&w(A.emissiveMap.channel),metalnessMapUv:F&&w(A.metalnessMap.channel),roughnessMapUv:R&&w(A.roughnessMap.channel),anisotropyMapUv:wt&&w(A.anisotropyMap.channel),clearcoatMapUv:Nt&&w(A.clearcoatMap.channel),clearcoatNormalMapUv:qt&&w(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&w(A.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&w(A.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&w(A.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&w(A.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&w(A.sheenRoughnessMap.channel),specularMapUv:Vt&&w(A.specularMap.channel),specularColorMapUv:Ut&&w(A.specularColorMap.channel),specularIntensityMapUv:Bt&&w(A.specularIntensityMap.channel),transmissionMapUv:be&&w(A.transmissionMap.channel),thicknessMapUv:ze&&w(A.thicknessMap.channel),alphaMapUv:Et&&w(A.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Gt||at),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,vertexUv1s:jt,vertexUv2s:Zt,vertexUv3s:we,pointsUvs:$.isPoints===!0&&!!X.attributes.uv&&(Kt||Et),fog:!!B,useFog:A.fog===!0,fogExp2:B&&B.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:g,skinning:$.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:bt,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:Te,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Kt&&A.map.isVideoTexture===!0&&Re.getTransfer(A.map.colorSpace)===Oe,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Xn,flipSided:A.side===dn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionDerivatives:Pt&&A.extensions.derivatives===!0,extensionFragDepth:Pt&&A.extensions.fragDepth===!0,extensionDrawBuffers:Pt&&A.extensions.drawBuffers===!0,extensionShaderTextureLOD:Pt&&A.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Pt&&A.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()}}function p(A){let P=[];if(A.shaderID?P.push(A.shaderID):(P.push(A.customVertexShaderID),P.push(A.customFragmentShaderID)),A.defines!==void 0)for(let O in A.defines)P.push(O),P.push(A.defines[O]);return A.isRawShaderMaterial===!1&&(L(P,A),E(P,A),P.push(i.outputColorSpace)),P.push(A.customProgramCacheKey),P.join()}function L(A,P){A.push(P.precision),A.push(P.outputColorSpace),A.push(P.envMapMode),A.push(P.envMapCubeUVHeight),A.push(P.mapUv),A.push(P.alphaMapUv),A.push(P.lightMapUv),A.push(P.aoMapUv),A.push(P.bumpMapUv),A.push(P.normalMapUv),A.push(P.displacementMapUv),A.push(P.emissiveMapUv),A.push(P.metalnessMapUv),A.push(P.roughnessMapUv),A.push(P.anisotropyMapUv),A.push(P.clearcoatMapUv),A.push(P.clearcoatNormalMapUv),A.push(P.clearcoatRoughnessMapUv),A.push(P.iridescenceMapUv),A.push(P.iridescenceThicknessMapUv),A.push(P.sheenColorMapUv),A.push(P.sheenRoughnessMapUv),A.push(P.specularMapUv),A.push(P.specularColorMapUv),A.push(P.specularIntensityMapUv),A.push(P.transmissionMapUv),A.push(P.thicknessMapUv),A.push(P.combine),A.push(P.fogExp2),A.push(P.sizeAttenuation),A.push(P.morphTargetsCount),A.push(P.morphAttributeCount),A.push(P.numDirLights),A.push(P.numPointLights),A.push(P.numSpotLights),A.push(P.numSpotLightMaps),A.push(P.numHemiLights),A.push(P.numRectAreaLights),A.push(P.numDirLightShadows),A.push(P.numPointLightShadows),A.push(P.numSpotLightShadows),A.push(P.numSpotLightShadowsWithMaps),A.push(P.numLightProbes),A.push(P.shadowMapType),A.push(P.toneMapping),A.push(P.numClippingPlanes),A.push(P.numClipIntersection),A.push(P.depthPacking)}function E(A,P){a.disableAll(),P.isWebGL2&&a.enable(0),P.supportsVertexTextures&&a.enable(1),P.instancing&&a.enable(2),P.instancingColor&&a.enable(3),P.matcap&&a.enable(4),P.envMap&&a.enable(5),P.normalMapObjectSpace&&a.enable(6),P.normalMapTangentSpace&&a.enable(7),P.clearcoat&&a.enable(8),P.iridescence&&a.enable(9),P.alphaTest&&a.enable(10),P.vertexColors&&a.enable(11),P.vertexAlphas&&a.enable(12),P.vertexUv1s&&a.enable(13),P.vertexUv2s&&a.enable(14),P.vertexUv3s&&a.enable(15),P.vertexTangents&&a.enable(16),P.anisotropy&&a.enable(17),P.alphaHash&&a.enable(18),P.batching&&a.enable(19),A.push(a.mask),a.disableAll(),P.fog&&a.enable(0),P.useFog&&a.enable(1),P.flatShading&&a.enable(2),P.logarithmicDepthBuffer&&a.enable(3),P.skinning&&a.enable(4),P.morphTargets&&a.enable(5),P.morphNormals&&a.enable(6),P.morphColors&&a.enable(7),P.premultipliedAlpha&&a.enable(8),P.shadowMapEnabled&&a.enable(9),P.useLegacyLights&&a.enable(10),P.doubleSided&&a.enable(11),P.flipSided&&a.enable(12),P.useDepthPacking&&a.enable(13),P.dithering&&a.enable(14),P.transmission&&a.enable(15),P.sheen&&a.enable(16),P.opaque&&a.enable(17),P.pointsUvs&&a.enable(18),P.decodeVideoTexture&&a.enable(19),A.push(a.mask)}function N(A){let P=T[A.type],O;if(P){let Y=ei[P];O=Xd.clone(Y.uniforms)}else O=A.uniforms;return O}function W(A,P){let O;for(let Y=0,$=h.length;Y<$;Y++){let B=h[Y];if(B.cacheKey===P){O=B,++O.usedTimes;break}}return O===void 0&&(O=new t1(i,P,A,r),h.push(O)),O}function k(A){if(--A.usedTimes===0){let P=h.indexOf(A);h[P]=h[h.length-1],h.pop(),A.destroy()}}function D(A){l.remove(A)}function et(){l.dispose()}return{getParameters:y,getProgramCacheKey:p,getUniforms:N,acquireProgram:W,releaseProgram:k,releaseShaderCache:D,programs:h,dispose:et}}function i1(){let i=new WeakMap;function t(r){let c=i.get(r);return c===void 0&&(c={},i.set(r,c)),c}function e(r){i.delete(r)}function n(r,c,a){i.get(r)[c]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function s1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function uf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function df(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function c(g,f,_,T,w,y){let p=i[t];return p===void 0?(p={id:g.id,object:g,geometry:f,material:_,groupOrder:T,renderOrder:g.renderOrder,z:w,group:y},i[t]=p):(p.id=g.id,p.object=g,p.geometry=f,p.material=_,p.groupOrder=T,p.renderOrder=g.renderOrder,p.z=w,p.group=y),t++,p}function a(g,f,_,T,w,y){let p=c(g,f,_,T,w,y);_.transmission>0?n.push(p):_.transparent===!0?s.push(p):e.push(p)}function l(g,f,_,T,w,y){let p=c(g,f,_,T,w,y);_.transmission>0?n.unshift(p):_.transparent===!0?s.unshift(p):e.unshift(p)}function h(g,f){e.length>1&&e.sort(g||s1),n.length>1&&n.sort(f||uf),s.length>1&&s.sort(f||uf)}function u(){for(let g=t,f=i.length;g<f;g++){let _=i[g];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:h}}function r1(){let i=new WeakMap;function t(n,s){let r=i.get(n),c;return r===void 0?(c=new df,i.set(n,[c])):s>=r.length?(c=new df,r.push(c)):c=r[s],c}function e(){i=new WeakMap}return{get:t,dispose:e}}function a1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new j,color:new me};break;case"SpotLight":e={position:new j,direction:new j,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new me,groundColor:new me};break;case"RectAreaLight":e={color:new me,position:new j,halfWidth:new j,halfHeight:new j};break}return i[t.id]=e,e}}}function o1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var c1=0;function l1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function h1(i,t){let e=new a1,n=o1(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new j);let r=new j,c=new We,a=new We;function l(u,g){let f=0,_=0,T=0;for(let Y=0;Y<9;Y++)s.probe[Y].set(0,0,0);let w=0,y=0,p=0,L=0,E=0,N=0,W=0,k=0,D=0,et=0,A=0;u.sort(l1);let P=g===!0?Math.PI:1;for(let Y=0,$=u.length;Y<$;Y++){let B=u[Y],X=B.color,I=B.intensity,J=B.distance,ht=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)f+=X.r*I*P,_+=X.g*I*P,T+=X.b*I*P;else if(B.isLightProbe){for(let nt=0;nt<9;nt++)s.probe[nt].addScaledVector(B.sh.coefficients[nt],I);A++}else if(B.isDirectionalLight){let nt=e.get(B);if(nt.color.copy(B.color).multiplyScalar(B.intensity*P),B.castShadow){let V=B.shadow,ut=n.get(B);ut.shadowBias=V.bias,ut.shadowNormalBias=V.normalBias,ut.shadowRadius=V.radius,ut.shadowMapSize=V.mapSize,s.directionalShadow[w]=ut,s.directionalShadowMap[w]=ht,s.directionalShadowMatrix[w]=B.shadow.matrix,N++}s.directional[w]=nt,w++}else if(B.isSpotLight){let nt=e.get(B);nt.position.setFromMatrixPosition(B.matrixWorld),nt.color.copy(X).multiplyScalar(I*P),nt.distance=J,nt.coneCos=Math.cos(B.angle),nt.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),nt.decay=B.decay,s.spot[p]=nt;let V=B.shadow;if(B.map&&(s.spotLightMap[D]=B.map,D++,V.updateMatrices(B),B.castShadow&&et++),s.spotLightMatrix[p]=V.matrix,B.castShadow){let ut=n.get(B);ut.shadowBias=V.bias,ut.shadowNormalBias=V.normalBias,ut.shadowRadius=V.radius,ut.shadowMapSize=V.mapSize,s.spotShadow[p]=ut,s.spotShadowMap[p]=ht,k++}p++}else if(B.isRectAreaLight){let nt=e.get(B);nt.color.copy(X).multiplyScalar(I),nt.halfWidth.set(B.width*.5,0,0),nt.halfHeight.set(0,B.height*.5,0),s.rectArea[L]=nt,L++}else if(B.isPointLight){let nt=e.get(B);if(nt.color.copy(B.color).multiplyScalar(B.intensity*P),nt.distance=B.distance,nt.decay=B.decay,B.castShadow){let V=B.shadow,ut=n.get(B);ut.shadowBias=V.bias,ut.shadowNormalBias=V.normalBias,ut.shadowRadius=V.radius,ut.shadowMapSize=V.mapSize,ut.shadowCameraNear=V.camera.near,ut.shadowCameraFar=V.camera.far,s.pointShadow[y]=ut,s.pointShadowMap[y]=ht,s.pointShadowMatrix[y]=B.shadow.matrix,W++}s.point[y]=nt,y++}else if(B.isHemisphereLight){let nt=e.get(B);nt.skyColor.copy(B.color).multiplyScalar(I*P),nt.groundColor.copy(B.groundColor).multiplyScalar(I*P),s.hemi[E]=nt,E++}}L>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Rt.LTC_FLOAT_1,s.rectAreaLTC2=Rt.LTC_FLOAT_2):(s.rectAreaLTC1=Rt.LTC_HALF_1,s.rectAreaLTC2=Rt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Rt.LTC_FLOAT_1,s.rectAreaLTC2=Rt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Rt.LTC_HALF_1,s.rectAreaLTC2=Rt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=_,s.ambient[2]=T;let O=s.hash;(O.directionalLength!==w||O.pointLength!==y||O.spotLength!==p||O.rectAreaLength!==L||O.hemiLength!==E||O.numDirectionalShadows!==N||O.numPointShadows!==W||O.numSpotShadows!==k||O.numSpotMaps!==D||O.numLightProbes!==A)&&(s.directional.length=w,s.spot.length=p,s.rectArea.length=L,s.point.length=y,s.hemi.length=E,s.directionalShadow.length=N,s.directionalShadowMap.length=N,s.pointShadow.length=W,s.pointShadowMap.length=W,s.spotShadow.length=k,s.spotShadowMap.length=k,s.directionalShadowMatrix.length=N,s.pointShadowMatrix.length=W,s.spotLightMatrix.length=k+D-et,s.spotLightMap.length=D,s.numSpotLightShadowsWithMaps=et,s.numLightProbes=A,O.directionalLength=w,O.pointLength=y,O.spotLength=p,O.rectAreaLength=L,O.hemiLength=E,O.numDirectionalShadows=N,O.numPointShadows=W,O.numSpotShadows=k,O.numSpotMaps=D,O.numLightProbes=A,s.version=c1++)}function h(u,g){let f=0,_=0,T=0,w=0,y=0,p=g.matrixWorldInverse;for(let L=0,E=u.length;L<E;L++){let N=u[L];if(N.isDirectionalLight){let W=s.directional[f];W.direction.setFromMatrixPosition(N.matrixWorld),r.setFromMatrixPosition(N.target.matrixWorld),W.direction.sub(r),W.direction.transformDirection(p),f++}else if(N.isSpotLight){let W=s.spot[T];W.position.setFromMatrixPosition(N.matrixWorld),W.position.applyMatrix4(p),W.direction.setFromMatrixPosition(N.matrixWorld),r.setFromMatrixPosition(N.target.matrixWorld),W.direction.sub(r),W.direction.transformDirection(p),T++}else if(N.isRectAreaLight){let W=s.rectArea[w];W.position.setFromMatrixPosition(N.matrixWorld),W.position.applyMatrix4(p),a.identity(),c.copy(N.matrixWorld),c.premultiply(p),a.extractRotation(c),W.halfWidth.set(N.width*.5,0,0),W.halfHeight.set(0,N.height*.5,0),W.halfWidth.applyMatrix4(a),W.halfHeight.applyMatrix4(a),w++}else if(N.isPointLight){let W=s.point[_];W.position.setFromMatrixPosition(N.matrixWorld),W.position.applyMatrix4(p),_++}else if(N.isHemisphereLight){let W=s.hemi[y];W.direction.setFromMatrixPosition(N.matrixWorld),W.direction.transformDirection(p),y++}}}return{setup:l,setupView:h,state:s}}function pf(i,t){let e=new h1(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function c(g){n.push(g)}function a(g){s.push(g)}function l(g){e.setup(n,g)}function h(g){e.setupView(n,g)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:h,pushLight:c,pushShadow:a}}function f1(i,t){let e=new WeakMap;function n(r,c=0){let a=e.get(r),l;return a===void 0?(l=new pf(i,t),e.set(r,[l])):c>=a.length?(l=new pf(i,t),a.push(l)):l=a[c],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var Wc=class extends hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xc=class extends hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},u1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d1=`uniform sampler2D shadow_pass;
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
}`;function p1(i,t,e){let n=new Lr,s=new ge,r=new ge,c=new en,a=new Wc({depthPacking:yd}),l=new Xc,h={},u=e.maxTextureSize,g={[zi]:dn,[dn]:zi,[Xn]:Xn},f=new vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:u1,fragmentShader:d1}),_=f.clone();_.defines.HORIZONTAL_PASS=1;let T=new wn;T.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Ge(T,f),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yf;let p=this.type;this.render=function(k,D,et){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||k.length===0)return;let A=i.getRenderTarget(),P=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Ni),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let $=p!==di&&this.type===di,B=p===di&&this.type!==di;for(let X=0,I=k.length;X<I;X++){let J=k[X],ht=J.shadow;if(ht===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(ht.autoUpdate===!1&&ht.needsUpdate===!1)continue;s.copy(ht.mapSize);let nt=ht.getFrameExtents();if(s.multiply(nt),r.copy(ht.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/nt.x),s.x=r.x*nt.x,ht.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/nt.y),s.y=r.y*nt.y,ht.mapSize.y=r.y)),ht.map===null||$===!0||B===!0){let ut=this.type!==di?{minFilter:gn,magFilter:gn}:{};ht.map!==null&&ht.map.dispose(),ht.map=new xi(s.x,s.y,ut),ht.map.texture.name=J.name+".shadowMap",ht.camera.updateProjectionMatrix()}i.setRenderTarget(ht.map),i.clear();let V=ht.getViewportCount();for(let ut=0;ut<V;ut++){let bt=ht.getViewport(ut);c.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),Y.viewport(c),ht.updateMatrices(J,ut),n=ht.getFrustum(),N(D,et,ht.camera,J,this.type)}ht.isPointLightShadow!==!0&&this.type===di&&L(ht,et),ht.needsUpdate=!1}p=this.type,y.needsUpdate=!1,i.setRenderTarget(A,P,O)};function L(k,D){let et=t.update(w);f.defines.VSM_SAMPLES!==k.blurSamples&&(f.defines.VSM_SAMPLES=k.blurSamples,_.defines.VSM_SAMPLES=k.blurSamples,f.needsUpdate=!0,_.needsUpdate=!0),k.mapPass===null&&(k.mapPass=new xi(s.x,s.y)),f.uniforms.shadow_pass.value=k.map.texture,f.uniforms.resolution.value=k.mapSize,f.uniforms.radius.value=k.radius,i.setRenderTarget(k.mapPass),i.clear(),i.renderBufferDirect(D,null,et,f,w,null),_.uniforms.shadow_pass.value=k.mapPass.texture,_.uniforms.resolution.value=k.mapSize,_.uniforms.radius.value=k.radius,i.setRenderTarget(k.map),i.clear(),i.renderBufferDirect(D,null,et,_,w,null)}function E(k,D,et,A){let P=null,O=et.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(O!==void 0)P=O;else if(P=et.isPointLight===!0?l:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let Y=P.uuid,$=D.uuid,B=h[Y];B===void 0&&(B={},h[Y]=B);let X=B[$];X===void 0&&(X=P.clone(),B[$]=X,D.addEventListener("dispose",W)),P=X}if(P.visible=D.visible,P.wireframe=D.wireframe,A===di?P.side=D.shadowSide!==null?D.shadowSide:D.side:P.side=D.shadowSide!==null?D.shadowSide:g[D.side],P.alphaMap=D.alphaMap,P.alphaTest=D.alphaTest,P.map=D.map,P.clipShadows=D.clipShadows,P.clippingPlanes=D.clippingPlanes,P.clipIntersection=D.clipIntersection,P.displacementMap=D.displacementMap,P.displacementScale=D.displacementScale,P.displacementBias=D.displacementBias,P.wireframeLinewidth=D.wireframeLinewidth,P.linewidth=D.linewidth,et.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let Y=i.properties.get(P);Y.light=et}return P}function N(k,D,et,A,P){if(k.visible===!1)return;if(k.layers.test(D.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&P===di)&&(!k.frustumCulled||n.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,k.matrixWorld);let $=t.update(k),B=k.material;if(Array.isArray(B)){let X=$.groups;for(let I=0,J=X.length;I<J;I++){let ht=X[I],nt=B[ht.materialIndex];if(nt&&nt.visible){let V=E(k,nt,A,P);k.onBeforeShadow(i,k,D,et,$,V,ht),i.renderBufferDirect(et,null,$,V,k,ht),k.onAfterShadow(i,k,D,et,$,V,ht)}}}else if(B.visible){let X=E(k,B,A,P);k.onBeforeShadow(i,k,D,et,$,X,null),i.renderBufferDirect(et,null,$,X,k,null),k.onAfterShadow(i,k,D,et,$,X,null)}}let Y=k.children;for(let $=0,B=Y.length;$<B;$++)N(Y[$],D,et,A,P)}function W(k){k.target.removeEventListener("dispose",W);for(let et in h){let A=h[et],P=k.target.uuid;P in A&&(A[P].dispose(),delete A[P])}}}function m1(i,t,e){let n=e.isWebGL2;function s(){let q=!1,Ct=new en,Pt=null,jt=new en(0,0,0,0);return{setMask:function(Zt){Pt!==Zt&&!q&&(i.colorMask(Zt,Zt,Zt,Zt),Pt=Zt)},setLocked:function(Zt){q=Zt},setClear:function(Zt,we,Te,Ye,sn){sn===!0&&(Zt*=Ye,we*=Ye,Te*=Ye),Ct.set(Zt,we,Te,Ye),jt.equals(Ct)===!1&&(i.clearColor(Zt,we,Te,Ye),jt.copy(Ct))},reset:function(){q=!1,Pt=null,jt.set(-1,0,0,0)}}}function r(){let q=!1,Ct=null,Pt=null,jt=null;return{setTest:function(Zt){Zt?ie(i.DEPTH_TEST):Kt(i.DEPTH_TEST)},setMask:function(Zt){Ct!==Zt&&!q&&(i.depthMask(Zt),Ct=Zt)},setFunc:function(Zt){if(Pt!==Zt){switch(Zt){case $u:i.depthFunc(i.NEVER);break;case Zu:i.depthFunc(i.ALWAYS);break;case Ju:i.depthFunc(i.LESS);break;case Ba:i.depthFunc(i.LEQUAL);break;case Ku:i.depthFunc(i.EQUAL);break;case ju:i.depthFunc(i.GEQUAL);break;case Qu:i.depthFunc(i.GREATER);break;case td:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pt=Zt}},setLocked:function(Zt){q=Zt},setClear:function(Zt){jt!==Zt&&(i.clearDepth(Zt),jt=Zt)},reset:function(){q=!1,Ct=null,Pt=null,jt=null}}}function c(){let q=!1,Ct=null,Pt=null,jt=null,Zt=null,we=null,Te=null,Ye=null,sn=null;return{setTest:function(Ee){q||(Ee?ie(i.STENCIL_TEST):Kt(i.STENCIL_TEST))},setMask:function(Ee){Ct!==Ee&&!q&&(i.stencilMask(Ee),Ct=Ee)},setFunc:function(Ee,Se,Cn){(Pt!==Ee||jt!==Se||Zt!==Cn)&&(i.stencilFunc(Ee,Se,Cn),Pt=Ee,jt=Se,Zt=Cn)},setOp:function(Ee,Se,Cn){(we!==Ee||Te!==Se||Ye!==Cn)&&(i.stencilOp(Ee,Se,Cn),we=Ee,Te=Se,Ye=Cn)},setLocked:function(Ee){q=Ee},setClear:function(Ee){sn!==Ee&&(i.clearStencil(Ee),sn=Ee)},reset:function(){q=!1,Ct=null,Pt=null,jt=null,Zt=null,we=null,Te=null,Ye=null,sn=null}}}let a=new s,l=new r,h=new c,u=new WeakMap,g=new WeakMap,f={},_={},T=new WeakMap,w=[],y=null,p=!1,L=null,E=null,N=null,W=null,k=null,D=null,et=null,A=new me(0,0,0),P=0,O=!1,Y=null,$=null,B=null,X=null,I=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ht=!1,nt=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(V)[1]),ht=nt>=1):V.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),ht=nt>=2);let ut=null,bt={},tt=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),St=new en().fromArray(tt),It=new en().fromArray(pt);function zt(q,Ct,Pt,jt){let Zt=new Uint8Array(4),we=i.createTexture();i.bindTexture(q,we),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Te=0;Te<Pt;Te++)n&&(q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY)?i.texImage3D(Ct,0,i.RGBA,1,1,jt,0,i.RGBA,i.UNSIGNED_BYTE,Zt):i.texImage2D(Ct+Te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Zt);return we}let ne={};ne[i.TEXTURE_2D]=zt(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=zt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(ne[i.TEXTURE_2D_ARRAY]=zt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=zt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),h.setClear(0),ie(i.DEPTH_TEST),l.setFunc(Ba),ae(!1),F(ql),ie(i.CULL_FACE),Gt(Ni);function ie(q){f[q]!==!0&&(i.enable(q),f[q]=!0)}function Kt(q){f[q]!==!1&&(i.disable(q),f[q]=!1)}function xe(q,Ct){return _[q]!==Ct?(i.bindFramebuffer(q,Ct),_[q]=Ct,n&&(q===i.DRAW_FRAMEBUFFER&&(_[i.FRAMEBUFFER]=Ct),q===i.FRAMEBUFFER&&(_[i.DRAW_FRAMEBUFFER]=Ct)),!0):!1}function ot(q,Ct){let Pt=w,jt=!1;if(q)if(Pt=T.get(Ct),Pt===void 0&&(Pt=[],T.set(Ct,Pt)),q.isWebGLMultipleRenderTargets){let Zt=q.texture;if(Pt.length!==Zt.length||Pt[0]!==i.COLOR_ATTACHMENT0){for(let we=0,Te=Zt.length;we<Te;we++)Pt[we]=i.COLOR_ATTACHMENT0+we;Pt.length=Zt.length,jt=!0}}else Pt[0]!==i.COLOR_ATTACHMENT0&&(Pt[0]=i.COLOR_ATTACHMENT0,jt=!0);else Pt[0]!==i.BACK&&(Pt[0]=i.BACK,jt=!0);jt&&(e.isWebGL2?i.drawBuffers(Pt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Pt))}function nn(q){return y!==q?(i.useProgram(q),y=q,!0):!1}let $t={[ss]:i.FUNC_ADD,[Du]:i.FUNC_SUBTRACT,[Uu]:i.FUNC_REVERSE_SUBTRACT};if(n)$t[Jl]=i.MIN,$t[Kl]=i.MAX;else{let q=t.get("EXT_blend_minmax");q!==null&&($t[Jl]=q.MIN_EXT,$t[Kl]=q.MAX_EXT)}let ee={[Nu]:i.ZERO,[Ou]:i.ONE,[Fu]:i.SRC_COLOR,[wc]:i.SRC_ALPHA,[Vu]:i.SRC_ALPHA_SATURATE,[Gu]:i.DST_COLOR,[Bu]:i.DST_ALPHA,[zu]:i.ONE_MINUS_SRC_COLOR,[Tc]:i.ONE_MINUS_SRC_ALPHA,[Hu]:i.ONE_MINUS_DST_COLOR,[ku]:i.ONE_MINUS_DST_ALPHA,[Wu]:i.CONSTANT_COLOR,[Xu]:i.ONE_MINUS_CONSTANT_COLOR,[qu]:i.CONSTANT_ALPHA,[Yu]:i.ONE_MINUS_CONSTANT_ALPHA};function Gt(q,Ct,Pt,jt,Zt,we,Te,Ye,sn,Ee){if(q===Ni){p===!0&&(Kt(i.BLEND),p=!1);return}if(p===!1&&(ie(i.BLEND),p=!0),q!==Lu){if(q!==L||Ee!==O){if((E!==ss||k!==ss)&&(i.blendEquation(i.FUNC_ADD),E=ss,k=ss),Ee)switch(q){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yl:i.blendFunc(i.ONE,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}N=null,W=null,D=null,et=null,A.set(0,0,0),P=0,L=q,O=Ee}return}Zt=Zt||Ct,we=we||Pt,Te=Te||jt,(Ct!==E||Zt!==k)&&(i.blendEquationSeparate($t[Ct],$t[Zt]),E=Ct,k=Zt),(Pt!==N||jt!==W||we!==D||Te!==et)&&(i.blendFuncSeparate(ee[Pt],ee[jt],ee[we],ee[Te]),N=Pt,W=jt,D=we,et=Te),(Ye.equals(A)===!1||sn!==P)&&(i.blendColor(Ye.r,Ye.g,Ye.b,sn),A.copy(Ye),P=sn),L=q,O=!1}function De(q,Ct){q.side===Xn?Kt(i.CULL_FACE):ie(i.CULL_FACE);let Pt=q.side===dn;Ct&&(Pt=!Pt),ae(Pt),q.blending===Zs&&q.transparent===!1?Gt(Ni):Gt(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),l.setFunc(q.depthFunc),l.setTest(q.depthTest),l.setMask(q.depthWrite),a.setMask(q.colorWrite);let jt=q.stencilWrite;h.setTest(jt),jt&&(h.setMask(q.stencilWriteMask),h.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),h.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),at(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):Kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(q){Y!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),Y=q)}function F(q){q!==Pu?(ie(i.CULL_FACE),q!==$&&(q===ql?i.cullFace(i.BACK):q===Iu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Kt(i.CULL_FACE),$=q}function R(q){q!==B&&(ht&&i.lineWidth(q),B=q)}function at(q,Ct,Pt){q?(ie(i.POLYGON_OFFSET_FILL),(X!==Ct||I!==Pt)&&(i.polygonOffset(Ct,Pt),X=Ct,I=Pt)):Kt(i.POLYGON_OFFSET_FILL)}function vt(q){q?ie(i.SCISSOR_TEST):Kt(i.SCISSOR_TEST)}function xt(q){q===void 0&&(q=i.TEXTURE0+J-1),ut!==q&&(i.activeTexture(q),ut=q)}function Mt(q,Ct,Pt){Pt===void 0&&(ut===null?Pt=i.TEXTURE0+J-1:Pt=ut);let jt=bt[Pt];jt===void 0&&(jt={type:void 0,texture:void 0},bt[Pt]=jt),(jt.type!==q||jt.texture!==Ct)&&(ut!==Pt&&(i.activeTexture(Pt),ut=Pt),i.bindTexture(q,Ct||ne[q]),jt.type=q,jt.texture=Ct)}function Ht(){let q=bt[ut];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function wt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function qt(){try{i.texSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function oe(){try{i.texSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function gt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Me(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ce(){try{i.texStorage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Qt(){try{i.texStorage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Vt(){try{i.texImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ut(){try{i.texImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Bt(q){St.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),St.copy(q))}function be(q){It.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),It.copy(q))}function ze(q,Ct){let Pt=g.get(Ct);Pt===void 0&&(Pt=new WeakMap,g.set(Ct,Pt));let jt=Pt.get(q);jt===void 0&&(jt=i.getUniformBlockIndex(Ct,q.name),Pt.set(q,jt))}function le(q,Ct){let jt=g.get(Ct).get(q);u.get(Ct)!==jt&&(i.uniformBlockBinding(Ct,jt,q.__bindingPointIndex),u.set(Ct,jt))}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},ut=null,bt={},_={},T=new WeakMap,w=[],y=null,p=!1,L=null,E=null,N=null,W=null,k=null,D=null,et=null,A=new me(0,0,0),P=0,O=!1,Y=null,$=null,B=null,X=null,I=null,St.set(0,0,i.canvas.width,i.canvas.height),It.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),h.reset()}return{buffers:{color:a,depth:l,stencil:h},enable:ie,disable:Kt,bindFramebuffer:xe,drawBuffers:ot,useProgram:nn,setBlending:Gt,setMaterial:De,setFlipSided:ae,setCullFace:F,setLineWidth:R,setPolygonOffset:at,setScissorTest:vt,activeTexture:xt,bindTexture:Mt,unbindTexture:Ht,compressedTexImage2D:wt,compressedTexImage3D:Nt,texImage2D:Vt,texImage3D:Ut,updateUBOMapping:ze,uniformBlockBinding:le,texStorage2D:ce,texStorage3D:Qt,texSubImage2D:qt,texSubImage3D:oe,compressedTexSubImage2D:gt,compressedTexSubImage3D:Me,scissor:Bt,viewport:be,reset:Et}}function g1(i,t,e,n,s,r,c){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,g,f=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(F,R){return _?new OffscreenCanvas(F,R):qa("canvas")}function w(F,R,at,vt){let xt=1;if((F.width>vt||F.height>vt)&&(xt=vt/Math.max(F.width,F.height)),xt<1||R===!0)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap){let Mt=R?Lc:Math.floor,Ht=Mt(xt*F.width),wt=Mt(xt*F.height);g===void 0&&(g=T(Ht,wt));let Nt=at?T(Ht,wt):g;return Nt.width=Ht,Nt.height=wt,Nt.getContext("2d").drawImage(F,0,0,Ht,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+F.width+"x"+F.height+") to ("+Ht+"x"+wt+")."),Nt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+F.width+"x"+F.height+")."),F;return F}function y(F){return Ph(F.width)&&Ph(F.height)}function p(F){return a?!1:F.wrapS!==qn||F.wrapT!==qn||F.minFilter!==gn&&F.minFilter!==Fn}function L(F,R){return F.generateMipmaps&&R&&F.minFilter!==gn&&F.minFilter!==Fn}function E(F){i.generateMipmap(F)}function N(F,R,at,vt,xt=!1){if(a===!1)return R;if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Mt=R;if(R===i.RED&&(at===i.FLOAT&&(Mt=i.R32F),at===i.HALF_FLOAT&&(Mt=i.R16F),at===i.UNSIGNED_BYTE&&(Mt=i.R8)),R===i.RED_INTEGER&&(at===i.UNSIGNED_BYTE&&(Mt=i.R8UI),at===i.UNSIGNED_SHORT&&(Mt=i.R16UI),at===i.UNSIGNED_INT&&(Mt=i.R32UI),at===i.BYTE&&(Mt=i.R8I),at===i.SHORT&&(Mt=i.R16I),at===i.INT&&(Mt=i.R32I)),R===i.RG&&(at===i.FLOAT&&(Mt=i.RG32F),at===i.HALF_FLOAT&&(Mt=i.RG16F),at===i.UNSIGNED_BYTE&&(Mt=i.RG8)),R===i.RGBA){let Ht=xt?Ha:Re.getTransfer(vt);at===i.FLOAT&&(Mt=i.RGBA32F),at===i.HALF_FLOAT&&(Mt=i.RGBA16F),at===i.UNSIGNED_BYTE&&(Mt=Ht===Oe?i.SRGB8_ALPHA8:i.RGBA8),at===i.UNSIGNED_SHORT_4_4_4_4&&(Mt=i.RGBA4),at===i.UNSIGNED_SHORT_5_5_5_1&&(Mt=i.RGB5_A1)}return(Mt===i.R16F||Mt===i.R32F||Mt===i.RG16F||Mt===i.RG32F||Mt===i.RGBA16F||Mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Mt}function W(F,R,at){return L(F,at)===!0||F.isFramebufferTexture&&F.minFilter!==gn&&F.minFilter!==Fn?Math.log2(Math.max(R.width,R.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?R.mipmaps.length:1}function k(F){return F===gn||F===jl||F===qo?i.NEAREST:i.LINEAR}function D(F){let R=F.target;R.removeEventListener("dispose",D),A(R),R.isVideoTexture&&u.delete(R)}function et(F){let R=F.target;R.removeEventListener("dispose",et),O(R)}function A(F){let R=n.get(F);if(R.__webglInit===void 0)return;let at=F.source,vt=f.get(at);if(vt){let xt=vt[R.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&P(F),Object.keys(vt).length===0&&f.delete(at)}n.remove(F)}function P(F){let R=n.get(F);i.deleteTexture(R.__webglTexture);let at=F.source,vt=f.get(at);delete vt[R.__cacheKey],c.memory.textures--}function O(F){let R=F.texture,at=n.get(F),vt=n.get(R);if(vt.__webglTexture!==void 0&&(i.deleteTexture(vt.__webglTexture),c.memory.textures--),F.depthTexture&&F.depthTexture.dispose(),F.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(at.__webglFramebuffer[xt]))for(let Mt=0;Mt<at.__webglFramebuffer[xt].length;Mt++)i.deleteFramebuffer(at.__webglFramebuffer[xt][Mt]);else i.deleteFramebuffer(at.__webglFramebuffer[xt]);at.__webglDepthbuffer&&i.deleteRenderbuffer(at.__webglDepthbuffer[xt])}else{if(Array.isArray(at.__webglFramebuffer))for(let xt=0;xt<at.__webglFramebuffer.length;xt++)i.deleteFramebuffer(at.__webglFramebuffer[xt]);else i.deleteFramebuffer(at.__webglFramebuffer);if(at.__webglDepthbuffer&&i.deleteRenderbuffer(at.__webglDepthbuffer),at.__webglMultisampledFramebuffer&&i.deleteFramebuffer(at.__webglMultisampledFramebuffer),at.__webglColorRenderbuffer)for(let xt=0;xt<at.__webglColorRenderbuffer.length;xt++)at.__webglColorRenderbuffer[xt]&&i.deleteRenderbuffer(at.__webglColorRenderbuffer[xt]);at.__webglDepthRenderbuffer&&i.deleteRenderbuffer(at.__webglDepthRenderbuffer)}if(F.isWebGLMultipleRenderTargets)for(let xt=0,Mt=R.length;xt<Mt;xt++){let Ht=n.get(R[xt]);Ht.__webglTexture&&(i.deleteTexture(Ht.__webglTexture),c.memory.textures--),n.remove(R[xt])}n.remove(R),n.remove(F)}let Y=0;function $(){Y=0}function B(){let F=Y;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),Y+=1,F}function X(F){let R=[];return R.push(F.wrapS),R.push(F.wrapT),R.push(F.wrapR||0),R.push(F.magFilter),R.push(F.minFilter),R.push(F.anisotropy),R.push(F.internalFormat),R.push(F.format),R.push(F.type),R.push(F.generateMipmaps),R.push(F.premultiplyAlpha),R.push(F.flipY),R.push(F.unpackAlignment),R.push(F.colorSpace),R.join()}function I(F,R){let at=n.get(F);if(F.isVideoTexture&&De(F),F.isRenderTargetTexture===!1&&F.version>0&&at.__version!==F.version){let vt=F.image;if(vt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{St(at,F,R);return}}e.bindTexture(i.TEXTURE_2D,at.__webglTexture,i.TEXTURE0+R)}function J(F,R){let at=n.get(F);if(F.version>0&&at.__version!==F.version){St(at,F,R);return}e.bindTexture(i.TEXTURE_2D_ARRAY,at.__webglTexture,i.TEXTURE0+R)}function ht(F,R){let at=n.get(F);if(F.version>0&&at.__version!==F.version){St(at,F,R);return}e.bindTexture(i.TEXTURE_3D,at.__webglTexture,i.TEXTURE0+R)}function nt(F,R){let at=n.get(F);if(F.version>0&&at.__version!==F.version){It(at,F,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture,i.TEXTURE0+R)}let V={[Rc]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[Cc]:i.MIRRORED_REPEAT},ut={[gn]:i.NEAREST,[jl]:i.NEAREST_MIPMAP_NEAREST,[qo]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[ld]:i.LINEAR_MIPMAP_NEAREST,[Pr]:i.LINEAR_MIPMAP_LINEAR},bt={[Md]:i.NEVER,[Ad]:i.ALWAYS,[bd]:i.LESS,[Pf]:i.LEQUAL,[Sd]:i.EQUAL,[Ed]:i.GEQUAL,[wd]:i.GREATER,[Td]:i.NOTEQUAL};function tt(F,R,at){if(at?(i.texParameteri(F,i.TEXTURE_WRAP_S,V[R.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,V[R.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,V[R.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,ut[R.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,ut[R.minFilter])):(i.texParameteri(F,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(F,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(R.wrapS!==qn||R.wrapT!==qn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(F,i.TEXTURE_MAG_FILTER,k(R.magFilter)),i.texParameteri(F,i.TEXTURE_MIN_FILTER,k(R.minFilter)),R.minFilter!==gn&&R.minFilter!==Fn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),R.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,bt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let vt=t.get("EXT_texture_filter_anisotropic");if(R.magFilter===gn||R.minFilter!==qo&&R.minFilter!==Pr||R.type===Ui&&t.has("OES_texture_float_linear")===!1||a===!1&&R.type===Ir&&t.has("OES_texture_half_float_linear")===!1)return;(R.anisotropy>1||n.get(R).__currentAnisotropy)&&(i.texParameterf(F,vt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy)}}function pt(F,R){let at=!1;F.__webglInit===void 0&&(F.__webglInit=!0,R.addEventListener("dispose",D));let vt=R.source,xt=f.get(vt);xt===void 0&&(xt={},f.set(vt,xt));let Mt=X(R);if(Mt!==F.__cacheKey){xt[Mt]===void 0&&(xt[Mt]={texture:i.createTexture(),usedTimes:0},c.memory.textures++,at=!0),xt[Mt].usedTimes++;let Ht=xt[F.__cacheKey];Ht!==void 0&&(xt[F.__cacheKey].usedTimes--,Ht.usedTimes===0&&P(R)),F.__cacheKey=Mt,F.__webglTexture=xt[Mt].texture}return at}function St(F,R,at){let vt=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(vt=i.TEXTURE_3D);let xt=pt(F,R),Mt=R.source;e.bindTexture(vt,F.__webglTexture,i.TEXTURE0+at);let Ht=n.get(Mt);if(Mt.version!==Ht.__version||xt===!0){e.activeTexture(i.TEXTURE0+at);let wt=Re.getPrimaries(Re.workingColorSpace),Nt=R.colorSpace===zn?null:Re.getPrimaries(R.colorSpace),qt=R.colorSpace===zn||wt===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let oe=p(R)&&y(R.image)===!1,gt=w(R.image,oe,!1,s.maxTextureSize);gt=ae(R,gt);let Me=y(gt)||a,ce=r.convert(R.format,R.colorSpace),Qt=r.convert(R.type),Vt=N(R.internalFormat,ce,Qt,R.colorSpace,R.isVideoTexture);tt(vt,R,Me);let Ut,Bt=R.mipmaps,be=a&&R.isVideoTexture!==!0&&Vt!==Af,ze=Ht.__version===void 0||xt===!0,le=W(R,gt,Me);if(R.isDepthTexture)Vt=i.DEPTH_COMPONENT,a?R.type===Ui?Vt=i.DEPTH_COMPONENT32F:R.type===Di?Vt=i.DEPTH_COMPONENT24:R.type===as?Vt=i.DEPTH24_STENCIL8:Vt=i.DEPTH_COMPONENT16:R.type===Ui&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),R.format===os&&Vt===i.DEPTH_COMPONENT&&R.type!==hl&&R.type!==Di&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),R.type=Di,Qt=r.convert(R.type)),R.format===tr&&Vt===i.DEPTH_COMPONENT&&(Vt=i.DEPTH_STENCIL,R.type!==as&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),R.type=as,Qt=r.convert(R.type))),ze&&(be?e.texStorage2D(i.TEXTURE_2D,1,Vt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,Vt,gt.width,gt.height,0,ce,Qt,null));else if(R.isDataTexture)if(Bt.length>0&&Me){be&&ze&&e.texStorage2D(i.TEXTURE_2D,le,Vt,Bt[0].width,Bt[0].height);for(let Et=0,q=Bt.length;Et<q;Et++)Ut=Bt[Et],be?e.texSubImage2D(i.TEXTURE_2D,Et,0,0,Ut.width,Ut.height,ce,Qt,Ut.data):e.texImage2D(i.TEXTURE_2D,Et,Vt,Ut.width,Ut.height,0,ce,Qt,Ut.data);R.generateMipmaps=!1}else be?(ze&&e.texStorage2D(i.TEXTURE_2D,le,Vt,gt.width,gt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt.width,gt.height,ce,Qt,gt.data)):e.texImage2D(i.TEXTURE_2D,0,Vt,gt.width,gt.height,0,ce,Qt,gt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){be&&ze&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,Vt,Bt[0].width,Bt[0].height,gt.depth);for(let Et=0,q=Bt.length;Et<q;Et++)Ut=Bt[Et],R.format!==Yn?ce!==null?be?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,Ut.width,Ut.height,gt.depth,ce,Ut.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Et,Vt,Ut.width,Ut.height,gt.depth,0,Ut.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?e.texSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,Ut.width,Ut.height,gt.depth,ce,Qt,Ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Et,Vt,Ut.width,Ut.height,gt.depth,0,ce,Qt,Ut.data)}else{be&&ze&&e.texStorage2D(i.TEXTURE_2D,le,Vt,Bt[0].width,Bt[0].height);for(let Et=0,q=Bt.length;Et<q;Et++)Ut=Bt[Et],R.format!==Yn?ce!==null?be?e.compressedTexSubImage2D(i.TEXTURE_2D,Et,0,0,Ut.width,Ut.height,ce,Ut.data):e.compressedTexImage2D(i.TEXTURE_2D,Et,Vt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?e.texSubImage2D(i.TEXTURE_2D,Et,0,0,Ut.width,Ut.height,ce,Qt,Ut.data):e.texImage2D(i.TEXTURE_2D,Et,Vt,Ut.width,Ut.height,0,ce,Qt,Ut.data)}else if(R.isDataArrayTexture)be?(ze&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,Vt,gt.width,gt.height,gt.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,ce,Qt,gt.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,gt.width,gt.height,gt.depth,0,ce,Qt,gt.data);else if(R.isData3DTexture)be?(ze&&e.texStorage3D(i.TEXTURE_3D,le,Vt,gt.width,gt.height,gt.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,ce,Qt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,gt.width,gt.height,gt.depth,0,ce,Qt,gt.data);else if(R.isFramebufferTexture){if(ze)if(be)e.texStorage2D(i.TEXTURE_2D,le,Vt,gt.width,gt.height);else{let Et=gt.width,q=gt.height;for(let Ct=0;Ct<le;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,Vt,Et,q,0,ce,Qt,null),Et>>=1,q>>=1}}else if(Bt.length>0&&Me){be&&ze&&e.texStorage2D(i.TEXTURE_2D,le,Vt,Bt[0].width,Bt[0].height);for(let Et=0,q=Bt.length;Et<q;Et++)Ut=Bt[Et],be?e.texSubImage2D(i.TEXTURE_2D,Et,0,0,ce,Qt,Ut):e.texImage2D(i.TEXTURE_2D,Et,Vt,ce,Qt,Ut);R.generateMipmaps=!1}else be?(ze&&e.texStorage2D(i.TEXTURE_2D,le,Vt,gt.width,gt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,Qt,gt)):e.texImage2D(i.TEXTURE_2D,0,Vt,ce,Qt,gt);L(R,Me)&&E(vt),Ht.__version=Mt.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function It(F,R,at){if(R.image.length!==6)return;let vt=pt(F,R),xt=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+at);let Mt=n.get(xt);if(xt.version!==Mt.__version||vt===!0){e.activeTexture(i.TEXTURE0+at);let Ht=Re.getPrimaries(Re.workingColorSpace),wt=R.colorSpace===zn?null:Re.getPrimaries(R.colorSpace),Nt=R.colorSpace===zn||Ht===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let qt=R.isCompressedTexture||R.image[0].isCompressedTexture,oe=R.image[0]&&R.image[0].isDataTexture,gt=[];for(let Et=0;Et<6;Et++)!qt&&!oe?gt[Et]=w(R.image[Et],!1,!0,s.maxCubemapSize):gt[Et]=oe?R.image[Et].image:R.image[Et],gt[Et]=ae(R,gt[Et]);let Me=gt[0],ce=y(Me)||a,Qt=r.convert(R.format,R.colorSpace),Vt=r.convert(R.type),Ut=N(R.internalFormat,Qt,Vt,R.colorSpace),Bt=a&&R.isVideoTexture!==!0,be=Mt.__version===void 0||vt===!0,ze=W(R,Me,ce);tt(i.TEXTURE_CUBE_MAP,R,ce);let le;if(qt){Bt&&be&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ze,Ut,Me.width,Me.height);for(let Et=0;Et<6;Et++){le=gt[Et].mipmaps;for(let q=0;q<le.length;q++){let Ct=le[q];R.format!==Yn?Qt!==null?Bt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,q,0,0,Ct.width,Ct.height,Qt,Ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,q,Ut,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,q,0,0,Ct.width,Ct.height,Qt,Vt,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,q,Ut,Ct.width,Ct.height,0,Qt,Vt,Ct.data)}}}else{le=R.mipmaps,Bt&&be&&(le.length>0&&ze++,e.texStorage2D(i.TEXTURE_CUBE_MAP,ze,Ut,gt[0].width,gt[0].height));for(let Et=0;Et<6;Et++)if(oe){Bt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,gt[Et].width,gt[Et].height,Qt,Vt,gt[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Ut,gt[Et].width,gt[Et].height,0,Qt,Vt,gt[Et].data);for(let q=0;q<le.length;q++){let Pt=le[q].image[Et].image;Bt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,q+1,0,0,Pt.width,Pt.height,Qt,Vt,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,q+1,Ut,Pt.width,Pt.height,0,Qt,Vt,Pt.data)}}else{Bt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,Qt,Vt,gt[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Ut,Qt,Vt,gt[Et]);for(let q=0;q<le.length;q++){let Ct=le[q];Bt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,q+1,0,0,Qt,Vt,Ct.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,q+1,Ut,Qt,Vt,Ct.image[Et])}}}L(R,ce)&&E(i.TEXTURE_CUBE_MAP),Mt.__version=xt.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function zt(F,R,at,vt,xt,Mt){let Ht=r.convert(at.format,at.colorSpace),wt=r.convert(at.type),Nt=N(at.internalFormat,Ht,wt,at.colorSpace);if(!n.get(R).__hasExternalTextures){let oe=Math.max(1,R.width>>Mt),gt=Math.max(1,R.height>>Mt);xt===i.TEXTURE_3D||xt===i.TEXTURE_2D_ARRAY?e.texImage3D(xt,Mt,Nt,oe,gt,R.depth,0,Ht,wt,null):e.texImage2D(xt,Mt,Nt,oe,gt,0,Ht,wt,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),Gt(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,xt,n.get(at).__webglTexture,0,ee(R)):(xt===i.TEXTURE_2D||xt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,xt,n.get(at).__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(F,R,at){if(i.bindRenderbuffer(i.RENDERBUFFER,F),R.depthBuffer&&!R.stencilBuffer){let vt=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(at||Gt(R)){let xt=R.depthTexture;xt&&xt.isDepthTexture&&(xt.type===Ui?vt=i.DEPTH_COMPONENT32F:xt.type===Di&&(vt=i.DEPTH_COMPONENT24));let Mt=ee(R);Gt(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,vt,R.width,R.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,vt,R.width,R.height)}else i.renderbufferStorage(i.RENDERBUFFER,vt,R.width,R.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,F)}else if(R.depthBuffer&&R.stencilBuffer){let vt=ee(R);at&&Gt(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,i.DEPTH24_STENCIL8,R.width,R.height):Gt(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,i.DEPTH24_STENCIL8,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,F)}else{let vt=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let xt=0;xt<vt.length;xt++){let Mt=vt[xt],Ht=r.convert(Mt.format,Mt.colorSpace),wt=r.convert(Mt.type),Nt=N(Mt.internalFormat,Ht,wt,Mt.colorSpace),qt=ee(R);at&&Gt(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,Nt,R.width,R.height):Gt(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,Nt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ie(F,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(R.depthTexture).__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),I(R.depthTexture,0);let vt=n.get(R.depthTexture).__webglTexture,xt=ee(R);if(R.depthTexture.format===os)Gt(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,vt,0,xt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,vt,0);else if(R.depthTexture.format===tr)Gt(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,vt,0,xt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,vt,0);else throw new Error("Unknown depthTexture format")}function Kt(F){let R=n.get(F),at=F.isWebGLCubeRenderTarget===!0;if(F.depthTexture&&!R.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");ie(R.__webglFramebuffer,F)}else if(at){R.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[vt]),R.__webglDepthbuffer[vt]=i.createRenderbuffer(),ne(R.__webglDepthbuffer[vt],F,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer=i.createRenderbuffer(),ne(R.__webglDepthbuffer,F,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(F,R,at){let vt=n.get(F);R!==void 0&&zt(vt.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),at!==void 0&&Kt(F)}function ot(F){let R=F.texture,at=n.get(F),vt=n.get(R);F.addEventListener("dispose",et),F.isWebGLMultipleRenderTargets!==!0&&(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=R.version,c.memory.textures++);let xt=F.isWebGLCubeRenderTarget===!0,Mt=F.isWebGLMultipleRenderTargets===!0,Ht=y(F)||a;if(xt){at.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(a&&R.mipmaps&&R.mipmaps.length>0){at.__webglFramebuffer[wt]=[];for(let Nt=0;Nt<R.mipmaps.length;Nt++)at.__webglFramebuffer[wt][Nt]=i.createFramebuffer()}else at.__webglFramebuffer[wt]=i.createFramebuffer()}else{if(a&&R.mipmaps&&R.mipmaps.length>0){at.__webglFramebuffer=[];for(let wt=0;wt<R.mipmaps.length;wt++)at.__webglFramebuffer[wt]=i.createFramebuffer()}else at.__webglFramebuffer=i.createFramebuffer();if(Mt)if(s.drawBuffers){let wt=F.texture;for(let Nt=0,qt=wt.length;Nt<qt;Nt++){let oe=n.get(wt[Nt]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),c.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&F.samples>0&&Gt(F)===!1){let wt=Mt?R:[R];at.__webglMultisampledFramebuffer=i.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let Nt=0;Nt<wt.length;Nt++){let qt=wt[Nt];at.__webglColorRenderbuffer[Nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,at.__webglColorRenderbuffer[Nt]);let oe=r.convert(qt.format,qt.colorSpace),gt=r.convert(qt.type),Me=N(qt.internalFormat,oe,gt,qt.colorSpace,F.isXRRenderTarget===!0),ce=ee(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,Me,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,at.__webglColorRenderbuffer[Nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(at.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(at.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),tt(i.TEXTURE_CUBE_MAP,R,Ht);for(let wt=0;wt<6;wt++)if(a&&R.mipmaps&&R.mipmaps.length>0)for(let Nt=0;Nt<R.mipmaps.length;Nt++)zt(at.__webglFramebuffer[wt][Nt],F,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Nt);else zt(at.__webglFramebuffer[wt],F,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);L(R,Ht)&&E(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){let wt=F.texture;for(let Nt=0,qt=wt.length;Nt<qt;Nt++){let oe=wt[Nt],gt=n.get(oe);e.bindTexture(i.TEXTURE_2D,gt.__webglTexture),tt(i.TEXTURE_2D,oe,Ht),zt(at.__webglFramebuffer,F,oe,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,0),L(oe,Ht)&&E(i.TEXTURE_2D)}e.unbindTexture()}else{let wt=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(a?wt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(wt,vt.__webglTexture),tt(wt,R,Ht),a&&R.mipmaps&&R.mipmaps.length>0)for(let Nt=0;Nt<R.mipmaps.length;Nt++)zt(at.__webglFramebuffer[Nt],F,R,i.COLOR_ATTACHMENT0,wt,Nt);else zt(at.__webglFramebuffer,F,R,i.COLOR_ATTACHMENT0,wt,0);L(R,Ht)&&E(wt),e.unbindTexture()}F.depthBuffer&&Kt(F)}function nn(F){let R=y(F)||a,at=F.isWebGLMultipleRenderTargets===!0?F.texture:[F.texture];for(let vt=0,xt=at.length;vt<xt;vt++){let Mt=at[vt];if(L(Mt,R)){let Ht=F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,wt=n.get(Mt).__webglTexture;e.bindTexture(Ht,wt),E(Ht),e.unbindTexture()}}}function $t(F){if(a&&F.samples>0&&Gt(F)===!1){let R=F.isWebGLMultipleRenderTargets?F.texture:[F.texture],at=F.width,vt=F.height,xt=i.COLOR_BUFFER_BIT,Mt=[],Ht=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(F),Nt=F.isWebGLMultipleRenderTargets===!0;if(Nt)for(let qt=0;qt<R.length;qt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let qt=0;qt<R.length;qt++){Mt.push(i.COLOR_ATTACHMENT0+qt),F.depthBuffer&&Mt.push(Ht);let oe=wt.__ignoreDepthValues!==void 0?wt.__ignoreDepthValues:!1;if(oe===!1&&(F.depthBuffer&&(xt|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&(xt|=i.STENCIL_BUFFER_BIT)),Nt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[qt]),oe===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ht]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ht])),Nt){let gt=n.get(R[qt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,gt,0)}i.blitFramebuffer(0,0,at,vt,0,0,at,vt,xt,i.NEAREST),h&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Nt)for(let qt=0;qt<R.length;qt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[qt]);let oe=n.get(R[qt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,oe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}}function ee(F){return Math.min(s.maxSamples,F.samples)}function Gt(F){let R=n.get(F);return a&&F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function De(F){let R=c.render.frame;u.get(F)!==R&&(u.set(F,R),F.update())}function ae(F,R){let at=F.colorSpace,vt=F.format,xt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||F.format===Pc||at!==gi&&at!==zn&&(Re.getTransfer(at)===Oe?a===!1?t.has("EXT_sRGB")===!0&&vt===Yn?(F.format=Pc,F.minFilter=Fn,F.generateMipmaps=!1):R=Ya.sRGBToLinear(R):(vt!==Yn||xt!==Fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),R}this.allocateTextureUnit=B,this.resetTextureUnits=$,this.setTexture2D=I,this.setTexture2DArray=J,this.setTexture3D=ht,this.setTextureCube=nt,this.rebindTextures=xe,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=nn,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=Gt}function x1(i,t,e){let n=e.isWebGL2;function s(r,c=zn){let a,l=Re.getTransfer(c);if(r===Fi)return i.UNSIGNED_BYTE;if(r===bf)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Sf)return i.UNSIGNED_SHORT_5_5_5_1;if(r===hd)return i.BYTE;if(r===fd)return i.SHORT;if(r===hl)return i.UNSIGNED_SHORT;if(r===Mf)return i.INT;if(r===Di)return i.UNSIGNED_INT;if(r===Ui)return i.FLOAT;if(r===Ir)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===ud)return i.ALPHA;if(r===Yn)return i.RGBA;if(r===dd)return i.LUMINANCE;if(r===pd)return i.LUMINANCE_ALPHA;if(r===os)return i.DEPTH_COMPONENT;if(r===tr)return i.DEPTH_STENCIL;if(r===Pc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===md)return i.RED;if(r===wf)return i.RED_INTEGER;if(r===gd)return i.RG;if(r===Tf)return i.RG_INTEGER;if(r===Ef)return i.RGBA_INTEGER;if(r===Yo||r===$o||r===Zo||r===Jo)if(l===Oe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Yo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===$o)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Zo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Jo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Yo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===$o)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Zo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Jo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ql||r===th||r===eh||r===nh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Ql)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===th)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===eh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===nh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Af)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===ih||r===sh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===ih)return l===Oe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===sh)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===rh||r===ah||r===oh||r===ch||r===lh||r===hh||r===fh||r===uh||r===dh||r===ph||r===mh||r===gh||r===xh||r===_h)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===rh)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ah)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===oh)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ch)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===lh)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===hh)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===fh)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===uh)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===dh)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ph)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===mh)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===gh)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===xh)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===_h)return l===Oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ko||r===yh||r===vh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Ko)return l===Oe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===yh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===vh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===xd||r===Mh||r===bh||r===Sh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Ko)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Mh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===bh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Sh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===as?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var qc=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},de=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},_1={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,c=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){c=!0;for(let w of t.hand.values()){let y=e.getJointPose(w,n),p=this._getHandJoint(h,w);y!==null&&(p.matrix.fromArray(y.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=y.radius),p.visible=y!==null}let u=h.joints["index-finger-tip"],g=h.joints["thumb-tip"],f=u.position.distanceTo(g.position),_=.02,T=.005;h.inputState.pinching&&f>_+T?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=_-T&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=c!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Yc=class extends Bi{constructor(t,e){super();let n=this,s=null,r=1,c=null,a="local-floor",l=1,h=null,u=null,g=null,f=null,_=null,T=null,w=e.getContextAttributes(),y=null,p=null,L=[],E=[],N=new ge,W=null,k=new xn;k.layers.enable(1),k.viewport=new en;let D=new xn;D.layers.enable(2),D.viewport=new en;let et=[k,D],A=new qc;A.layers.enable(1),A.layers.enable(2);let P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let pt=L[tt];return pt===void 0&&(pt=new Cr,L[tt]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(tt){let pt=L[tt];return pt===void 0&&(pt=new Cr,L[tt]=pt),pt.getGripSpace()},this.getHand=function(tt){let pt=L[tt];return pt===void 0&&(pt=new Cr,L[tt]=pt),pt.getHandSpace()};function Y(tt){let pt=E.indexOf(tt.inputSource);if(pt===-1)return;let St=L[pt];St!==void 0&&(St.update(tt.inputSource,tt.frame,h||c),St.dispatchEvent({type:tt.type,data:tt.inputSource}))}function $(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",B);for(let tt=0;tt<L.length;tt++){let pt=E[tt];pt!==null&&(E[tt]=null,L[tt].disconnect(pt))}P=null,O=null,t.setRenderTarget(y),_=null,f=null,g=null,s=null,p=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(W),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||c},this.setReferenceSpace=function(tt){h=tt},this.getBaseLayer=function(){return f!==null?f:_},this.getBinding=function(){return g},this.getFrame=function(){return T},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",$),s.addEventListener("inputsourceschange",B),w.xrCompatible!==!0&&await e.makeXRCompatible(),W=t.getPixelRatio(),t.getSize(N),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let pt={antialias:s.renderState.layers===void 0?w.antialias:!0,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),p=new xi(_.framebufferWidth,_.framebufferHeight,{format:Yn,type:Fi,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil})}else{let pt=null,St=null,It=null;w.depth&&(It=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=w.stencil?tr:os,St=w.stencil?as:Di);let zt={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};g=new XRWebGLBinding(s,e),f=g.createProjectionLayer(zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),p=new xi(f.textureWidth,f.textureHeight,{format:Yn,type:Fi,depthTexture:new io(f.textureWidth,f.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0});let ne=t.properties.get(p);ne.__ignoreDepthValues=f.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),h=null,c=await s.requestReferenceSpace(a),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function B(tt){for(let pt=0;pt<tt.removed.length;pt++){let St=tt.removed[pt],It=E.indexOf(St);It>=0&&(E[It]=null,L[It].disconnect(St))}for(let pt=0;pt<tt.added.length;pt++){let St=tt.added[pt],It=E.indexOf(St);if(It===-1){for(let ne=0;ne<L.length;ne++)if(ne>=E.length){E.push(St),It=ne;break}else if(E[ne]===null){E[ne]=St,It=ne;break}if(It===-1)break}let zt=L[It];zt&&zt.connect(St)}}let X=new j,I=new j;function J(tt,pt,St){X.setFromMatrixPosition(pt.matrixWorld),I.setFromMatrixPosition(St.matrixWorld);let It=X.distanceTo(I),zt=pt.projectionMatrix.elements,ne=St.projectionMatrix.elements,ie=zt[14]/(zt[10]-1),Kt=zt[14]/(zt[10]+1),xe=(zt[9]+1)/zt[5],ot=(zt[9]-1)/zt[5],nn=(zt[8]-1)/zt[0],$t=(ne[8]+1)/ne[0],ee=ie*nn,Gt=ie*$t,De=It/(-nn+$t),ae=De*-nn;pt.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(ae),tt.translateZ(De),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert();let F=ie+De,R=Kt+De,at=ee-ae,vt=Gt+(It-ae),xt=xe*Kt/R*F,Mt=ot*Kt/R*F;tt.projectionMatrix.makePerspective(at,vt,xt,Mt,F,R),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}function ht(tt,pt){pt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(pt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;A.near=D.near=k.near=tt.near,A.far=D.far=k.far=tt.far,(P!==A.near||O!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),P=A.near,O=A.far);let pt=tt.parent,St=A.cameras;ht(A,pt);for(let It=0;It<St.length;It++)ht(St[It],pt);St.length===2?J(A,k,D):A.projectionMatrix.copy(k.projectionMatrix),nt(tt,A,pt)};function nt(tt,pt,St){St===null?tt.matrix.copy(pt.matrixWorld):(tt.matrix.copy(St.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(pt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(pt.projectionMatrix),tt.projectionMatrixInverse.copy(pt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Ic*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(f===null&&_===null))return l},this.setFoveation=function(tt){l=tt,f!==null&&(f.fixedFoveation=tt),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=tt)};let V=null;function ut(tt,pt){if(u=pt.getViewerPose(h||c),T=pt,u!==null){let St=u.views;_!==null&&(t.setRenderTargetFramebuffer(p,_.framebuffer),t.setRenderTarget(p));let It=!1;St.length!==A.cameras.length&&(A.cameras.length=0,It=!0);for(let zt=0;zt<St.length;zt++){let ne=St[zt],ie=null;if(_!==null)ie=_.getViewport(ne);else{let xe=g.getViewSubImage(f,ne);ie=xe.viewport,zt===0&&(t.setRenderTargetTextures(p,xe.colorTexture,f.ignoreDepthValues?void 0:xe.depthStencilTexture),t.setRenderTarget(p))}let Kt=et[zt];Kt===void 0&&(Kt=new xn,Kt.layers.enable(zt),Kt.viewport=new en,et[zt]=Kt),Kt.matrix.fromArray(ne.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(ne.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(ie.x,ie.y,ie.width,ie.height),zt===0&&(A.matrix.copy(Kt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),It===!0&&A.cameras.push(Kt)}}for(let St=0;St<L.length;St++){let It=E[St],zt=L[St];It!==null&&zt!==void 0&&zt.update(It,pt,h||c)}V&&V(tt,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),T=null}let bt=new Uf;bt.setAnimationLoop(ut),this.setAnimationLoop=function(tt){V=tt},this.dispose=function(){}}};function y1(i,t){function e(y,p){y.matrixAutoUpdate===!0&&y.updateMatrix(),p.value.copy(y.matrix)}function n(y,p){p.color.getRGB(y.fogColor.value,Df(i)),p.isFog?(y.fogNear.value=p.near,y.fogFar.value=p.far):p.isFogExp2&&(y.fogDensity.value=p.density)}function s(y,p,L,E,N){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(y,p):p.isMeshToonMaterial?(r(y,p),g(y,p)):p.isMeshPhongMaterial?(r(y,p),u(y,p)):p.isMeshStandardMaterial?(r(y,p),f(y,p),p.isMeshPhysicalMaterial&&_(y,p,N)):p.isMeshMatcapMaterial?(r(y,p),T(y,p)):p.isMeshDepthMaterial?r(y,p):p.isMeshDistanceMaterial?(r(y,p),w(y,p)):p.isMeshNormalMaterial?r(y,p):p.isLineBasicMaterial?(c(y,p),p.isLineDashedMaterial&&a(y,p)):p.isPointsMaterial?l(y,p,L,E):p.isSpriteMaterial?h(y,p):p.isShadowMaterial?(y.color.value.copy(p.color),y.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(y,p){y.opacity.value=p.opacity,p.color&&y.diffuse.value.copy(p.color),p.emissive&&y.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(y.map.value=p.map,e(p.map,y.mapTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,e(p.alphaMap,y.alphaMapTransform)),p.bumpMap&&(y.bumpMap.value=p.bumpMap,e(p.bumpMap,y.bumpMapTransform),y.bumpScale.value=p.bumpScale,p.side===dn&&(y.bumpScale.value*=-1)),p.normalMap&&(y.normalMap.value=p.normalMap,e(p.normalMap,y.normalMapTransform),y.normalScale.value.copy(p.normalScale),p.side===dn&&y.normalScale.value.negate()),p.displacementMap&&(y.displacementMap.value=p.displacementMap,e(p.displacementMap,y.displacementMapTransform),y.displacementScale.value=p.displacementScale,y.displacementBias.value=p.displacementBias),p.emissiveMap&&(y.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,y.emissiveMapTransform)),p.specularMap&&(y.specularMap.value=p.specularMap,e(p.specularMap,y.specularMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest);let L=t.get(p).envMap;if(L&&(y.envMap.value=L,y.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=p.reflectivity,y.ior.value=p.ior,y.refractionRatio.value=p.refractionRatio),p.lightMap){y.lightMap.value=p.lightMap;let E=i._useLegacyLights===!0?Math.PI:1;y.lightMapIntensity.value=p.lightMapIntensity*E,e(p.lightMap,y.lightMapTransform)}p.aoMap&&(y.aoMap.value=p.aoMap,y.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,y.aoMapTransform))}function c(y,p){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,p.map&&(y.map.value=p.map,e(p.map,y.mapTransform))}function a(y,p){y.dashSize.value=p.dashSize,y.totalSize.value=p.dashSize+p.gapSize,y.scale.value=p.scale}function l(y,p,L,E){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,y.size.value=p.size*L,y.scale.value=E*.5,p.map&&(y.map.value=p.map,e(p.map,y.uvTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,e(p.alphaMap,y.alphaMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest)}function h(y,p){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,y.rotation.value=p.rotation,p.map&&(y.map.value=p.map,e(p.map,y.mapTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,e(p.alphaMap,y.alphaMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest)}function u(y,p){y.specular.value.copy(p.specular),y.shininess.value=Math.max(p.shininess,1e-4)}function g(y,p){p.gradientMap&&(y.gradientMap.value=p.gradientMap)}function f(y,p){y.metalness.value=p.metalness,p.metalnessMap&&(y.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,y.metalnessMapTransform)),y.roughness.value=p.roughness,p.roughnessMap&&(y.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,y.roughnessMapTransform)),t.get(p).envMap&&(y.envMapIntensity.value=p.envMapIntensity)}function _(y,p,L){y.ior.value=p.ior,p.sheen>0&&(y.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),y.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(y.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,y.sheenColorMapTransform)),p.sheenRoughnessMap&&(y.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,y.sheenRoughnessMapTransform))),p.clearcoat>0&&(y.clearcoat.value=p.clearcoat,y.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(y.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,y.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(y.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===dn&&y.clearcoatNormalScale.value.negate())),p.iridescence>0&&(y.iridescence.value=p.iridescence,y.iridescenceIOR.value=p.iridescenceIOR,y.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(y.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,y.iridescenceMapTransform)),p.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),p.transmission>0&&(y.transmission.value=p.transmission,y.transmissionSamplerMap.value=L.texture,y.transmissionSamplerSize.value.set(L.width,L.height),p.transmissionMap&&(y.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,y.transmissionMapTransform)),y.thickness.value=p.thickness,p.thicknessMap&&(y.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=p.attenuationDistance,y.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(y.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(y.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=p.specularIntensity,y.specularColor.value.copy(p.specularColor),p.specularColorMap&&(y.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,y.specularColorMapTransform)),p.specularIntensityMap&&(y.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,p){p.matcap&&(y.matcap.value=p.matcap)}function w(y,p){let L=t.get(p).light;y.referencePosition.value.setFromMatrixPosition(L.matrixWorld),y.nearDistance.value=L.shadow.camera.near,y.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function v1(i,t,e,n){let s={},r={},c=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(L,E){let N=E.program;n.uniformBlockBinding(L,N)}function h(L,E){let N=s[L.id];N===void 0&&(T(L),N=u(L),s[L.id]=N,L.addEventListener("dispose",y));let W=E.program;n.updateUBOMapping(L,W);let k=t.render.frame;r[L.id]!==k&&(f(L),r[L.id]=k)}function u(L){let E=g();L.__bindingPointIndex=E;let N=i.createBuffer(),W=L.__size,k=L.usage;return i.bindBuffer(i.UNIFORM_BUFFER,N),i.bufferData(i.UNIFORM_BUFFER,W,k),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,N),N}function g(){for(let L=0;L<a;L++)if(c.indexOf(L)===-1)return c.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(L){let E=s[L.id],N=L.uniforms,W=L.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let k=0,D=N.length;k<D;k++){let et=Array.isArray(N[k])?N[k]:[N[k]];for(let A=0,P=et.length;A<P;A++){let O=et[A];if(_(O,k,A,W)===!0){let Y=O.__offset,$=Array.isArray(O.value)?O.value:[O.value],B=0;for(let X=0;X<$.length;X++){let I=$[X],J=w(I);typeof I=="number"||typeof I=="boolean"?(O.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,Y+B,O.__data)):I.isMatrix3?(O.__data[0]=I.elements[0],O.__data[1]=I.elements[1],O.__data[2]=I.elements[2],O.__data[3]=0,O.__data[4]=I.elements[3],O.__data[5]=I.elements[4],O.__data[6]=I.elements[5],O.__data[7]=0,O.__data[8]=I.elements[6],O.__data[9]=I.elements[7],O.__data[10]=I.elements[8],O.__data[11]=0):(I.toArray(O.__data,B),B+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function _(L,E,N,W){let k=L.value,D=E+"_"+N;if(W[D]===void 0)return typeof k=="number"||typeof k=="boolean"?W[D]=k:W[D]=k.clone(),!0;{let et=W[D];if(typeof k=="number"||typeof k=="boolean"){if(et!==k)return W[D]=k,!0}else if(et.equals(k)===!1)return et.copy(k),!0}return!1}function T(L){let E=L.uniforms,N=0,W=16;for(let D=0,et=E.length;D<et;D++){let A=Array.isArray(E[D])?E[D]:[E[D]];for(let P=0,O=A.length;P<O;P++){let Y=A[P],$=Array.isArray(Y.value)?Y.value:[Y.value];for(let B=0,X=$.length;B<X;B++){let I=$[B],J=w(I),ht=N%W;ht!==0&&W-ht<J.boundary&&(N+=W-ht),Y.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=N,N+=J.storage}}}let k=N%W;return k>0&&(N+=W-k),L.__size=N,L.__cache={},this}function w(L){let E={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(E.boundary=4,E.storage=4):L.isVector2?(E.boundary=8,E.storage=8):L.isVector3||L.isColor?(E.boundary=16,E.storage=12):L.isVector4?(E.boundary=16,E.storage=16):L.isMatrix3?(E.boundary=48,E.storage=48):L.isMatrix4?(E.boundary=64,E.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),E}function y(L){let E=L.target;E.removeEventListener("dispose",y);let N=c.indexOf(E.__bindingPointIndex);c.splice(N,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let L in s)i.deleteBuffer(s[L]);c=[],s={},r={}}return{bind:l,update:h,dispose:p}}var Ur=class{constructor(t={}){let{canvas:e=Cd(),context:n=null,depth:s=!0,stencil:r=!0,alpha:c=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:g=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=c;let _=new Uint32Array(4),T=new Int32Array(4),w=null,y=null,p=[],L=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this._useLegacyLights=!1,this.toneMapping=Oi,this.toneMappingExposure=1;let E=this,N=!1,W=0,k=0,D=null,et=-1,A=null,P=new en,O=new en,Y=null,$=new me(0),B=0,X=e.width,I=e.height,J=1,ht=null,nt=null,V=new en(0,0,X,I),ut=new en(0,0,X,I),bt=!1,tt=new Lr,pt=!1,St=!1,It=null,zt=new We,ne=new ge,ie=new j,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function xe(){return D===null?J:1}let ot=n;function nn(U,Q){for(let st=0;st<U.length;st++){let lt=U[st],rt=e.getContext(lt,Q);if(rt!==null)return rt}return null}try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",q,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),ot===null){let Q=["webgl2","webgl","experimental-webgl"];if(E.isWebGL1Renderer===!0&&Q.shift(),ot=nn(Q,U),ot===null)throw nn(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ot instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ot.getShaderPrecisionFormat===void 0&&(ot.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let $t,ee,Gt,De,ae,F,R,at,vt,xt,Mt,Ht,wt,Nt,qt,oe,gt,Me,ce,Qt,Vt,Ut,Bt,be;function ze(){$t=new Bm(ot),ee=new Dm(ot,$t,t),$t.init(ee),Ut=new x1(ot,$t,ee),Gt=new m1(ot,$t,ee),De=new Hm(ot),ae=new i1,F=new g1(ot,$t,Gt,ae,ee,Ut,De),R=new Nm(E),at=new zm(E),vt=new Jd(ot,ee),Bt=new Im(ot,$t,vt,ee),xt=new km(ot,vt,De,Bt),Mt=new qm(ot,xt,vt,De),ce=new Xm(ot,ee,F),oe=new Um(ae),Ht=new n1(E,R,at,$t,ee,Bt,oe),wt=new y1(E,ae),Nt=new r1,qt=new f1($t,ee),Me=new Pm(E,R,at,Gt,Mt,f,l),gt=new p1(E,Mt,ee),be=new v1(ot,De,ee,Gt),Qt=new Lm(ot,$t,De,ee),Vt=new Gm(ot,$t,De,ee),De.programs=Ht.programs,E.capabilities=ee,E.extensions=$t,E.properties=ae,E.renderLists=Nt,E.shadowMap=gt,E.state=Gt,E.info=De}ze();let le=new Yc(E,ot);this.xr=le,this.getContext=function(){return ot},this.getContextAttributes=function(){return ot.getContextAttributes()},this.forceContextLoss=function(){let U=$t.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=$t.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(U){U!==void 0&&(J=U,this.setSize(X,I,!1))},this.getSize=function(U){return U.set(X,I)},this.setSize=function(U,Q,st=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=U,I=Q,e.width=Math.floor(U*J),e.height=Math.floor(Q*J),st===!0&&(e.style.width=U+"px",e.style.height=Q+"px"),this.setViewport(0,0,U,Q)},this.getDrawingBufferSize=function(U){return U.set(X*J,I*J).floor()},this.setDrawingBufferSize=function(U,Q,st){X=U,I=Q,J=st,e.width=Math.floor(U*st),e.height=Math.floor(Q*st),this.setViewport(0,0,U,Q)},this.getCurrentViewport=function(U){return U.copy(P)},this.getViewport=function(U){return U.copy(V)},this.setViewport=function(U,Q,st,lt){U.isVector4?V.set(U.x,U.y,U.z,U.w):V.set(U,Q,st,lt),Gt.viewport(P.copy(V).multiplyScalar(J).floor())},this.getScissor=function(U){return U.copy(ut)},this.setScissor=function(U,Q,st,lt){U.isVector4?ut.set(U.x,U.y,U.z,U.w):ut.set(U,Q,st,lt),Gt.scissor(O.copy(ut).multiplyScalar(J).floor())},this.getScissorTest=function(){return bt},this.setScissorTest=function(U){Gt.setScissorTest(bt=U)},this.setOpaqueSort=function(U){ht=U},this.setTransparentSort=function(U){nt=U},this.getClearColor=function(U){return U.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor.apply(Me,arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha.apply(Me,arguments)},this.clear=function(U=!0,Q=!0,st=!0){let lt=0;if(U){let rt=!1;if(D!==null){let Dt=D.texture.format;rt=Dt===Ef||Dt===Tf||Dt===wf}if(rt){let Dt=D.texture.type,Ft=Dt===Fi||Dt===Di||Dt===hl||Dt===as||Dt===bf||Dt===Sf,Lt=Me.getClearColor(),Wt=Me.getClearAlpha(),se=Lt.r,Jt=Lt.g,te=Lt.b;Ft?(_[0]=se,_[1]=Jt,_[2]=te,_[3]=Wt,ot.clearBufferuiv(ot.COLOR,0,_)):(T[0]=se,T[1]=Jt,T[2]=te,T[3]=Wt,ot.clearBufferiv(ot.COLOR,0,T))}else lt|=ot.COLOR_BUFFER_BIT}Q&&(lt|=ot.DEPTH_BUFFER_BIT),st&&(lt|=ot.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",q,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Nt.dispose(),qt.dispose(),ae.dispose(),R.dispose(),at.dispose(),Mt.dispose(),Bt.dispose(),be.dispose(),Ht.dispose(),le.dispose(),le.removeEventListener("sessionstart",sn),le.removeEventListener("sessionend",Ee),It&&(It.dispose(),It=null),Se.stop()};function Et(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function q(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let U=De.autoReset,Q=gt.enabled,st=gt.autoUpdate,lt=gt.needsUpdate,rt=gt.type;ze(),De.autoReset=U,gt.enabled=Q,gt.autoUpdate=st,gt.needsUpdate=lt,gt.type=rt}function Ct(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Pt(U){let Q=U.target;Q.removeEventListener("dispose",Pt),jt(Q)}function jt(U){Zt(U),ae.remove(U)}function Zt(U){let Q=ae.get(U).programs;Q!==void 0&&(Q.forEach(function(st){Ht.releaseProgram(st)}),U.isShaderMaterial&&Ht.releaseShaderCache(U))}this.renderBufferDirect=function(U,Q,st,lt,rt,Dt){Q===null&&(Q=Kt);let Ft=rt.isMesh&&rt.matrixWorld.determinant()<0,Lt=ys(U,Q,st,lt,rt);Gt.setMaterial(lt,Ft);let Wt=st.index,se=1;if(lt.wireframe===!0){if(Wt=xt.getWireframeAttribute(st),Wt===void 0)return;se=2}let Jt=st.drawRange,te=st.attributes.position,Ie=Jt.start*se,ln=(Jt.start+Jt.count)*se;Dt!==null&&(Ie=Math.max(Ie,Dt.start*se),ln=Math.min(ln,(Dt.start+Dt.count)*se)),Wt!==null?(Ie=Math.max(Ie,0),ln=Math.min(ln,Wt.count)):te!=null&&(Ie=Math.max(Ie,0),ln=Math.min(ln,te.count));let qe=ln-Ie;if(qe<0||qe===1/0)return;Bt.setup(rt,lt,Lt,st,Wt);let Ae,ue=Qt;if(Wt!==null&&(Ae=vt.get(Wt),ue=Vt,ue.setIndex(Ae)),rt.isMesh)lt.wireframe===!0?(Gt.setLineWidth(lt.wireframeLinewidth*xe()),ue.setMode(ot.LINES)):ue.setMode(ot.TRIANGLES);else if(rt.isLine){let kt=lt.linewidth;kt===void 0&&(kt=1),Gt.setLineWidth(kt*xe()),rt.isLineSegments?ue.setMode(ot.LINES):rt.isLineLoop?ue.setMode(ot.LINE_LOOP):ue.setMode(ot.LINE_STRIP)}else rt.isPoints?ue.setMode(ot.POINTS):rt.isSprite&&ue.setMode(ot.TRIANGLES);if(rt.isBatchedMesh)ue.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else if(rt.isInstancedMesh)ue.renderInstances(Ie,qe,rt.count);else if(st.isInstancedBufferGeometry){let kt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Vi=Math.min(st.instanceCount,kt);ue.renderInstances(Ie,qe,Vi)}else ue.render(Ie,qe)};function we(U,Q,st){U.transparent===!0&&U.side===Xn&&U.forceSinglePass===!1?(U.side=dn,U.needsUpdate=!0,xs(U,Q,st),U.side=zi,U.needsUpdate=!0,xs(U,Q,st),U.side=Xn):xs(U,Q,st)}this.compile=function(U,Q,st=null){st===null&&(st=U),y=qt.get(st),y.init(),L.push(y),st.traverseVisible(function(rt){rt.isLight&&rt.layers.test(Q.layers)&&(y.pushLight(rt),rt.castShadow&&y.pushShadow(rt))}),U!==st&&U.traverseVisible(function(rt){rt.isLight&&rt.layers.test(Q.layers)&&(y.pushLight(rt),rt.castShadow&&y.pushShadow(rt))}),y.setupLights(E._useLegacyLights);let lt=new Set;return U.traverse(function(rt){let Dt=rt.material;if(Dt)if(Array.isArray(Dt))for(let Ft=0;Ft<Dt.length;Ft++){let Lt=Dt[Ft];we(Lt,st,rt),lt.add(Lt)}else we(Dt,st,rt),lt.add(Dt)}),L.pop(),y=null,lt},this.compileAsync=function(U,Q,st=null){let lt=this.compile(U,Q,st);return new Promise(rt=>{function Dt(){if(lt.forEach(function(Ft){ae.get(Ft).currentProgram.isReady()&&lt.delete(Ft)}),lt.size===0){rt(U);return}setTimeout(Dt,10)}$t.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let Te=null;function Ye(U){Te&&Te(U)}function sn(){Se.stop()}function Ee(){Se.start()}let Se=new Uf;Se.setAnimationLoop(Ye),typeof self<"u"&&Se.setContext(self),this.setAnimationLoop=function(U){Te=U,le.setAnimationLoop(U),U===null?Se.stop():Se.start()},le.addEventListener("sessionstart",sn),le.addEventListener("sessionend",Ee),this.render=function(U,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(Q),Q=le.getCamera()),U.isScene===!0&&U.onBeforeRender(E,U,Q,D),y=qt.get(U,L.length),y.init(),L.push(y),zt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),tt.setFromProjectionMatrix(zt),St=this.localClippingEnabled,pt=oe.init(this.clippingPlanes,St),w=Nt.get(U,p.length),w.init(),p.push(w),Cn(U,Q,0,E.sortObjects),w.finish(),E.sortObjects===!0&&w.sort(ht,nt),this.info.render.frame++,pt===!0&&oe.beginShadows();let st=y.state.shadowsArray;if(gt.render(st,U,Q),pt===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset(),Me.render(w,U),y.setupLights(E._useLegacyLights),Q.isArrayCamera){let lt=Q.cameras;for(let rt=0,Dt=lt.length;rt<Dt;rt++){let Ft=lt[rt];Gr(w,U,Ft,Ft.viewport)}}else Gr(w,U,Q);D!==null&&(F.updateMultisampleRenderTarget(D),F.updateRenderTargetMipmap(D)),U.isScene===!0&&U.onAfterRender(E,U,Q),Bt.resetDefaultState(),et=-1,A=null,L.pop(),L.length>0?y=L[L.length-1]:y=null,p.pop(),p.length>0?w=p[p.length-1]:w=null};function Cn(U,Q,st,lt){if(U.visible===!1)return;if(U.layers.test(Q.layers)){if(U.isGroup)st=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(Q);else if(U.isLight)y.pushLight(U),U.castShadow&&y.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||tt.intersectsSprite(U)){lt&&ie.setFromMatrixPosition(U.matrixWorld).applyMatrix4(zt);let Ft=Mt.update(U),Lt=U.material;Lt.visible&&w.push(U,Ft,Lt,st,ie.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||tt.intersectsObject(U))){let Ft=Mt.update(U),Lt=U.material;if(lt&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),ie.copy(U.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),ie.copy(Ft.boundingSphere.center)),ie.applyMatrix4(U.matrixWorld).applyMatrix4(zt)),Array.isArray(Lt)){let Wt=Ft.groups;for(let se=0,Jt=Wt.length;se<Jt;se++){let te=Wt[se],Ie=Lt[te.materialIndex];Ie&&Ie.visible&&w.push(U,Ft,Ie,st,ie.z,te)}}else Lt.visible&&w.push(U,Ft,Lt,st,ie.z,null)}}let Dt=U.children;for(let Ft=0,Lt=Dt.length;Ft<Lt;Ft++)Cn(Dt[Ft],Q,st,lt)}function Gr(U,Q,st,lt){let rt=U.opaque,Dt=U.transmissive,Ft=U.transparent;y.setupLightsView(st),pt===!0&&oe.setGlobalState(E.clippingPlanes,st),Dt.length>0&&Bn(rt,Dt,Q,st),lt&&Gt.viewport(P.copy(lt)),rt.length>0&&gs(rt,Q,st),Dt.length>0&&gs(Dt,Q,st),Ft.length>0&&gs(Ft,Q,st),Gt.buffers.depth.setTest(!0),Gt.buffers.depth.setMask(!0),Gt.buffers.color.setMask(!0),Gt.setPolygonOffset(!1)}function Bn(U,Q,st,lt){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;let Dt=ee.isWebGL2;It===null&&(It=new xi(1,1,{generateMipmaps:!0,type:$t.has("EXT_color_buffer_half_float")?Ir:Fi,minFilter:Pr,samples:Dt?4:0})),E.getDrawingBufferSize(ne),Dt?It.setSize(ne.x,ne.y):It.setSize(Lc(ne.x),Lc(ne.y));let Ft=E.getRenderTarget();E.setRenderTarget(It),E.getClearColor($),B=E.getClearAlpha(),B<1&&E.setClearColor(16777215,.5),E.clear();let Lt=E.toneMapping;E.toneMapping=Oi,gs(U,st,lt),F.updateMultisampleRenderTarget(It),F.updateRenderTargetMipmap(It);let Wt=!1;for(let se=0,Jt=Q.length;se<Jt;se++){let te=Q[se],Ie=te.object,ln=te.geometry,qe=te.material,Ae=te.group;if(qe.side===Xn&&Ie.layers.test(lt.layers)){let ue=qe.side;qe.side=dn,qe.needsUpdate=!0,kn(Ie,st,lt,ln,qe,Ae),qe.side=ue,qe.needsUpdate=!0,Wt=!0}}Wt===!0&&(F.updateMultisampleRenderTarget(It),F.updateRenderTargetMipmap(It)),E.setRenderTarget(Ft),E.setClearColor($,B),E.toneMapping=Lt}function gs(U,Q,st){let lt=Q.isScene===!0?Q.overrideMaterial:null;for(let rt=0,Dt=U.length;rt<Dt;rt++){let Ft=U[rt],Lt=Ft.object,Wt=Ft.geometry,se=lt===null?Ft.material:lt,Jt=Ft.group;Lt.layers.test(st.layers)&&kn(Lt,Q,st,Wt,se,Jt)}}function kn(U,Q,st,lt,rt,Dt){U.onBeforeRender(E,Q,st,lt,rt,Dt),U.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),rt.onBeforeRender(E,Q,st,lt,U,Dt),rt.transparent===!0&&rt.side===Xn&&rt.forceSinglePass===!1?(rt.side=dn,rt.needsUpdate=!0,E.renderBufferDirect(st,Q,lt,rt,U,Dt),rt.side=zi,rt.needsUpdate=!0,E.renderBufferDirect(st,Q,lt,rt,U,Dt),rt.side=Xn):E.renderBufferDirect(st,Q,lt,rt,U,Dt),U.onAfterRender(E,Q,st,lt,rt,Dt)}function xs(U,Q,st){Q.isScene!==!0&&(Q=Kt);let lt=ae.get(U),rt=y.state.lights,Dt=y.state.shadowsArray,Ft=rt.state.version,Lt=Ht.getParameters(U,rt.state,Dt,Q,st),Wt=Ht.getProgramCacheKey(Lt),se=lt.programs;lt.environment=U.isMeshStandardMaterial?Q.environment:null,lt.fog=Q.fog,lt.envMap=(U.isMeshStandardMaterial?at:R).get(U.envMap||lt.environment),se===void 0&&(U.addEventListener("dispose",Pt),se=new Map,lt.programs=se);let Jt=se.get(Wt);if(Jt!==void 0){if(lt.currentProgram===Jt&&lt.lightsStateVersion===Ft)return Kn(U,Lt),Jt}else Lt.uniforms=Ht.getUniforms(U),U.onBuild(st,Lt,E),U.onBeforeCompile(Lt,E),Jt=Ht.acquireProgram(Lt,Wt),se.set(Wt,Jt),lt.uniforms=Lt.uniforms;let te=lt.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(te.clippingPlanes=oe.uniform),Kn(U,Lt),lt.needsLights=Hi(U),lt.lightsStateVersion=Ft,lt.needsLights&&(te.ambientLightColor.value=rt.state.ambient,te.lightProbe.value=rt.state.probe,te.directionalLights.value=rt.state.directional,te.directionalLightShadows.value=rt.state.directionalShadow,te.spotLights.value=rt.state.spot,te.spotLightShadows.value=rt.state.spotShadow,te.rectAreaLights.value=rt.state.rectArea,te.ltc_1.value=rt.state.rectAreaLTC1,te.ltc_2.value=rt.state.rectAreaLTC2,te.pointLights.value=rt.state.point,te.pointLightShadows.value=rt.state.pointShadow,te.hemisphereLights.value=rt.state.hemi,te.directionalShadowMap.value=rt.state.directionalShadowMap,te.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,te.spotShadowMap.value=rt.state.spotShadowMap,te.spotLightMatrix.value=rt.state.spotLightMatrix,te.spotLightMap.value=rt.state.spotLightMap,te.pointShadowMap.value=rt.state.pointShadowMap,te.pointShadowMatrix.value=rt.state.pointShadowMatrix),lt.currentProgram=Jt,lt.uniformsList=null,Jt}function _s(U){if(U.uniformsList===null){let Q=U.currentProgram.getUniforms();U.uniformsList=Ks.seqWithValue(Q.seq,U.uniforms)}return U.uniformsList}function Kn(U,Q){let st=ae.get(U);st.outputColorSpace=Q.outputColorSpace,st.batching=Q.batching,st.instancing=Q.instancing,st.instancingColor=Q.instancingColor,st.skinning=Q.skinning,st.morphTargets=Q.morphTargets,st.morphNormals=Q.morphNormals,st.morphColors=Q.morphColors,st.morphTargetsCount=Q.morphTargetsCount,st.numClippingPlanes=Q.numClippingPlanes,st.numIntersection=Q.numClipIntersection,st.vertexAlphas=Q.vertexAlphas,st.vertexTangents=Q.vertexTangents,st.toneMapping=Q.toneMapping}function ys(U,Q,st,lt,rt){Q.isScene!==!0&&(Q=Kt),F.resetTextureUnits();let Dt=Q.fog,Ft=lt.isMeshStandardMaterial?Q.environment:null,Lt=D===null?E.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:gi,Wt=(lt.isMeshStandardMaterial?at:R).get(lt.envMap||Ft),se=lt.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Jt=!!st.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),te=!!st.morphAttributes.position,Ie=!!st.morphAttributes.normal,ln=!!st.morphAttributes.color,qe=Oi;lt.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(qe=E.toneMapping);let Ae=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,ue=Ae!==void 0?Ae.length:0,kt=ae.get(lt),Vi=y.state.lights;if(pt===!0&&(St===!0||U!==A)){let He=U===A&&lt.id===et;oe.setState(lt,U,He)}let Le=!1;lt.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Vi.state.version||kt.outputColorSpace!==Lt||rt.isBatchedMesh&&kt.batching===!1||!rt.isBatchedMesh&&kt.batching===!0||rt.isInstancedMesh&&kt.instancing===!1||!rt.isInstancedMesh&&kt.instancing===!0||rt.isSkinnedMesh&&kt.skinning===!1||!rt.isSkinnedMesh&&kt.skinning===!0||rt.isInstancedMesh&&kt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&kt.instancingColor===!1&&rt.instanceColor!==null||kt.envMap!==Wt||lt.fog===!0&&kt.fog!==Dt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==oe.numPlanes||kt.numIntersection!==oe.numIntersection)||kt.vertexAlphas!==se||kt.vertexTangents!==Jt||kt.morphTargets!==te||kt.morphNormals!==Ie||kt.morphColors!==ln||kt.toneMapping!==qe||ee.isWebGL2===!0&&kt.morphTargetsCount!==ue)&&(Le=!0):(Le=!0,kt.__version=lt.version);let Pn=kt.currentProgram;Le===!0&&(Pn=xs(lt,Q,rt));let _e=!1,jn=!1,yn=!1,Ce=Pn.getUniforms(),Ue=kt.uniforms;if(Gt.useProgram(Pn.program)&&(_e=!0,jn=!0,yn=!0),lt.id!==et&&(et=lt.id,jn=!0),_e||A!==U){Ce.setValue(ot,"projectionMatrix",U.projectionMatrix),Ce.setValue(ot,"viewMatrix",U.matrixWorldInverse);let He=Ce.map.cameraPosition;He!==void 0&&He.setValue(ot,ie.setFromMatrixPosition(U.matrixWorld)),ee.logarithmicDepthBuffer&&Ce.setValue(ot,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Ce.setValue(ot,"isOrthographic",U.isOrthographicCamera===!0),A!==U&&(A=U,jn=!0,yn=!0)}if(rt.isSkinnedMesh){Ce.setOptional(ot,rt,"bindMatrix"),Ce.setOptional(ot,rt,"bindMatrixInverse");let He=rt.skeleton;He&&(ee.floatVertexTextures?(He.boneTexture===null&&He.computeBoneTexture(),Ce.setValue(ot,"boneTexture",He.boneTexture,F)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}rt.isBatchedMesh&&(Ce.setOptional(ot,rt,"batchingTexture"),Ce.setValue(ot,"batchingTexture",rt._matricesTexture,F));let vn=st.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0&&ee.isWebGL2===!0)&&ce.update(rt,st,Pn),(jn||kt.receiveShadow!==rt.receiveShadow)&&(kt.receiveShadow=rt.receiveShadow,Ce.setValue(ot,"receiveShadow",rt.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(Ue.envMap.value=Wt,Ue.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),jn&&(Ce.setValue(ot,"toneMappingExposure",E.toneMappingExposure),kt.needsLights&&Mo(Ue,yn),Dt&&lt.fog===!0&&wt.refreshFogUniforms(Ue,Dt),wt.refreshMaterialUniforms(Ue,lt,J,I,It),Ks.upload(ot,_s(kt),Ue,F)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Ks.upload(ot,_s(kt),Ue,F),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Ce.setValue(ot,"center",rt.center),Ce.setValue(ot,"modelViewMatrix",rt.modelViewMatrix),Ce.setValue(ot,"normalMatrix",rt.normalMatrix),Ce.setValue(ot,"modelMatrix",rt.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){let He=lt.uniformsGroups;for(let ni=0,Mi=He.length;ni<Mi;ni++)if(ee.isWebGL2){let ii=He[ni];be.update(ii,Pn),be.bind(ii,Pn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Pn}function Mo(U,Q){U.ambientLightColor.needsUpdate=Q,U.lightProbe.needsUpdate=Q,U.directionalLights.needsUpdate=Q,U.directionalLightShadows.needsUpdate=Q,U.pointLights.needsUpdate=Q,U.pointLightShadows.needsUpdate=Q,U.spotLights.needsUpdate=Q,U.spotLightShadows.needsUpdate=Q,U.rectAreaLights.needsUpdate=Q,U.hemisphereLights.needsUpdate=Q}function Hi(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(U,Q,st){ae.get(U.texture).__webglTexture=Q,ae.get(U.depthTexture).__webglTexture=st;let lt=ae.get(U);lt.__hasExternalTextures=!0,lt.__hasExternalTextures&&(lt.__autoAllocateDepthBuffer=st===void 0,lt.__autoAllocateDepthBuffer||$t.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),lt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(U,Q){let st=ae.get(U);st.__webglFramebuffer=Q,st.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(U,Q=0,st=0){D=U,W=Q,k=st;let lt=!0,rt=null,Dt=!1,Ft=!1;if(U){let Wt=ae.get(U);Wt.__useDefaultFramebuffer!==void 0?(Gt.bindFramebuffer(ot.FRAMEBUFFER,null),lt=!1):Wt.__webglFramebuffer===void 0?F.setupRenderTarget(U):Wt.__hasExternalTextures&&F.rebindTextures(U,ae.get(U.texture).__webglTexture,ae.get(U.depthTexture).__webglTexture);let se=U.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(Ft=!0);let Jt=ae.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Jt[Q])?rt=Jt[Q][st]:rt=Jt[Q],Dt=!0):ee.isWebGL2&&U.samples>0&&F.useMultisampledRTT(U)===!1?rt=ae.get(U).__webglMultisampledFramebuffer:Array.isArray(Jt)?rt=Jt[st]:rt=Jt,P.copy(U.viewport),O.copy(U.scissor),Y=U.scissorTest}else P.copy(V).multiplyScalar(J).floor(),O.copy(ut).multiplyScalar(J).floor(),Y=bt;if(Gt.bindFramebuffer(ot.FRAMEBUFFER,rt)&&ee.drawBuffers&&lt&&Gt.drawBuffers(U,rt),Gt.viewport(P),Gt.scissor(O),Gt.setScissorTest(Y),Dt){let Wt=ae.get(U.texture);ot.framebufferTexture2D(ot.FRAMEBUFFER,ot.COLOR_ATTACHMENT0,ot.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Wt.__webglTexture,st)}else if(Ft){let Wt=ae.get(U.texture),se=Q||0;ot.framebufferTextureLayer(ot.FRAMEBUFFER,ot.COLOR_ATTACHMENT0,Wt.__webglTexture,st||0,se)}et=-1},this.readRenderTargetPixels=function(U,Q,st,lt,rt,Dt,Ft){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=ae.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ft!==void 0&&(Lt=Lt[Ft]),Lt){Gt.bindFramebuffer(ot.FRAMEBUFFER,Lt);try{let Wt=U.texture,se=Wt.format,Jt=Wt.type;if(se!==Yn&&Ut.convert(se)!==ot.getParameter(ot.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let te=Jt===Ir&&($t.has("EXT_color_buffer_half_float")||ee.isWebGL2&&$t.has("EXT_color_buffer_float"));if(Jt!==Fi&&Ut.convert(Jt)!==ot.getParameter(ot.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Jt===Ui&&(ee.isWebGL2||$t.has("OES_texture_float")||$t.has("WEBGL_color_buffer_float")))&&!te){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=U.width-lt&&st>=0&&st<=U.height-rt&&ot.readPixels(Q,st,lt,rt,Ut.convert(se),Ut.convert(Jt),Dt)}finally{let Wt=D!==null?ae.get(D).__webglFramebuffer:null;Gt.bindFramebuffer(ot.FRAMEBUFFER,Wt)}}},this.copyFramebufferToTexture=function(U,Q,st=0){let lt=Math.pow(2,-st),rt=Math.floor(Q.image.width*lt),Dt=Math.floor(Q.image.height*lt);F.setTexture2D(Q,0),ot.copyTexSubImage2D(ot.TEXTURE_2D,st,0,0,U.x,U.y,rt,Dt),Gt.unbindTexture()},this.copyTextureToTexture=function(U,Q,st,lt=0){let rt=Q.image.width,Dt=Q.image.height,Ft=Ut.convert(st.format),Lt=Ut.convert(st.type);F.setTexture2D(st,0),ot.pixelStorei(ot.UNPACK_FLIP_Y_WEBGL,st.flipY),ot.pixelStorei(ot.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),ot.pixelStorei(ot.UNPACK_ALIGNMENT,st.unpackAlignment),Q.isDataTexture?ot.texSubImage2D(ot.TEXTURE_2D,lt,U.x,U.y,rt,Dt,Ft,Lt,Q.image.data):Q.isCompressedTexture?ot.compressedTexSubImage2D(ot.TEXTURE_2D,lt,U.x,U.y,Q.mipmaps[0].width,Q.mipmaps[0].height,Ft,Q.mipmaps[0].data):ot.texSubImage2D(ot.TEXTURE_2D,lt,U.x,U.y,Ft,Lt,Q.image),lt===0&&st.generateMipmaps&&ot.generateMipmap(ot.TEXTURE_2D),Gt.unbindTexture()},this.copyTextureToTexture3D=function(U,Q,st,lt,rt=0){if(E.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Dt=U.max.x-U.min.x+1,Ft=U.max.y-U.min.y+1,Lt=U.max.z-U.min.z+1,Wt=Ut.convert(lt.format),se=Ut.convert(lt.type),Jt;if(lt.isData3DTexture)F.setTexture3D(lt,0),Jt=ot.TEXTURE_3D;else if(lt.isDataArrayTexture||lt.isCompressedArrayTexture)F.setTexture2DArray(lt,0),Jt=ot.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}ot.pixelStorei(ot.UNPACK_FLIP_Y_WEBGL,lt.flipY),ot.pixelStorei(ot.UNPACK_PREMULTIPLY_ALPHA_WEBGL,lt.premultiplyAlpha),ot.pixelStorei(ot.UNPACK_ALIGNMENT,lt.unpackAlignment);let te=ot.getParameter(ot.UNPACK_ROW_LENGTH),Ie=ot.getParameter(ot.UNPACK_IMAGE_HEIGHT),ln=ot.getParameter(ot.UNPACK_SKIP_PIXELS),qe=ot.getParameter(ot.UNPACK_SKIP_ROWS),Ae=ot.getParameter(ot.UNPACK_SKIP_IMAGES),ue=st.isCompressedTexture?st.mipmaps[rt]:st.image;ot.pixelStorei(ot.UNPACK_ROW_LENGTH,ue.width),ot.pixelStorei(ot.UNPACK_IMAGE_HEIGHT,ue.height),ot.pixelStorei(ot.UNPACK_SKIP_PIXELS,U.min.x),ot.pixelStorei(ot.UNPACK_SKIP_ROWS,U.min.y),ot.pixelStorei(ot.UNPACK_SKIP_IMAGES,U.min.z),st.isDataTexture||st.isData3DTexture?ot.texSubImage3D(Jt,rt,Q.x,Q.y,Q.z,Dt,Ft,Lt,Wt,se,ue.data):st.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ot.compressedTexSubImage3D(Jt,rt,Q.x,Q.y,Q.z,Dt,Ft,Lt,Wt,ue.data)):ot.texSubImage3D(Jt,rt,Q.x,Q.y,Q.z,Dt,Ft,Lt,Wt,se,ue),ot.pixelStorei(ot.UNPACK_ROW_LENGTH,te),ot.pixelStorei(ot.UNPACK_IMAGE_HEIGHT,Ie),ot.pixelStorei(ot.UNPACK_SKIP_PIXELS,ln),ot.pixelStorei(ot.UNPACK_SKIP_ROWS,qe),ot.pixelStorei(ot.UNPACK_SKIP_IMAGES,Ae),rt===0&&lt.generateMipmaps&&ot.generateMipmap(Jt),Gt.unbindTexture()},this.initTexture=function(U){U.isCubeTexture?F.setTextureCube(U,0):U.isData3DTexture?F.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?F.setTexture2DArray(U,0):F.setTexture2D(U,0),Gt.unbindTexture()},this.resetState=function(){W=0,k=0,D=null,Gt.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===fl?"display-p3":"srgb",e.unpackColorSpace=Re.workingColorSpace===fo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===an?cs:Rf}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===cs?an:gi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},$c=class extends Ur{};$c.prototype.isWebGL1Renderer=!0;var so=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new me(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ro=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Nr=class extends on{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xs=new We,mf=new We,Fa=[],gf=new _i,M1=new We,Er=new Ge,Ar=new ls,ir=class extends Ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Nr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,M1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xs),gf.copy(t.boundingBox).applyMatrix4(Xs),this.boundingBox.union(gf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ls),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xs),Ar.copy(t.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Ar)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ar.copy(this.boundingSphere),Ar.applyMatrix4(n),t.ray.intersectsSphere(Ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xs),mf.multiplyMatrices(n,Xs),Er.matrixWorld=mf,Er.raycast(t,Fa);for(let c=0,a=Fa.length;c<a;c++){let l=Fa[c];l.instanceId=r,l.object=this,e.push(l)}Fa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Nr(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ao=class i extends wn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],c=[],a=[],l=[],h=new j,u=new ge;c.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let g=0,f=3;g<=e;g++,f+=3){let _=n+g/e*s;h.x=t*Math.cos(_),h.y=t*Math.sin(_),c.push(h.x,h.y,h.z),a.push(0,0,1),u.x=(c[f]/t+1)/2,u.y=(c[f+1]/t+1)/2,l.push(u.x,u.y)}for(let g=1;g<=e;g++)r.push(g,g+1,0);this.setIndex(r),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(a,3)),this.setAttribute("uv",new Fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},An=class i extends wn{constructor(t=1,e=1,n=1,s=32,r=1,c=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:c,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],g=[],f=[],_=[],T=0,w=[],y=n/2,p=0;L(),c===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Fe(g,3)),this.setAttribute("normal",new Fe(f,3)),this.setAttribute("uv",new Fe(_,2));function L(){let N=new j,W=new j,k=0,D=(e-t)/n;for(let et=0;et<=r;et++){let A=[],P=et/r,O=P*(e-t)+t;for(let Y=0;Y<=s;Y++){let $=Y/s,B=$*l+a,X=Math.sin(B),I=Math.cos(B);W.x=O*X,W.y=-P*n+y,W.z=O*I,g.push(W.x,W.y,W.z),N.set(X,D,I).normalize(),f.push(N.x,N.y,N.z),_.push($,1-P),A.push(T++)}w.push(A)}for(let et=0;et<s;et++)for(let A=0;A<r;A++){let P=w[A][et],O=w[A+1][et],Y=w[A+1][et+1],$=w[A][et+1];u.push(P,O,$),u.push(O,Y,$),k+=6}h.addGroup(p,k,0),p+=k}function E(N){let W=T,k=new ge,D=new j,et=0,A=N===!0?t:e,P=N===!0?1:-1;for(let Y=1;Y<=s;Y++)g.push(0,y*P,0),f.push(0,P,0),_.push(.5,.5),T++;let O=T;for(let Y=0;Y<=s;Y++){let B=Y/s*l+a,X=Math.cos(B),I=Math.sin(B);D.x=A*I,D.y=y*P,D.z=A*X,g.push(D.x,D.y,D.z),f.push(0,P,0),k.x=X*.5+.5,k.y=I*.5*P+.5,_.push(k.x,k.y),T++}for(let Y=0;Y<s;Y++){let $=W+Y,B=O+Y;N===!0?u.push(B,B+1,$):u.push(B+1,B,$),et+=3}h.addGroup(p,et,N===!0?1:2),p+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Or=class i extends An{constructor(t=1,e=1,n=32,s=1,r=!1,c=0,a=Math.PI*2){super(0,t,e,n,s,r,c,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:c,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zc=class i extends wn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],c=[];a(s),h(n),u(),this.setAttribute("position",new Fe(r,3)),this.setAttribute("normal",new Fe(r.slice(),3)),this.setAttribute("uv",new Fe(c,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(L){let E=new j,N=new j,W=new j;for(let k=0;k<e.length;k+=3)_(e[k+0],E),_(e[k+1],N),_(e[k+2],W),l(E,N,W,L)}function l(L,E,N,W){let k=W+1,D=[];for(let et=0;et<=k;et++){D[et]=[];let A=L.clone().lerp(N,et/k),P=E.clone().lerp(N,et/k),O=k-et;for(let Y=0;Y<=O;Y++)Y===0&&et===k?D[et][Y]=A:D[et][Y]=A.clone().lerp(P,Y/O)}for(let et=0;et<k;et++)for(let A=0;A<2*(k-et)-1;A++){let P=Math.floor(A/2);A%2===0?(f(D[et][P+1]),f(D[et+1][P]),f(D[et][P])):(f(D[et][P+1]),f(D[et+1][P+1]),f(D[et+1][P]))}}function h(L){let E=new j;for(let N=0;N<r.length;N+=3)E.x=r[N+0],E.y=r[N+1],E.z=r[N+2],E.normalize().multiplyScalar(L),r[N+0]=E.x,r[N+1]=E.y,r[N+2]=E.z}function u(){let L=new j;for(let E=0;E<r.length;E+=3){L.x=r[E+0],L.y=r[E+1],L.z=r[E+2];let N=y(L)/2/Math.PI+.5,W=p(L)/Math.PI+.5;c.push(N,1-W)}T(),g()}function g(){for(let L=0;L<c.length;L+=6){let E=c[L+0],N=c[L+2],W=c[L+4],k=Math.max(E,N,W),D=Math.min(E,N,W);k>.9&&D<.1&&(E<.2&&(c[L+0]+=1),N<.2&&(c[L+2]+=1),W<.2&&(c[L+4]+=1))}}function f(L){r.push(L.x,L.y,L.z)}function _(L,E){let N=L*3;E.x=t[N+0],E.y=t[N+1],E.z=t[N+2]}function T(){let L=new j,E=new j,N=new j,W=new j,k=new ge,D=new ge,et=new ge;for(let A=0,P=0;A<r.length;A+=9,P+=6){L.set(r[A+0],r[A+1],r[A+2]),E.set(r[A+3],r[A+4],r[A+5]),N.set(r[A+6],r[A+7],r[A+8]),k.set(c[P+0],c[P+1]),D.set(c[P+2],c[P+3]),et.set(c[P+4],c[P+5]),W.copy(L).add(E).add(N).divideScalar(3);let O=y(W);w(k,P+0,L,O),w(D,P+2,E,O),w(et,P+4,N,O)}}function w(L,E,N,W){W<0&&L.x===1&&(c[E]=L.x-1),N.x===0&&N.z===0&&(c[E]=W/2/Math.PI+.5)}function y(L){return Math.atan2(L.z,-L.x)}function p(L){return Math.atan2(-L.y,Math.sqrt(L.x*L.x+L.z*L.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var sr=class i extends Zc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var us=class i extends wn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,c=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:c,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(c+a,Math.PI),h=0,u=[],g=new j,f=new j,_=[],T=[],w=[],y=[];for(let p=0;p<=n;p++){let L=[],E=p/n,N=0;p===0&&c===0?N=.5/e:p===n&&l===Math.PI&&(N=-.5/e);for(let W=0;W<=e;W++){let k=W/e;g.x=-t*Math.cos(s+k*r)*Math.sin(c+E*a),g.y=t*Math.cos(c+E*a),g.z=t*Math.sin(s+k*r)*Math.sin(c+E*a),T.push(g.x,g.y,g.z),f.copy(g).normalize(),w.push(f.x,f.y,f.z),y.push(k+N,1-E),L.push(h++)}u.push(L)}for(let p=0;p<n;p++)for(let L=0;L<e;L++){let E=u[p][L+1],N=u[p][L],W=u[p+1][L],k=u[p+1][L+1];(p!==0||c>0)&&_.push(E,N,k),(p!==n-1||l<Math.PI)&&_.push(N,W,k)}this.setIndex(_),this.setAttribute("position",new Fe(T,3)),this.setAttribute("normal",new Fe(w,3)),this.setAttribute("uv",new Fe(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Rn=class i extends wn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let c=[],a=[],l=[],h=[],u=new j,g=new j,f=new j;for(let _=0;_<=n;_++)for(let T=0;T<=s;T++){let w=T/s*r,y=_/n*Math.PI*2;g.x=(t+e*Math.cos(y))*Math.cos(w),g.y=(t+e*Math.cos(y))*Math.sin(w),g.z=e*Math.sin(y),a.push(g.x,g.y,g.z),u.x=t*Math.cos(w),u.y=t*Math.sin(w),f.subVectors(g,u).normalize(),l.push(f.x,f.y,f.z),h.push(T/s),h.push(_/n)}for(let _=1;_<=n;_++)for(let T=1;T<=s;T++){let w=(s+1)*_+T-1,y=(s+1)*(_-1)+T-1,p=(s+1)*(_-1)+T,L=(s+1)*_+T;c.push(w,y,L),c.push(y,p,L)}this.setIndex(c),this.setAttribute("position",new Fe(a,3)),this.setAttribute("normal",new Fe(l,3)),this.setAttribute("uv",new Fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ds=class extends hs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cf,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function za(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function b1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var rr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let c;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}c=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}c=n,n=0;break e}break n}for(;n<c;){let a=n+c>>>1;t<e[a]?c=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let c=0;c!==s;++c)e[c]=n[r+c];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jc=class extends rr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wh,endingEnd:wh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,c=t+1,a=s[r],l=s[c];if(a===void 0)switch(this.getSettings_().endingStart){case Th:r=t,a=2*e-n;break;case Eh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Th:c=t,l=2*n-e;break;case Eh:c=1,l=n+s[1]-s[0];break;default:c=t-1,l=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*u,this._offsetNext=c*u}interpolate_(t,e,n,s){let r=this.resultBuffer,c=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,u=this._offsetPrev,g=this._offsetNext,f=this._weightPrev,_=this._weightNext,T=(n-e)/(s-e),w=T*T,y=w*T,p=-f*y+2*f*w-f*T,L=(1+f)*y+(-1.5-2*f)*w+(-.5+f)*T+1,E=(-1-_)*y+(1.5+_)*w+.5*T,N=_*y-_*w;for(let W=0;W!==a;++W)r[W]=p*c[u+W]+L*c[h+W]+E*c[l+W]+N*c[g+W];return r}},Kc=class extends rr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,c=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,u=(n-e)/(s-e),g=1-u;for(let f=0;f!==a;++f)r[f]=c[h+f]*g+c[l+f]*u;return r}},jc=class extends rr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=za(e,this.TimeBufferType),this.values=za(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:za(t.times,Array),values:za(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ka:e=this.InterpolantFactoryMethodDiscrete;break;case Ga:e=this.InterpolantFactoryMethodLinear;break;case jo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ka;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return jo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,c=s-1;for(;r!==s&&n[r]<t;)++r;for(;c!==-1&&n[c]>e;)--c;if(++c,r!==0||c!==s){r>=c&&(c=Math.max(c,1),r=c-1);let a=this.getValueSize();this.times=n.slice(r,c),this.values=this.values.slice(r*a,c*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let c=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(c!==null&&c>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,c),t=!1;break}c=l}if(s!==void 0&&b1(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===jo,r=t.length-1,c=1;for(let a=1;a<r;++a){let l=!1,h=t[a],u=t[a+1];if(h!==u&&(a!==1||h!==t[0]))if(s)l=!0;else{let g=a*n,f=g-n,_=g+n;for(let T=0;T!==n;++T){let w=e[g+T];if(w!==e[f+T]||w!==e[_+T]){l=!0;break}}}if(l){if(a!==c){t[c]=t[a];let g=a*n,f=c*n;for(let _=0;_!==n;++_)e[f+_]=e[g+_]}++c}}if(r>0){t[c]=t[r];for(let a=r*n,l=c*n,h=0;h!==n;++h)e[l+h]=e[a+h];++c}return c!==t.length?(this.times=t.slice(0,c),this.values=e.slice(0,c*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Ga;var ps=class extends Jn{};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=ka;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Qc=class extends Jn{};Qc.prototype.ValueTypeName="color";var tl=class extends Jn{};tl.prototype.ValueTypeName="number";var el=class extends rr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,c=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),h=t*a;for(let u=h+a;h!==u;h+=4)Zn.slerpFlat(r,0,c,h-a,c,h,l);return r}},Fr=class extends Jn{InterpolantFactoryMethodLinear(t){return new el(this.times,this.values,this.getValueSize(),t)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.DefaultInterpolation=Ga;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Jn{};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=ka;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Jn{};nl.prototype.ValueTypeName="vector";var il=class{constructor(t,e,n){let s=this,r=!1,c=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,c,a),r=!0},this.itemEnd=function(u){c++,s.onProgress!==void 0&&s.onProgress(u,c,a),c===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,g){return h.push(u,g),this},this.removeHandler=function(u){let g=h.indexOf(u);return g!==-1&&h.splice(g,2),this},this.getHandler=function(u){for(let g=0,f=h.length;g<f;g+=2){let _=h[g],T=h[g+1];if(_.global&&(_.lastIndex=0),_.test(u))return T}return null}}},S1=new il,sl=class{constructor(t){this.manager=t!==void 0?t:S1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var oo=class extends cn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new me(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},co=class extends oo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Sc=new We,xf=new j,_f=new j,rl=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;xf.setFromMatrixPosition(t.matrixWorld),e.position.copy(xf),_f.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_f),e.updateMatrixWorld(),Sc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var al=class extends rl{constructor(){super(new eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lo=class extends oo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new al}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var dl="\\[\\]\\.:\\/",w1=new RegExp("["+dl+"]","g"),pl="[^"+dl+"]",T1="[^"+dl.replace("\\.","")+"]",E1=/((?:WC+[\/:])*)/.source.replace("WC",pl),A1=/(WCOD+)?/.source.replace("WCOD",T1),R1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pl),C1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pl),P1=new RegExp("^"+E1+A1+R1+C1+"$"),I1=["material","materials","bones","map"],ol=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(w1,"")}static parseTrackName(t){let e=P1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);I1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let c=0;c<r.length;c++){let a=r[c];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let c=t[s];if(c===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=r}else c.fromArray!==void 0&&c.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(l=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=ol;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var G1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function ml(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},c={},a=i[0].morphTargetsRelative,l=new wn,h=0;for(let u=0;u<i.length;++u){let g=i[u],f=0;if(e!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in g.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(g.attributes[_]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in g.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;c[_]===void 0&&(c[_]=[]),c[_].push(g.morphAttributes[_])}if(t){let _;if(e)_=g.index.count;else if(g.attributes.position!==void 0)_=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,_,u),h+=_}}if(e){let u=0,g=[];for(let f=0;f<i.length;++f){let _=i[f].index;for(let T=0;T<_.count;++T)g.push(_.getX(T)+u);u+=i[f].attributes.position.count}l.setIndex(g)}for(let u in r){let g=kf(r[u]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,g)}for(let u in c){let g=c[u][0].length;if(g===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<g;++f){let _=[];for(let w=0;w<c[u].length;++w)_.push(c[u][w][f]);let T=kf(_);if(!T)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(T)}}return l}function kf(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let u=i[h];if(u.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.array.length}let c=new t(r),a=0;for(let h=0;h<i.length;++h)c.set(i[h].array,a),a+=i[h].array.length;let l=new on(c,e,n);return s!==void 0&&(l.gpuType=s),l}var gl=(i,t,e)=>i+(t-i)*e;function Gf(){let n=[[-12,30,3.2,0],[33,58,3.2,0],[58,66,3.2,.8],[66,74,3.2,1.6],[74,84,3.2,2.4],[86.5,110,3.2,.8],[116,136,3.2,0],[139,165,3.2,0],[185.5,205,3.2,0],[207.5,214,1.2,0],[216.5,226,1.1,0],[228,285,3.2,0],[288,312,3.2,0],[315,345,3.2,0],[348,400,3.2,0]],s=[[169,0],[175,1],[181,2]].map(([y,p])=>({s:y,ph:p,x:0,hw:1.4,hl:2})),r=[],c=[],a=[],l=[],h=[[0,108.4,.8],[0,155,0]],u=[[2.2,47,0],[-2.2,200,0],[0,240,0]],g=[[-2.6,90,.8],[-2.6,119,0],[-2.6,162,0],[-2.6,188,0],[-2.6,238,0],[0,320,0]],f=(y,p,L=0,E=1)=>{for(let N=0;N<E;N++)r.push([y,L+N*1.1,p])},_=(y,p,L,E,N,W=0,k=0)=>{for(let D=0;D<N;D++){let et=N>1?D/(N-1):0;c.push([gl(y,L,et),W+.75+Math.sin(et*Math.PI)*k,gl(p,E,et)])}},T=(y,p,L,E,N,W,k)=>{for(let D=0;D<k;D++){let et=gl(N,W,k>1?D/(k-1):0),A=(et-y)/L,P=E/27;c.push([0,p+.75+(A<P?E*A-13.5*A*A:E*E/54-17*(A-P)**2),et,1])}};_(0,5,0,11,4),f(-1.2,16),f(0,16,0,2),f(1.2,16),T(29.4,0,7.3,10.6,30.4,33,3),a.push([0,42,0,2],[0,52,0,2.2]),_(-2,38,2,48,5),f(-2.3,55,0,2),f(2.3,55),_(0,60,0,82,8,1.4),f(2.2,70,1.6),f(-2.2,79,2.4,2),T(83.4,2.4,7.3,10.6,84.4,87.2,3),l.push([-1.6,96,.8],[1.6,103,.8]),_(1.6,93.5,1.6,97.5,3,.8),_(-1.6,101.5,-1.6,105,3,.8),T(107.6,1.7,7.3,16.2,109,115,5),f(-1.2,126,0,2),f(1.2,126,0,2),a.push([0,131,0,2]),T(135.4,0,9,10.6,136.4,138.8,3),a.push([-1,145,0,1.6],[1,150,0,1.8]),f(-2.4,143,0,3),f(2.4,148,0,2),T(154.2,.9,7.3,16.2,155.6,161.4,6),l.push([-2,159.5,0],[2,159.5,0]),s.forEach((y,p)=>c.push([0,.8,y.s+.8,0,p]));for(let y of[-2.75,-1.65,-.55,.55,1.65,2.75])f(y,194,0,2);_(0,189,0,192,3),a.push([0,201,0,2]),_(0,209,0,213,3),T(213.4,0,7.3,10.6,214.4,216.6,2),_(0,219.5,0,224.5,3),T(225.4,0,7.3,10.6,226.4,228.4,2),_(0,231,0,236,3),f(2.3,234,0,2),_(0,254,0,262,5),l.push([-1.9,268,0]),_(1.6,265.5,1.6,270,4),l.push([1.9,277,0]),_(-1.6,276,-1.6,280.5,4),T(284.4,0,8.2,10.6,285.4,288.2,3);for(let y of[-2.75,-1.65,-.55,.55,1.65,2.75])f(y,298);l.push([0,306,0]),_(-2.2,303,-2.2,308,4),T(311.4,0,8.2,10.6,312.4,315.2,3),l.push([-2.1,328,0],[-.3,328,0]),_(2.1,323.5,2.1,328,4),l.push([2.1,337,0],[.3,337,0]),_(-2.1,335.5,-2.1,340,4),T(344.4,0,8.2,10.6,345.4,348.4,3);for(let y of[-2.75,-1.65,-.55,.55,1.65,2.75])f(y,357,0,2);l.push([-1.9,366,0]),_(0,368,0,377,6);let w=[[0,36,0],[0,118,0],[0,318.5,0]];for(let y of[-.55,.55])f(y,47);for(let y of c)if(!y[3]&&y[4]==null)for(let p of n)y[2]>p[0]-.5&&y[2]<p[1]+.5&&Math.abs(y[0])<=p[2]&&(y[1]=Math.max(y[1],p[3]+.75));return{W:3.2,END:380,CHASE:250,seg:n,plats:s,crateDef:r,simitDef:c,geeseDef:a,thornDef:l,drumDef:h,nazarDef:u,bellDef:g,pepDef:w,awnDef:[],dolDef:[],tabDef:[],AY:.9,AV:13,keyDef:[2.7,112.6,6.7]}}var ki=(i,t,e)=>i+(t-i)*e;function Hf(){let n=[[-12,60,3.2,0],[63,84,3.2,0],[84,88,3.2,.8],[88,94,3.2,1.6],[120.5,172,3.2,0],[175,200,3.2,0],[220.5,296,3.2,0],[299,322,3.2,0],[325,362,3.2,0],[365.3,420,3.2,0]],s=[[204,0],[210,1],[216,2]].map(([O,Y])=>({s:O,ph:Y,x:0,hw:1.4,hl:2,d:0})),r=[[0,97.6,3.5],[-1.4,104.4,2],[1.4,111,2],[0,117.2,2]],c=.9,a=13,l=[],h=[],u=[],g=[],f=[],_=[],T=[[-2.1,181.5,0]],w=[[2.2,81,0],[0,255,0]],y=[[0,226,0]],p=[[-2.6,64.5,0],[-2.6,121.8,0],[-2.6,176,0],[-2.6,222,0],[-2.6,251,0],[0,327,0]],L=[-2.1,187,4.9],E=(O,Y,$=0,B=1,X=0)=>{for(let I=0;I<B;I++)l.push([O,$+I*1.1,Y,X])},N=(O,Y=1)=>{for(let $ of[-2.75,-1.65,-.55,.55,1.65,2.75])E($,O,0,Y)},W=(O,Y=4)=>{for(let $=0;$<Y;$++)for(let B=0;B<=$;B++)E((B-$/2)*1.4,O+$*1.35,0,1,1)},k=(O,Y,$,B,X,I=0)=>{for(let J=0;J<X;J++){let ht=X>1?J/(X-1):0;h.push([ki(O,$,ht),I+.75,ki(Y,B,ht)])}},D=(O,Y)=>{let $=Y/27;return O<$?Y*O-13.5*O*O:Y*Y/54-17*(O-$)**2},et=(O,Y,$,B,X,I,J,ht=0,nt=ht)=>{for(let V=0;V<J;V++){let ut=ki(X,I,J>1?V/(J-1):0);h.push([ki(ht,nt,J>1?V/(J-1):0),Y+.75+D((ut-O)/$,B),ut,1])}},A=(O,Y,$,B=0)=>u.push([O,Y,0,$,0]),P=(O,Y=1.9)=>u.push([0,O,0,Y,1]);k(0,6,0,11,3),f.push([0,14],[1.5,18],[0,22]),W(27),A(-1,36,1.2),A(1,39,1.2),k(-1.8,34,1.8,42,5),N(46,2),k(0,49,0,54,4),et(59.4,0,7.3,10.6,60.4,63,3),P(71),P(79),k(0,66.2,0,67.6,2),k(0,74.4,0,75.8,2),k(0,82,0,83.4,2),k(0,85.5,0,92,3,1.6);for(let O=0;O<3;O++){let Y=r[O],$=r[O+1],B=a/27+Math.sqrt(a*a/27/34),X=O?Y[1]:Y[1]-1.5,I=($[1]-X)/B;et(X,c,I,a,ki(X,$[1],.25),ki(X,$[1],.75),3,ki(Y[0],$[0],.25),ki(Y[0],$[0],.75))}f.push([0,127],[-1.5,131],[0,135]),W(149),A(-1.5,159,.8),A(0,161,1),A(1.5,163,.8),N(145,1),k(0,154,0,157,2),k(0,165,0,170,3),et(171.4,0,7.3,10.6,172.4,175,3),P(186,1.8),P(194,1.9),k(0,178,0,180,2),k(0,190.4,0,191.6,2),k(0,197,0,198,2),s.forEach((O,Y)=>h.push([0,.8,O.s+.8,0,Y])),N(231,2),g.push([-1.6,236.5,0],[0,239.5,0]),A(0,243,2),k(1.7,235,1.7,240,3),k(0,246,0,250,3),k(0,266,0,269,3),_.push([-1.55,279,1],[0,288.3,0],[1.55,316.5,1],[0,338.5,1],[1.3,345,1],[0,353,0],[-1.4,383,1]),k(1.7,276.5,1.7,281,3),et(286.6,0,8.2,10.6,287.2,290,3),et(295.4,0,8.2,10.6,296.4,299.2,3),k(0,304,0,307,3),N(309),k(-1.7,314.5,-1.7,318,3),et(321.4,0,8.2,10.6,322.4,325.2,3),k(-2.1,343,-2.1,347,3),et(351.3,0,8.2,10.6,352,354.6,3),et(361.4,0,8.2,10.6,362.4,365.4,3),N(375,2),k(1.7,381,1.7,385,3),k(0,389,0,393,3);for(let O of h)if(!O[3]&&O[4]==null)for(let Y of n)O[2]>Y[0]-.5&&O[2]<Y[1]+.5&&(O[1]=Math.max(O[1],Y[3]+.75));return{W:3.2,END:396,CHASE:262,seg:n,plats:s,crateDef:l,simitDef:h,geeseDef:u,thornDef:g,drumDef:T,nazarDef:w,bellDef:p,pepDef:y,awnDef:r,dolDef:f,tabDef:_,AY:c,AV:a,keyDef:L}}var po=(i,t,e)=>i+(t-i)*e;function Vf(){let n=[[-12,58,3.2,0],[61,104,3.2,0],[107.5,150,3.2,0],[170.5,222,3.2,0],[225.5,292,3.2,0],[295,320,3.2,0],[323,352,3.2,0],[355.3,420,3.2,0]],s=[[154,0],[160,1],[166,2]].map(([$,B])=>({s:$,ph:B,x:0,hw:1.4,hl:2,d:0})),r=[[38,44,1.95,.95,3.4],[47,53,-1.95,.95,3.4],[180,186,-1.95,.95,3.4],[189,195,1.95,.95,3.4],[257,263,1.95,.95,3.4]],c=[[66,100],[198,220]],a=[67,199],l=[[1.2,32],[-.6,175.5],[0,252]],h=[],u=[],g=[],f=[],_=[],T=[],w=[],y=[[0,114,0]],p=[[2.2,110,0],[-1.8,254.5,0]],L=[[0,124.5,0]],E=[[-2.6,63,0],[-2.6,109,0],[-2.6,172,0],[-2.6,227,0],[-2.6,264.5,0],[0,325,0]],N=[1.95,193.5,4.5],W=($,B,X=0,I=1)=>{for(let J=0;J<I;J++)h.push([$,X+J*1.1,B,0])},k=($,B=1)=>{for(let X of[-2.75,-1.65,-.55,.55,1.65,2.75])W(X,$,0,B)},D=($,B,X,I,J,ht=0,nt)=>{for(let V=0;V<J;V++){let ut=J>1?V/(J-1):0;u.push([po($,X,ut),ht+.75,po(B,I,ut),nt])}},et=($,B)=>{let X=B/27;return $<X?B*$-13.5*$*$:B*B/54-17*($-X)**2},A=($,B,X,I,J,ht,nt,V=0,ut=V)=>{for(let bt=0;bt<nt;bt++){let tt=po(J,ht,nt>1?bt/(nt-1):0);u.push([po(V,ut,nt>1?bt/(nt-1):0),B+.75+et((tt-$)/X,I),tt,1])}},P=($,B,X)=>g.push([$,B,0,X,0]),O=($,B=1.9)=>g.push([0,$,0,B,1]);D(0,5,0,10,3),W(-1.2,16),W(0,16,0,2),W(1.2,16),D(0,19,0,24,3),D(1.95,39,1.95,43,3,3.4,1),D(-1.95,49.5,-1.95,52.5,3,3.4,1),A(57.4,0,7.3,10.6,58.4,61,3),D(0,63,0,65,2),W(-1.5,72),W(1.5,76),W(-1.5,80),W(1.5,83),D(-1.5,70,1.5,78,4),f.push([-1.6,84,0],[1.6,90.5,0],[-1.6,97,0]),D(1.6,83,1.6,85,2),D(-1.6,89.5,-1.6,91.5,2),D(1.6,96,1.6,98,2),A(103.4,0,7.3,10.6,104.4,107,3),D(0,109.5,0,112,2),A(114,.9,7.3,16.2,115.5,121.5,5),D(0,127,0,131,3),P(0,139,1.8),k(144),D(0,134,0,137,2),D(0,146.5,0,148.5,2),s.forEach(($,B)=>u.push([0,.8,$.s+.8,0,B])),D(0,171.5,0,173,2),D(-1.95,181,-1.95,185,3,3.4,1),D(1.95,192,1.95,194.5,2,3.4,1);for(let $ of[202,207,212])W($%2?1.5:-1.5,$);f.push([-1.6,204,0],[1.6,210.5,0],[-1.6,217,0]),D(1.6,203,1.6,205,2),D(-1.6,209.5,-1.6,211.5,2),D(1.6,216,1.6,218,2),A(221.4,0,7.3,10.6,222.4,225,3),O(234.5),O(242,1.8),D(0,230.5,0,231.5,2),D(0,238.1,0,239.1,2),P(0,248,1.6),D(0,250,0,251,2),D(1.95,258,1.95,262,3,3.4,1),T.push([-1.55,277,1],[0,284.5,0],[1.55,305,1],[0,333.5,1],[1.4,339.5,1],[0,344.5,0],[-1.4,383,1]),f.push([-1.9,300,0],[2,362,0],[.3,362,0]),k(311),k(370,2),D(0,268,0,271,3),D(1.7,275.5,1.7,279,3),A(282.8,0,8.2,10.6,283.4,286.2,3),A(291.4,0,8.2,10.6,292.4,294.6,3),D(1.6,297.5,1.6,300.5,3),D(-1.7,303.5,-1.7,307,3),D(0,313,0,317,3),A(319.4,0,8.2,10.6,320.4,323.2,3),D(-2.1,331.5,-2.1,335,3),D(-1.9,338,-1.9,341,3),A(343,0,8.2,10.6,343.6,346.4,3),A(351.4,0,8.2,10.6,352.4,354.4,3),D(-2,360.5,-2,364,3),D(1.7,381,1.7,385,3),D(0,389,0,395,4);let Y=n.concat(r.map($=>[$[0],$[1],$[3],$[4],$[2]]));for(let $ of u)if(!$[3]&&$[4]==null){let B=-99;for(let X of Y)$[2]>X[0]-.5&&$[2]<X[1]+.5&&Math.abs($[0]-(X[4]||0))<=X[2]+.2&&(B=Math.max(B,X[3]));B>-50&&($[1]=Math.max($[1],B+.75))}return{W:3.2,END:400,CHASE:268,seg:n,plats:s,crateDef:h,simitDef:u,geeseDef:g,thornDef:f,drumDef:y,nazarDef:p,bellDef:E,pepDef:L,awnDef:w,dolDef:_,tabDef:T,AY:.9,AV:13,keyDef:N,raf:r,kay:c,cekDef:a,lokDef:l}}var mo=(i,t,e)=>i+(t-i)*e;function Wf(){let r=[[-12,58,3.2,6],[61,66,3.2,6],[66,92,3.2,6,0,3.6],[93.6,98.4,.85,3.2,0,null,1],[99,124,3.2,2.6,0,1.2],[125,129.4,.85,1.1,0,null,1],[130,152,3.2,1,0,0],[152,176,3.2,0],[196.5,238,3.2,0],[241.5,300,3.2,0],[303,328,3.2,0],[331,360,3.2,0],[363.3,428,3.2,0]],c=$=>{let B=-99;for(let X of r)$>=X[0]-.01&&$<=X[1]+.01&&(B=Math.max(B,X[5]!=null?X[3]+(X[5]-X[3])*($-X[0])/(X[1]-X[0]):X[3]));return B>-50?B:0},a=[[180,0],[186,1],[192,2]].map(([$,B])=>({s:$,ph:B,x:0,hw:1.4,hl:2,d:0})),l=[90.5,122.5],h=[],u=[],g=[],f=[],_=[],T=[],w=[],y=[[0,160,0]],p=[[2.2,47,6],[-1.8,258,0]],L=[[0,206.5,0]],E=[0,164.4,5.6],N=[[-2.6,62,6],[-2.6,100.5,c(100.5)],[-2.6,153,0],[-2.6,198,0],[-2.6,243,0],[-2.6,270,0],[0,333,0]],W=($,B,X=1)=>{for(let I=0;I<X;I++)h.push([$,c(B)+I*1.1,B,0])},k=($,B=1)=>{for(let X of[-2.75,-1.65,-.55,.55,1.65,2.75])W(X,$,B)},D=($,B,X,I,J,ht=0,nt)=>{for(let V=0;V<J;V++){let ut=J>1?V/(J-1):0;u.push([mo($,X,ut),ht+.75,mo(B,I,ut),nt])}},et=($,B)=>{let X=B/27;return $<X?B*$-13.5*$*$:B*B/54-17*($-X)**2},A=($,B,X,I,J,ht,nt,V=0,ut=V)=>{for(let bt=0;bt<nt;bt++){let tt=mo(J,ht,nt>1?bt/(nt-1):0);u.push([mo(V,ut,nt>1?bt/(nt-1):0),B+.75+et((tt-$)/X,I),tt,1])}},P=($,B,X)=>g.push([$,B,c(B),X,0]),O=($,B=1.9)=>g.push([0,$,0,B,1]),Y=($,B)=>f.push([$,B,c(B)]);D(0,5,0,10,3),W(-1.2,16),W(0,16,2),W(1.2,16),D(0,19,0,24,3),P(0,30,1.8),D(-1.8,34,1.8,42,5),P(0,41,2),D(0,45,0,50,3),k(52),D(0,53.5,0,56,2),A(57.4,6,7.3,10.6,58.4,61,3),D(0,62.5,0,65,2),D(0,68,0,72,3),Y(-1.6,75),Y(1.6,81),Y(-1.6,87),W(0,78),W(0,84),D(1.6,74,1.6,76,2),D(-1.6,80,-1.6,82,2),D(1.6,86,1.6,88,2),A(90.5,c(90.5),12,12.5,92.5,98.5,4),D(0,101,0,104,2),P(0,106,1.8),Y(1.6,111),Y(-1.6,117),D(-1.6,110,-1.6,112,2),D(1.6,116,1.6,118,2),A(122.5,c(122.5),12,12.5,124.5,130,4),D(0,132,0,136,3),Y(0,144.5),D(-1.8,139.5,-1.8,147,4),D(0,154,0,158,2),A(160,.9,7.3,16.2,161.5,167.5,5),D(0,170,0,175,3),a.forEach(($,B)=>u.push([0,.8,$.s+.8,0,B])),D(0,199,0,203,3),D(0,208,0,212,3),O(224),O(231.5,1.8),D(0,220,0,221,2),D(0,227.6,0,228.6,2),D(0,234.5,0,235.5,2),A(237.4,0,7.3,10.6,238.4,241,3),D(0,246,0,248,2),P(0,250.5,1.6),D(0,253,0,254,2),D(1.6,256,1.6,260,3),D(0,264,0,268,3),T.push([-1.55,285,1],[0,292.5,0],[1.55,313,1],[0,341.5,1],[1.4,347.5,1],[0,352.5,0],[-1.4,391,1]),f.push([-1.9,308,0],[2,370,0],[.3,370,0]),k(319),k(378,2),D(0,276,0,279,3),D(1.7,283.5,1.7,287,3),A(290.8,0,8.2,10.6,291.4,294.2,3),A(299.4,0,8.2,10.6,300.4,302.6,3),D(1.6,305.5,1.6,308.5,3),D(-1.7,311.5,-1.7,315,3),D(0,321,0,325,3),A(327.4,0,8.2,10.6,328.4,331.2,3),D(-2.1,339.5,-2.1,343,3),D(-1.9,346,-1.9,349,3),A(351,0,8.2,10.6,351.6,354.4,3),A(359.4,0,8.2,10.6,360.4,362.4,3),D(-2,368.5,-2,372,3),D(1.7,389,1.7,393,3),D(0,397,0,403,4);for(let $ of u)if(!$[3]&&$[4]==null){let B=-99;for(let X of r)$[2]>X[0]-.5&&$[2]<X[1]+.5&&(B=Math.max(B,c(Math.min(X[1],Math.max(X[0],$[2])))));B>-50&&($[1]=Math.max($[1],B+.75))}return{W:3.2,END:408,CHASE:276,seg:r,plats:a,crateDef:h,simitDef:u,geeseDef:g,thornDef:f,drumDef:y,nazarDef:p,bellDef:N,pepDef:L,awnDef:w,dolDef:_,tabDef:T,AY:.9,AV:13,keyDef:E,kzS:66,kzE:150,rampDef:l}}var go=(i,t,e)=>i+(t-i)*e;function Xf(){let n=[[-12,58,3.2,0],[61,104,3.2,0],[107.5,150,3.2,0],[170.5,222,3.2,0],[225.5,292,3.2,0],[295,320,3.2,0],[323,352,3.2,0],[355.3,420,3.2,0]],s=[[154,0],[160,1],[166,2]].map(([P,O])=>({s:P,ph:O,x:0,hw:1.4,hl:2,d:0})),r=[],c=[],a=[],l=[],h=[],u=[],g=[],f=[[34,3,1.7,.1,1],[70,3,1.9,.35,-1],[80,4,2.1,.7,1],[90,4,2.3,.15,-1],[98,3,2.5,.55,1],[180,4,2.4,.4,-1],[190,5,2.4,0,1],[200,4,2.6,.65,-1],[210,5,2.6,.3,1],[256,5,2.6,.2,1]],_=[[0,114,0]],T=[[2.2,40,0],[-1.8,254.5,0]],w=[[0,124.5,0]],y=[[-2.6,63,0],[-2.6,109,0],[-2.6,172,0],[-2.6,227,0],[-2.6,264.5,0],[0,325,0]],p=[0,118.4,5.6],L=(P,O,Y=0,$=1)=>{for(let B=0;B<$;B++)r.push([P,Y+B*1.1,O,0])},E=(P,O=1)=>{for(let Y of[-2.75,-1.65,-.55,.55,1.65,2.75])L(Y,P,0,O)},N=(P,O,Y,$,B,X=0,I)=>{for(let J=0;J<B;J++){let ht=B>1?J/(B-1):0;c.push([go(P,Y,ht),X+.75,go(O,$,ht),I])}},W=(P,O)=>{let Y=O/27;return P<Y?O*P-13.5*P*P:O*O/54-17*(P-Y)**2},k=(P,O,Y,$,B,X,I,J=0,ht=J)=>{for(let nt=0;nt<I;nt++){let V=go(B,X,I>1?nt/(I-1):0);c.push([go(J,ht,I>1?nt/(I-1):0),O+.75+W((V-P)/Y,$),V,1])}},D=(P,O,Y)=>a.push([P,O,0,Y,0]),et=(P,O=1.9)=>a.push([0,P,0,O,1]),A=(P,O)=>l.push([P,O,0]);return N(0,5,0,10,3),L(-1.2,16),L(0,16,0,2),L(1.2,16),N(0,19,0,24,3),N(0,27,0,30.5,3),N(0,38,0,42,3),A(-1.6,47),A(1.6,47),N(0,44,0,50,4),E(53),N(0,54.5,0,56,2),k(57.4,0,7.3,10.6,58.4,61,3),N(0,63,0,66,2),N(-1.6,73,-1.6,77,3),N(1.6,83,1.6,87,3),N(0,93,0,95,2),N(0,100.5,0,102,2),k(103.4,0,7.3,10.6,104.4,107,3),N(0,109.5,0,112,2),k(114,.9,7.3,16.2,115.5,121.5,5),N(0,127,0,131,3),D(0,139,1.8),E(144),N(0,134,0,137,2),N(0,146.5,0,148.5,2),s.forEach((P,O)=>c.push([0,.8,P.s+.8,0,O])),N(0,171.5,0,175,3),N(-1.8,183,-1.8,187,3),N(1.8,193,1.8,197,3),N(0,203,0,207,3),N(0,213,0,217,3),k(221.4,0,7.3,10.6,222.4,225,3),et(234.5),et(242,1.8),N(0,230.5,0,231.5,2),N(0,238.1,0,239.1,2),D(0,248,1.6),N(0,250,0,251,2),N(0,259,0,263,3),u.push([-1.55,277,1],[0,284.5,0],[1.55,305,1],[0,333.5,1],[1.4,339.5,1],[0,344.5,0],[-1.4,383,1]),l.push([-1.9,300,0],[2,362,0],[.3,362,0]),E(311),E(370,2),N(0,268,0,271,3),N(1.7,275.5,1.7,279,3),k(282.8,0,8.2,10.6,283.4,286.2,3),k(291.4,0,8.2,10.6,292.4,294.6,3),N(1.6,297.5,1.6,300.5,3),N(-1.7,303.5,-1.7,307,3),N(0,313,0,317,3),k(319.4,0,8.2,10.6,320.4,323.2,3),N(-2.1,331.5,-2.1,335,3),N(-1.9,338,-1.9,341,3),k(343,0,8.2,10.6,343.6,346.4,3),k(351.4,0,8.2,10.6,352.4,354.4,3),N(-2,360.5,-2,364,3),N(1.7,381,1.7,385,3),N(0,389,0,395,4),{W:3.2,END:400,CHASE:268,seg:n,plats:s,crateDef:r,simitDef:c,geeseDef:a,thornDef:l,drumDef:_,nazarDef:T,bellDef:y,pepDef:w,awnDef:g,dolDef:h,tabDef:u,AY:.9,AV:13,keyDef:p,halDef:f}}var D1={1:{ad:"Köy",gok:"#8fd0ee",sis:["#bfe0e6",32,88],gun:["#fff0cf",2.5],esya:"Amcanın pantolonu",bitis:"Köyden kurtuldu!",ara:13,hedef:9.5,hiz:12,pay:.35,muzik:1900,kart:2700},3:{ad:"Teyzenin evi",gok:"#f0cfa6",sis:["#efcfa8",30,92],gun:["#fff1d6",2.5],esya:"Amcanın gözlüğü",bitis:"Evden kurtuldu!",ara:12,hedef:8,hiz:12.4,pay:.35,muzik:4e3,kart:4900},5:{ad:"Düğün",gok:"#f7c9a4",sis:["#f3d4b8",30,95],gun:["#ffe9c8",2.5],esya:"Amcanın kravatı",bitis:"Düğünden kurtuldu!",ara:12,hedef:8,hiz:12.4,pay:.35,muzik:99999,kart:9300},4:{ad:"Yayla",gok:"#bfe3ea",sis:["#dcece6",30,95],gun:["#fff6e0",2.6],esya:"Amcanın kasketi",bitis:"Yayladan kurtuldu!",ara:12,hedef:8,hiz:12.4,pay:.35,muzik:4e3,kart:5e3},2:{ad:"Pazar",gok:"#8ccbe0",sis:["#f3dcb4",34,92],gun:["#ffe0a8",2.8],esya:"Amcanın anahtarı",bitis:"Pazardan kurtuldu!",ara:11,hedef:7.4,hiz:12.6,pay:.2,muzik:3900,kart:4700}};function qf(i,t,e){let n=D1[i],s=new AbortController,r={signal:s.signal},c=!1,a=o=>document.getElementById(o),l=(o,d,v)=>Math.max(d,Math.min(v,o)),h=(o,d,v)=>o+(d-o)*v,u=7,g=()=>(u=u*16807%2147483647,u/2147483647),f=(o,d)=>o+g()*(d-o),_=o=>o[Math.floor(g()*o.length)],T=new Ur({canvas:a("c"),antialias:!0,powerPreference:"high-performance"});T.shadowMap.enabled=!0,T.shadowMap.type=cl;let w=new ro;w.background=new me(n.gok),w.fog=new so(...n.sis);let y=new xn(60,1,.1,260);w.add(new co("#e2f4ff","#b98a5a",1.7));let p=new lo(...n.gun);p.castShadow=!0,p.shadow.mapSize.set(1024,1024),Object.assign(p.shadow.camera,{left:-13,right:13,top:20,bottom:-20,near:1,far:60}),p.shadow.bias=-.0015,p.shadow.normalBias=.03,w.add(p,p.target);function L(){let o=innerWidth,d=innerHeight;T.setPixelRatio(Math.min(devicePixelRatio||1,t.oran||2)),T.setSize(o,d,!1),y.aspect=o/d,y.fov=o<d?70:52,y.updateProjectionMatrix()}addEventListener("resize",L,r),L();let E=new ds({vertexColors:!0}),N=new We,W=new Zn,k=new er,D=new j,et=new j,A=new me,P=new yi({color:"#2a1830",side:dn});class O{constructor(d=0){this.l=[],this.o=[],this.ol=d}nl(...d){let v=this.ol;return this.ol=-1,this.add(...d),this.ol=v,this}add(d,v,x=0,M=0,b=0,S=[0,0,0],C=[1,1,1]){let G=Math.max(...C);if(d===I?d=G<.075?Y:G<.14?$:G<.3?B:I:d===nt?G<.25&&(d=Y):d===V&&Math.max(C[0],C[2])<.2&&(d=X),d=d.index?d.toNonIndexed():d.clone(),d.deleteAttribute("uv"),d.applyMatrix4(N.compose(D.set(x,M,b),W.setFromEuler(k.set(...S)),et.set(...C))),this.ol||d.computeVertexNormals(),this.ol>0){let ct=d.clone(),ft=ct.attributes.position,z=d.attributes.position.count&&this.tor;for(let K=0;K<ft.count;K++){let dt=D.set(ft.getX(K)-x,ft.getY(K)-M,ft.getZ(K)-b).normalize();z&&dt.fromBufferAttribute(ct.attributes.normal,K),ft.setXYZ(K,ft.getX(K)+dt.x*this.ol,ft.getY(K)+dt.y*this.ol,ft.getZ(K)+dt.z*this.ol)}ct.deleteAttribute("normal"),this.o.push(ct)}A.set(v);let Z=d.attributes.position.count,it=new Float32Array(Z*3);for(let ct=0;ct<Z;ct++)it.set([A.r,A.g,A.b],ct*3);return d.setAttribute("color",new on(it,3)),this.l.push(d),this}box(d,v,x,M,b,S,C,G){return this.add(J,d,b,S,C,G,[v,x,M])}geo(){return ml(this.l)}mesh(d=!0,v=!1){let x=new Ge(this.geo(),E);return x.castShadow=d,x.receiveShadow=v,this.o.length&&x.add(new Ge(ml(this.o),P)),x}}let Y=new sr(1,0),$=new us(1,8,6),B=new us(1,12,8),X=new An(1,1,1,7),I=new us(1,17,12),J=new fs(1,1,1),ht=new sr(1,2),nt=new sr(1,1),V=new An(1,1,1,14),ut=new Or(1,1,10),bt=new Or(1,1,4),{W:tt,END:pt,CHASE:St,seg:It,plats:zt,crateDef:ne,simitDef:ie,geeseDef:Kt,thornDef:xe,drumDef:ot,nazarDef:nn,bellDef:$t,pepDef:ee,awnDef:Gt,dolDef:De,tabDef:ae,AY:F,AV:R,keyDef:at,raf:vt=[],kay:xt=[],cekDef:Mt=[],lokDef:Ht=[],kzS:wt=1e9,kzE:Nt=-1,rampDef:qt=[],halDef:oe=[]}=(i===1?Gf:i===2?Hf:i===3?Vf:i===4?Wf:Xf)(),gt=(o,d)=>o[5]!=null?o[3]+(o[5]-o[3])*Math.min(1,Math.max(0,(d-o[0])/(o[1]-o[0]))):o[3],Me=It.concat(vt.map(o=>[o[0],o[1],o[3],o[4],o[2]])),ce=o=>xt.some(d=>o>=d[0]&&o<=d[1]),Qt=[];if(i===1){let o=v=>{let x=0;for(let M of It)v>M[0]-4&&v<M[1]+4&&(x=Math.max(x,M[3]));return x+.35},d=v=>v<130?0:v<St-6?1:2;for(let v=-20;v<410;v+=20){let x=new O,M=b=>b>=v&&b<v+20;for(let[b,S,C,G]of It){let Z=Math.max(b,v),it=Math.min(S,v+20);if(it<=Z)continue;let ct=it-Z,ft=-(Z+it)/2,z=d((Z+it)/2);if(C<2){x.box("#7a4a25",C*2,.35,ct,0,G-.18,ft);for(let K=Z+.4;K<it;K+=.8)x.box(_(["#b67a42","#a96d38","#c48a50"]),C*2+.2,.1,.68,0,G-.04,-K);continue}x.box(["#a9794c","#8b7a5c","#c98d58"][z],C*2,8,ct,0,G-4.1,ft);for(let K=Z;K<it-.05;K+=1.6){let dt=Math.min(1.6,it-K);for(let At=0;At<4;At++)x.box(_([["#e2c48e","#d9b87e","#e9cf9f"],["#cfc6a4","#c3bb98","#d9d2b4"],["#eec28e","#e5b57d","#f4cf9f"]][z]),1.54,.12,dt-.06,-2.4+At*1.6,G-.06,-(K+dt/2))}M(S-.01)&&S<395&&x.box("#fff3d6",C*2,.14,.3,0,G-.05,-(S-.15)),M(b)&&b>0&&x.box("#fff3d6",C*2,.14,.3,0,G-.05,-(b+.15))}for(let b=v;b<v+20;b+=5){let S=o(b+2.5),C=d(b);for(let G of[-1,1]){if(C===1){if(x.box("#79ab48",1.9,9,5.02,G*(tt+1),S-4.5,-(b+2.5)),x.box(G<0?"#3fb0cf":"#79ab48",(G<0,4.6),9,5.02,G*(tt+4.25),S-(G<0?5.1:4.5),-(b+2.5)),x.box("#6f9f42",20,9,5.02,G*(tt+16.5),S-4.4,-(b+2.5)),G<0)for(let Z=0;Z<3;Z++)x.box("#c9f0f7",f(.5,1.3),.03,.09,-(tt+f(2.6,5.9)),S-.585,-(b+f(0,5)))}else x.box(["#6f9f42","","#d8995f"][C],26,9,5.02,G*(tt+13.05),S-4.5,-(b+2.5));if(C===1){for(let Z of[.4,2.5,4.6])x.box("#8d5a35",.2,1,.2,G*(tt+.35),S+.4,-(b+Z));for(let Z of[.35,.72])x.box("#a9713f",.1,.14,5,G*(tt+.35),S+Z,-(b+2.5))}else x.box(["#8f8371","","#b97947"][C],.5,.5,4.8,G*(tt+.35),S+.2,-(b+2.5));if(C===2)for(let it=0;it<2;it++){let ct=G*f(5.6,14),ft=f(3.5,8),z=f(.9,1.7),K=-(b+f(0,5));x.add(ut,_(["#e7b483","#dda470","#f0c496"]),ct,S+ft*.6,K,[0,f(0,3),0],[z*1.5,ft*1.25,z*1.5]),x.add(ut,"#8c5a3e",ct,S+ft*1.12,K,[0,0,0],[z*.85,z*1.3,z*.85]),g()<.5&&x.box("#5c3322",.5,.8,.2,ct-G*z*.75,S+ft*.3,K,[0,G*1.57,0])}}}for(let b=v;b<v+20;b+=6.6)for(let S of[-1,1]){let C=o(b),G=d(b),Z=S*f(7,7.8),it=-(b+3);if(G===0)if(g()<.62){let ct=f(2.6,3.8);x.box(_(["#fff3df","#f6dfba","#f2c9a8","#cfe3e4"]),4,ct,4.4,Z,C+ct/2,it),x.box("#8d5a35",4.1,.3,4.5,Z,C+ct*.52,it),x.add(bt,_(["#c9502f","#b9452b","#d4613a"]),Z,C+ct+.75,it,[0,.785,0],[3.7,1.5,3.7]);for(let ft of[-1.1,1.1])x.box("#3c6f8a",.12,.9,.75,Z-S*2.02,C+ct*.76,it+ft),x.box("#2f8f83",.14,1,.28,Z-S*2.04,C+ct*.76,it+ft+.52);x.box("#6b3d22",.12,1.4,.9,Z-S*2.02,C+.7,it)}else for(let ct=0;ct<2;ct++){let ft=S*f(4.8,8),z=it+f(-2.4,2.4),K=f(1.4,2.2);x.add(V,"#7c5232",ft,C+K/2,z,[0,0,0],[.2,K,.2]),x.add(nt,_(["#4f8d38","#63a244","#3f7c3a"]),ft,C+K+.8,z,[0,f(0,3),0],[1.2,1.3,1.2]),x.add(nt,"#7ab555",ft-.3,C+K+1.5,z,[0,0,0],[.7,.7,.7])}if(G===1){let ct=(z,K,dt)=>{if(dt===0)x.add(V,"#75503f",z,C+.6,K,[0,0,0],[.16,1.4,.16]),x.add(nt,"#3f8f5f",z,C+3.4,K,[0,f(0,3),0],[.75,2.7,.75]),x.add(nt,"#57a873",z-.12,C+4,K+.1,[0,0,0],[.5,1.8,.5]);else{x.add(V,"#7c5232",z,C+1,K,[0,0,.08],[.24,2.2,.24]),x.add(nt,"#8dbb4e",z,C+2.7,K,[0,0,0],[1.5,1,1.5]);for(let At=0;At<9;At++){let H=At*.7;x.add(nt,At%2?"#a3cc5e":"#7fae45",z+Math.cos(H)*1.25,C+1.75,K+Math.sin(H)*1.25,[0,0,0],[.28,1.05,.28])}}},ft=(z,K,dt)=>{for(let At=0;At<4;At++){let H=f(-.25,.25),mt=f(.8,1.3);x.box("#5f9440",.05,mt,.05,z+H,dt+mt/2,K+f(-.2,.2),[0,0,H*.5]),At%2&&x.add(nt,"#7a4a25",z+H*1.2,dt+mt,K,[0,0,0],[.07,.2,.07])}};if(S<0){for(let z=0;z<3;z++)ft(-(tt+f(1.7,2.1)),it+f(-3,3),C-.2);x.add(nt,"#a8a69a",-(tt+f(2.8,5.6)),C-.6,it+f(-3,3),[0,f(0,3),0],[f(.3,.6),.32,f(.3,.6)]),ct(-f(10.6,12.5),it,g()<.5?0:1),g()<.6&&ct(-f(13,16),it+2,0)}else{let z=g();if(z<.4){let K=f(5.2,6.6);x.add(V,"#e8bd4e",K,C+.75,it,[0,0,1.57],[.75,1.2,.75]),x.add(V,"#c9952f",K,C+.75,it,[0,0,1.57],[.5,1.22,.5]),ct(f(8.5,10),it+1,0)}else ct(f(5.8,7.5),it+f(-1,1),z<.7?1:0);for(let K=0;K<5;K++)x.add(nt,_(["#ffffff","#ffd84a","#ff8fb0","#e0452c"]),tt+f(.9,3.6),C+.14,it+f(-3,3),[0,0,0],[.1,.1,.1])}}}w.add(x.mesh(!0,!0))}for(let v of[152,207]){let x=new O,M=-12.2,b=-v;x.box("#b9b2a0",6,3.4,6,M,1.7,b);for(let Z=0;Z<26;Z++)x.box(_(["#a49d8b","#cbc5b4","#958e7d"]),.07,.34,.62,M+3.02,f(.3,3.2),b+f(-2.7,2.7));x.box("#fff3df",6.1,2.2,6.1,M,4.4,b);for(let Z of[-2.95,0,2.95])x.box("#7a4a25",.14,2.2,.24,M+3.06,4.4,b+Z);x.box("#7a4a25",.14,.24,6.2,M+3.06,3.4,b),x.add(bt,"#c9502f",M,7,b,[0,.785,0],[5.3,3,5.3]);for(let Z of[-1.5,1.5])x.box("#3c6f8a",.16,1,.9,M+3.08,4.5,b+Z);x.box("#6b3d22",2.6,.3,.3,M+3.6,2,b),w.add(x.mesh(!0,!0));let S=new O,C=2.35;for(let Z of[-.5,.5]){for(let it=0;it<16;it++){let ct=it/16*6.283;S.box("#8d5a35",.16,.24,.95,Z,Math.cos(ct)*C,Math.sin(ct)*C,[ct,0,0])}for(let it=0;it<4;it++)S.box("#7a4a25",.12,C*2,.18,Z,0,0,[it*.785,0,0])}for(let Z=0;Z<16;Z++){let it=Z/16*6.283;S.box("#a9713f",1.15,.62,.09,0,Math.cos(it)*(C+.12),Math.sin(it)*(C+.12),[it,0,0])}S.add(V,"#5c3322",0,0,0,[0,0,1.57],[.3,1.5,.3]);let G=S.mesh(!0,!0);G.position.set(M+4.2,1.75,b),w.add(G),Qt.push(G)}}else if(i===2){let o=x=>{let M=0;for(let b of It)x>b[0]-4&&x<b[1]+4&&(M=Math.max(M,b[3]));return M+.35},d=x=>1,v=x=>x<90?0:x<St-8?1:2;for(let x=-20;x<410;x+=20){let M=new O,b=S=>S>=x&&S<x+20;for(let[S,C,G,Z]of It){let it=Math.max(S,x),ct=Math.min(C,x+20);if(ct<=it)continue;let ft=ct-it,z=-(it+ct)/2,K=d((it+ct)/2);if(G<2){M.box("#7a4a25",G*2,.35,ft,0,Z-.18,z);for(let At=it+.4;At<ct;At+=.8)M.box(_(["#b67a42","#a96d38","#c48a50"]),G*2+.2,.1,.68,0,Z-.04,-At);continue}let dt=v((it+ct)/2);M.box(["#b98a55","#7f8fa0","#b5673f"][dt],G*2,8,ft,0,Z-4.1,z);for(let At=it;At<ct-.05;At+=1.6){let H=Math.min(1.6,ct-At);for(let mt=0;mt<4;mt++)M.box(_([["#ecd09a","#e3c288","#f2dcae"],["#c9d3d6","#bac7cd","#d8dfdf"],["#d98e62","#e3a077","#cf8055"]][dt]),1.54,.12,H-.06,-2.4+mt*1.6,Z-.06,-(At+H/2))}b(C-.01)&&C<395&&M.box("#fff3d6",G*2,.14,.3,0,Z-.05,-(C-.15)),b(S)&&S>0&&M.box("#fff3d6",G*2,.14,.3,0,Z-.05,-(S+.15))}for(let S=x;S<x+20;S+=5){let C=o(S+2.5),G=d(S);for(let Z of[-1,1])if(M.box(["#c79a62","#93a0aa","#a65f3c"][v(S)],26,9,5.02,Z*(tt+13.05),C-4.5,-(S+2.5)),M.box(["#8f8371","#efe0bd","#b97947"][G],.5,.5,4.8,Z*(tt+.35),C+.2,-(S+2.5)),G===2)for(let ct=0;ct<2;ct++){let ft=Z*f(5.6,14),z=f(3.5,8),K=f(.9,1.7),dt=-(S+f(0,5));M.add(ut,_(["#e7b483","#dda470","#f0c496"]),ft,C+z*.6,dt,[0,f(0,3),0],[K*1.5,z*1.25,K*1.5]),M.add(ut,"#8c5a3e",ft,C+z*1.12,dt,[0,0,0],[K*.85,K*1.3,K*.85]),g()<.5&&M.box("#5c3322",.5,.8,.2,ft-Z*K*.75,C+z*.3,dt,[0,Z*1.57,0])}}for(let S=x;S<x+20;S+=6.6)for(let C of[-1,1]){let G=o(S),Z=d(S),it=C*f(7,7.8),ct=-(S+3);if(Z===0)if(g()<.62){let ft=f(2.6,3.8);M.box(_(["#fff3df","#f6dfba","#f2c9a8","#cfe3e4"]),4,ft,4.4,it,G+ft/2,ct),M.box("#8d5a35",4.1,.3,4.5,it,G+ft*.52,ct),M.add(bt,_(["#c9502f","#b9452b","#d4613a"]),it,G+ft+.75,ct,[0,.785,0],[3.7,1.5,3.7]);for(let z of[-1.1,1.1])M.box("#3c6f8a",.12,.9,.75,it-C*2.02,G+ft*.76,ct+z),M.box("#2f8f83",.14,1,.28,it-C*2.04,G+ft*.76,ct+z+.52);M.box("#6b3d22",.12,1.4,.9,it-C*2.02,G+.7,ct)}else for(let ft=0;ft<2;ft++){let z=C*f(4.8,8),K=ct+f(-2.4,2.4),dt=f(1.4,2.2);M.add(V,"#7c5232",z,G+dt/2,K,[0,0,0],[.2,dt,.2]),M.add(nt,_(["#4f8d38","#63a244","#3f7c3a"]),z,G+dt+.8,K,[0,f(0,3),0],[1.2,1.3,1.2]),M.add(nt,"#7ab555",z-.3,G+dt+1.5,K,[0,0,0],[.7,.7,.7])}if(Z===1){let ft=_(["#d63d3d","#1f8f8a","#e7a020","#7a4fb0"]),z=C*5.3;for(let dt of[-2,2])for(let At of[-1,1])M.add(V,"#7a4a25",z+At,G+1.3,ct+dt,[0,0,0],[.08,2.6,.08]);for(let dt=0;dt<6;dt++)M.box(dt%2?"#fff3df":ft,2.9,.12,.76,z,G+2.75,ct-1.9+dt*.76,[0,0,C*.22]);M.box("#8d5a35",1.5,.9,4,z,G+.45,ct);for(let dt=0;dt<9;dt++)M.add(nt,_(["#e0452c","#f0a02c","#6aa83a","#f4d03f","#8d3b72"]),z-C*f(-.4,.55),G+1.05,ct+f(-1.7,1.7),[0,0,0],[.24,.24,.24]);{let dt=f(5,8);M.box(_(["#f2c9a8","#fff3df","#e9b98a","#f5d77f","#a9d3cf","#eeb0a0"]),4,dt,6.5,C*9.2,G+dt/2-.5,ct);for(let At of[-1.7,0,1.7])M.box("#3c6f8a",.1,1.1,.8,C*7.17,G+3.6,ct+At),M.box("#fff3df",.16,.16,1.1,C*7.15,G+2.95,ct+At);M.box("#b9452b",4.5,.35,6.7,C*9.2,G+dt-.4,ct)}let K=(dt,At,H)=>{let mt=g()<.5,Ot=_(["#f0b184","#f6c19b","#e3a377"]);M.add(V,_(["#4a5573","#5a3f86","#3f5fa8","#6b4a3a"]),dt,G+.35,At,[0,0,0],[.26,.7,.24]),M.add(nt,H,dt,G+1,At,[0,0,0],[.36,.46,.32]),M.add(nt,Ot,dt,G+1.65,At,[0,0,0],[.26,.28,.26]),M.add(nt,_(mt?["#c42a6e","#e7a020","#3f9c8f","#fff3df"]:["#5b6b54","#3a2a22","#d9772e"]),dt+(dt>0?.07:-.07),G+1.76,At,[0,0,0],[.31,mt?.31:.2,.31])};K(C*6.4,ct+f(-1,1),_(["#ffffff","#e7a020","#8fc7e8","#d63d3d"])),g()<.7&&K(C*4.15,ct+f(-2.6,2.6),_(["#ffc531","#5b6788","#3f9c8f","#ee8fa8","#8a4b32"]))}}{let S=-(x+10);for(let C=0;C<19;C++){let G=-9+C,Z=12-(1-(G/9)**2)*1.2;M.add(bt,["#d63d3d","#f4d03f","#1f8f8a","#fff3df"][C%4],G,Z-.3,S,[Math.PI,.785,0],[.4,.75,.08]),M.box("#2a1830",1.02,.04,.04,G,Z+.06,S)}}w.add(M.mesh(!0,!0))}}if(i===3){let o=[],d=(v,x)=>{};for(let v=-20;v<420;v+=20){let x=new O,M=b=>b>=v&&b<v+20;for(let[b,S,C,G]of It){let Z=Math.max(b,v),it=Math.min(S,v+20);if(it<=Z)continue;let ct=it-Z,ft=-(Z+it)/2;x.box("#8d5a35",C*2+.5,.5,ct,0,G-.27,ft),x.box("#6b3d22",C*2+.7,.16,ct,0,G-.56,ft);let z=Z;for(;z<it-.01;){let K=ce(z+.01),dt=Math.min(it,(()=>{let mt=it;for(let Ot of xt)!K&&Ot[0]>z&&Ot[0]<mt&&(mt=Ot[0]),K&&Ot[0]<=z&&Ot[1]>z&&Ot[1]<mt&&(mt=Ot[1]);return mt})()),At=dt-z,H=-(z+dt)/2;if(K){x.box("#4f86c9",C*2+.36,.07,At,0,G-.03,H);for(let mt=z+.6;mt<dt-.3;mt+=1.25)for(let Ot=0;Ot<4;Ot++){let pn=-2.4+Ot*1.6+((mt*7|0)%2?.8:0);pn>2.8||(x.add(Y,"#ffffff",pn,G+.01,-mt,[0,0,0],[.2,.03,.2]),x.add(Y,"#ffd84a",pn,G+.03,-mt,[0,0,0],[.07,.02,.07]))}for(let mt=z+.3;mt<dt;mt+=3.1)x.box("#a9cbf2",.18,.02,2.3,-1.6+(mt*3|0)%3*1.6,G+.015,-mt,[0,.5,0]);for(let mt of[-1,1])x.box("#3d6fae",.06,.55,At,mt*(C+.2),G-.28,H)}else{x.box("#fbf5ea",C*2+.36,.07,At,0,G-.03,H);for(let mt=z+.4;mt<dt;mt+=2.2)x.add(Y,"#efe3cf",((mt*13|0)%5-2)*1.2,G+.005,-mt,[0,0,0],[.35,.02,.35]);for(let mt of[-1,1]){x.box("#fbf5ea",.06,.62,At,mt*(C+.2),G-.32,H);for(let Ot=z+.3;Ot<dt;Ot+=.62)x.add(Y,"#fbf5ea",mt*(C+.21),G-.66,-Ot,[0,0,0],[.2,.13,.07])}}z=dt}M(S-.01)&&S<415&&x.box("#fbf5ea",C*2+.36,.62,.06,0,G-.32,-(S+.18)),M(b)&&b>0&&x.box("#fbf5ea",C*2+.36,.62,.06,0,G-.32,-(b-.18));for(let K=Math.ceil((Z-b)/13)*13+b+.9;K<it;K+=13)if(K<S-.5)for(let dt of[-1,1])x.add(V,"#7a4a25",dt*(C-.3),G-2.6,-K,[0,0,0],[.3,4,.3]),x.add(I,"#8d5a35",dt*(C-.3),G-1.2,-K,[0,0,0],[.42,.3,.42]),x.add(I,"#8d5a35",dt*(C-.3),G-3.4,-K,[0,0,0],[.38,.26,.38]);for(let K of[S-.6])if(M(K)&&S<415)for(let dt of[-1,1])x.add(V,"#7a4a25",dt*(C-.3),G-2.6,-K,[0,0,0],[.3,4,.3])}x.box("#b5483a",9,.04,20,0,-4.56,-(v+10));for(let b=0;b<6;b++)x.box(b%2?"#f2c35c":"#2f5f8f",9.02,.05,.5,0,-4.55,-(v+1.7+b*3.3));for(let b of[-1,1])x.box("#f2c35c",.4,.05,20,b*4.2,-4.55,-(v+10));for(let b=v;b<v+20;b+=1)x.box(b%2?"#a46a3c":"#ad7444",.05,.02,1,f(-14,14),-4.585,-b);for(let b of[-1,1]){x.box("#f2c6a0",.6,26,20,b*16,8,-(v+10));for(let S=v+.75;S<v+20;S+=1.5)x.box("#e8b48b",.62,26,.35,b*16,8,-S);x.box("#6b3d22",.7,.9,20,b*15.9,-4.1,-(v+10)),x.box("#fbf5ea",.7,.5,20,b*15.9,9.2,-(v+10))}if(v%40===0){let b=-(v+10),S=15.6;x.box("#ffffff",.4,6.4,5.4,S,3.4,b),x.box("#9fd3ee",.42,5.6,4.6,S,3.4,b),x.box("#ffffff",.44,5.6,.25,S,3.4,b),x.box("#ffffff",.44,.25,4.6,S,3.4,b);for(let C of[-1,1]){x.box("#c9302c",.3,7.4,1.6,S-.35,3.2,b+C*3);for(let G=0;G<3;G++)x.box("#a3241f",.32,7.4,.18,S-.37,3.2,b+C*3-.55+G*.55)}x.box("#d4a64a",.5,.3,8,S-.45,7.1,b)}if(v%40===20){let b=-(v+10),S=-15.6;x.box("#c9952f",.3,3.6,4.6,S,4.4,b),x.box(_(["#79ab48","#8fc7e8","#e08c66"]),.34,3,4,S,4.4,b),x.add(bt,"#f2f2f2",S+.2,4.6,b,[0,0,1.57],[1.1,.3,1.6]),x.add(I,"#ffd84a",S+.2,5.4,b+1.1,[0,0,0],[.04,.35,.35])}if(v%60===0){let b=-(v+4),S=-12.6;x.box("#7a4a25",3,9.5,6,S,.15,b);for(let C of[-1.4,1.4]){x.box("#cfe6ee",.1,4.6,2.5,S+1.52,1.6,b+C);for(let G=0;G<3;G++)x.add(V,"#ffffff",S+1.2,.4+G*1.4,b+C,[0,0,1.57],[.5,.06,.5])}x.box("#5c3322",3.4,.5,6.4,S,5.1,b)}for(let b=v+2;b<v+20;b+=9)for(let S of[-1,1]){let C=b+(S>0?4.5:0);if(S>0&&C<30||S<0&&C>St-12)continue;let G=S*(tt+1.6),Z=-C;x.box("#7a4a25",2.3,.24,2.3,G,-1.2,Z),x.box("#c9302c",2.1,.18,2.1,G,-1,Z);for(let it of[-1,1])for(let ct of[-1,1])x.box("#6b3d22",.2,3.4,.2,G+it*1,-2.9,Z+ct*1);for(let it of[-1,1])x.box("#6b3d22",.22,4.3,.22,G+S*1,1.1,Z+it*1);for(let it of[.6,1.6,2.6])x.box("#8d5a35",.18,.32,2.2,G+S*1,it,Z);x.add(I,"#8d5a35",G+S*1,3.3,Z+1,[0,0,0],[.2,.2,.2]),x.add(I,"#8d5a35",G+S*1,3.3,Z-1,[0,0,0],[.2,.2,.2])}w.add(x.mesh(!0,!0))}for(let[v,x,M,b,S]of vt){let C=new O(.03),G=x-v,Z=-(v+x)/2,it=Math.round(S/.42);for(let ct=0;ct<it;ct++){let ft=ct*S/it;C.add(J,"#b5773a",M,ft+S/it*.3,Z,[0,0,0],[b*2+.06,S/it*.6,G+.06]),C.add(J,"#e7a43c",M,ft+S/it*.75,Z,[0,0,0],[b*2-.04,S/it*.42,G-.04])}C.nl(J,"#d18a2e",M,S-.03,Z,[0,0,0],[b*2-.1,.06,G-.1]);for(let ct=v+.4;ct<x-.2;ct+=.7)for(let ft=-1;ft<=1;ft++)C.nl(Y,"#7fae45",M+ft*b*.6,S+.02,-ct-(ft&1)*.35,[0,0,0],[.07,.03,.07]);w.add(C.mesh(!0,!0))}for(let v of Mt){let x=new O(.02);x.box("#c9302c",tt*2+.4,.05,.16,0,.02,-v);for(let M=0;M<14;M++)x.add(Y,"#ffd84a",-tt+M*tt/6.5,.07,-v,[0,0,0],[.11,.08,.11]),x.add(ut,"#c9302c",-tt+M*tt/6.5,-.22,-v,[Math.PI,0,0],[.07,.3,.07]);w.add(x.mesh(!1,!1))}}if(i===4){let o=M=>{let b=-99;for(let S of It)M>=S[0]&&M<=S[1]&&(b=Math.max(b,gt(S,M)));return b},d=M=>{let b=0;for(let S of[-6,-3,0,3,6]){let C=o(M+S);C>b&&(b=C)}return b},v=(M,b,S,C,G)=>{M.add(V,"#5c3a24",b,S+G*.12,C,[0,0,0],[.22,G*.25,.22]);for(let Z=0;Z<3;Z++)M.add(ut,Z%2?"#2f6b46":"#28603f",b,S+G*(.32+Z*.22),C,[0,f(0,3),0],[G*(.34-Z*.08),G*.36,G*(.34-Z*.08)])},x=(M,b,S,C,G)=>{M.box("#8f8a80",4.4,1,4.4,b,S+.5,C),M.box("#7a4a25",4.2,2.6,4.2,b,S+1+1.3,C);for(let it=0;it<6;it++)M.box("#5c3322",4.25,.06,4.25,b,S+1.2+it*.42,C);M.add(bt,_(["#9aa3ad","#b5483a","#8a9bb0"]),b,S+1+2.6+.9,C,[0,.785,0],[3.9,1.8,3.9]),M.box("#fff3df",.1,1,1,b-G*2.13,S+2.4,C-.9),M.box("#fff3df",.1,1,1,b-G*2.13,S+2.4,C+.9),M.box("#3a2a22",.1,1.6,.9,b-G*2.13,S+1.8,C)};for(let M=-20;M<430;M+=20){let b=new O;for(let S of It){if(S[6]){if(M<=S[0]&&S[0]<M+20){let ft=(S[0]+S[1])/2,z=S[1]-S[0];b.add(V,"#7a4a25",0,S[3]-.55,-ft,[1.57,0,0],[.62,z+.3,.62]);for(let K of[-1,1])b.add(V,"#c9925a",0,S[3]-.55,-ft+K*(z/2+.16),[1.57,0,0],[.56,.02,.56]),b.add(V,"#8d5a35",0,S[3]-.55,-ft+K*(z/2+.17),[1.57,0,0],[.25,.02,.25]);for(let K=0;K<3;K++)b.add(Y,"#6f9f42",(K-1)*.25,S[3]-.05,-ft+(K-1)*z*.3,[0,0,0],[.18,.07,.16])}continue}let[C,G,Z]=S,it=Math.max(C,M),ct=Math.min(G,M+20);if(!(ct<=it)){for(let ft=it;ft<ct-.01;ft+=1.6){let z=Math.min(1.6,ct-ft),K=gt(S,ft+z/2),dt=-(ft+z/2),At=K>4.5?0:S[5]!=null?1:2;if(b.box(["#8f8a80","#6f9f42","#7a5a3a"][At],Z*2,K+9,z+.02,0,(K-9)/2-.06,dt),At===0)for(let H=0;H<4;H++)b.box(_(["#cfc8b8","#c2bba9","#d8d2c3"]),1.54,.12,z-.06,-2.4+H*1.6,K-.06,dt);else if(At===1){b.box("#86c24f",Z*2,.12,z,0,K-.06,dt);for(let H of[-.9,.9])b.box("#e9f3dc",.18,.13,z,H,K-.05,dt)}else{b.box("#b98a55",2.4,.12,z,0,K-.06,dt);for(let H of[-1,1])b.box("#7fbf4d",2,.13,z,H*2.2,K-.06,dt)}}M<=C&&C<M+20&&C>0&&b.box("#5f8f35",Z*2,.18,.3,0,gt(S,C)-.05,-(C+.15)),M<=G&&G<M+20&&G<420&&b.box("#5f8f35",Z*2,.18,.3,0,gt(S,G)-.05,-(G-.15))}}for(let S=M;S<M+20;S+=2.5){let C=d(S+1.25);for(let G of[-1,1])b.box(S<60?"#7fae45":"#79ab48",26,C+9,2.52,G*(tt+13.05),(C-9)/2+.35,-(S+1.25)),S%5<1&&!(S>St-20&&S<St+4)&&(b.box("#7a4a25",.16,.9,.16,G*(tt+.35),C+.75,-S),b.box("#8d5a35",.08,.12,5,G*(tt+.35),C+.95,-(S+2.5)),b.box("#8d5a35",.08,.12,5,G*(tt+.35),C+.6,-(S+2.5)))}for(let S=M;S<M+20;S+=5)for(let C of[-1,1]){let G=d(S)+.35,Z=-(S+f(0,5));S<58&&g()<.55&&S>0?x(b,C*f(7.5,9),G,Z,C):(v(b,C*f(5.5,8),G,Z,f(3.5,6)),v(b,C*f(9,14),G,Z-2,f(5,9)));for(let it=0;it<4;it++)b.add(Y,_(["#ffffff","#ffd84a","#c78fe0","#ff8fb0"]),C*f(4,6.5),G+.08,-(S+f(0,5)),[0,0,0],[.12,.06,.12]);if(S>238&&S<St&&g()<.8){let it=C*f(5,6.5);for(let ct=0;ct<2;ct++){let ft=_(["#3f7fc0","#e7a020","#3f9c6f","#d63d3d"]);b.box("#5c3322",1.1,.25,1.1,it,G+.12,Z+ct*1.6),b.box(ft,1,.45,.9,it,G+.48,Z+ct*1.6),b.box("#fff3df",1.02,.06,.92,it,G+.72,Z+ct*1.6),b.box(ft,1,.4,.9,it,G+.96,Z+ct*1.6),b.box("#5c3322",1.2,.12,1.1,it,G+1.22,Z+ct*1.6)}}S>wt-2&&S<Nt&&g()<.35&&b.add(I,"#e8c25a",C*f(4.5,6),G+.6,Z,[0,0,0],[1.1,.8,1.1])}w.add(b.mesh(!0,!0))}for(let M of qt){let b=new O(.03),S=(()=>{for(let C of It)if(M>=C[0]&&M<=C[1])return gt(C,M);return 0})();b.add(J,"#a9713f",0,S+.25,-M+.9,[-.28,0,0],[tt*2-.4,.16,2]);for(let C=0;C<5;C++)b.add(J,"#8d5a35",0,S+.08+C*.1,-M+1.7-C*.4,[-.28,0,0],[tt*2-.3,.04,.06]);for(let C of[-1,1])b.add(J,"#d63d3d",C*(tt-.3),S+.3,-M+.9,[-.28,0,0],[.12,.3,2]);w.add(b.mesh(!0,!0))}}if(i===5){let o=(x,M,b,S,C)=>{let G="#f4f3ee";x.add(J,G,M,b+.45,S,[0,C,0],[.5,.06,.5]),x.add(J,G,M+Math.sin(C)*.24,b+.75,S+Math.cos(C)*.24,[-.15,C,0],[.5,.55,.05]);for(let Z of[-1,1])for(let it of[-1,1])x.add(J,G,M+Z*.2,b+.22,S+it*.2,[0,C,0],[.05,.45,.05])},d=(x,M,b,S)=>{let C=f(2.6,3.6),G=f(4,5);x.box(_(["#fbf3e4","#f2e2c4","#eadbc8"]),G,C,4,M,C/2,b),x.add(bt,_(["#c9502f","#b5483a","#d2693f"]),M,C+.9,b,[0,.785,0],[G*.82,1.8,3.4]);for(let Z of[-1,1])x.box("#6fa8d6",.1,.9,.8,M-S*G/2,C*.55,b+Z*1),x.box("#7a4a25",.12,1.02,.92,M-S*G/2+S*.01,C*.55,b+Z*1);x.box("#7a4a25",.1,1.7,.9,M-S*G/2,.85,b)},v=(x,M,b,S)=>{x.add(V,"#7a5a3a",M,S*.3,b,[0,0,0],[.25,S*.6,.25]),x.add(B,"#5f9a3a",M,S*.72,b,[0,0,0],[S*.36,S*.3,S*.36]),x.add($,"#6fae45",M+S*.12,S*.85,b+.3,[0,0,0],[S*.25,S*.22,S*.25])};for(let x=-20;x<420;x+=20){let M=new O;for(let b of It){let[S,C,G]=b,Z=Math.max(S,x),it=Math.min(C,x+20);if(!(it<=Z)){for(let ct=Z;ct<it-.01;ct+=1.6){let ft=Math.min(1.6,it-ct),z=-(ct+ft/2);M.box("#cdbb9c",G*2,9,ft+.02,0,-4.56,z);for(let K=0;K<4;K++)M.box(_(["#d8c8aa","#cbb894","#e0d2b6"]),1.54,.12,ft-.06,-2.4+K*1.6,-.06,z);M.box("#c4303a",1.25,.13,ft,0,-.05,z);for(let K of[-1,1])M.box("#e7b73c",.08,.14,ft,K*.66,-.045,z)}x<=S&&S<x+20&&S>0&&M.box("#9a8668",G*2,.18,.3,0,-.05,-(S+.15)),x<=C&&C<x+20&&C<420&&M.box("#9a8668",G*2,.18,.3,0,-.05,-(C-.15))}}for(let b=x;b<x+20;b+=2.5)for(let S of[-1,1])M.box("#88b85a",26,9,2.52,S*(tt+13.05),-4.15,-(b+1.25)),M.box("#a9946f",.5,.36,2.52,S*(tt+.25),.18,-(b+1.25)),g()<.6&&M.add(Y,_(["#e0306c","#ffd84a","#ffffff","#c78fe0"]),S*(tt+.25),.42,-(b+f(0,2.5)),[0,0,0],[.16,.12,.16]);for(let b=x;b<x+20;b+=10){let S=-b;for(let Z of[-1,1])if(M.add(V,"#3a2a22",Z*(tt+.7),2.6,S,[0,0,0],[.08,5.2,.08]),b/10%2===0)for(let it=0;it<3;it++)M.add($,_(["#e0306c","#ffd84a","#6fb8e8","#ffffff"]),Z*(tt+.7)+f(-.3,.3),5.4+f(0,.4),S+f(-.3,.3),[0,0,0],[.26,.32,.26]);let C=tt+.7;for(let Z=0;Z<=14;Z++){let it=-C+Z*C/7,ct=4.3-.7*(1-(it/C)**2);if(M.add(Y,_(["#fff3a0","#ffd84a","#ff9a6a","#fffbe6"]),it,ct-.12,S,[0,0,0],[.11,.14,.11]),Z<14){let ft=-C+(Z+1)*C/7,z=4.3-.7*(1-(ft/C)**2);M.add(J,"#3a2a22",(it+ft)/2,(ct+z)/2,S,[0,0,Math.atan2(z-ct,ft-it)],[C/7+.02,.03,.03])}}let G=S-5;for(let Z=0;Z<=10;Z++){let it=-C+Z*C/5,ct=5.2-.5*(1-(it/C)**2);Z<10&&M.add(ut,Z%2?"#ffffff":"#d63d3d",it+C/10,ct-.3,G,[3.14,0,0],[.22,.45,.05])}}for(let b=x;b<x+20;b+=6.5)for(let S of[-1,1]){let C=S*5.9,G=-(b+3.2);M.box("#ffffff",1.3,.08,5.4,C,.82,G),M.box("#f3e9dd",1.34,.5,5.44,C,.55,G);for(let Z=0;Z<5;Z++)M.add(V,"#ffffff",C+f(-.3,.3),.88,G-2.2+Z*1.1,[0,0,0],[.19,.03,.19]),M.add(V,_(["#d63d3d","#ffd84a","#6fb8e8"]),C+f(-.4,.4),.98,G-2+Z*1.1,[0,0,0],[.05,.16,.05]);for(let Z of[-1,1])for(let it=0;it<2;it++)o(M,C+Z*.95,0,G-1.3+it*2.6,Z<0?1.57:-1.57)}for(let b=x;b<x+20;b+=10)for(let S of[-1,1])g()<.6?d(M,S*f(11,13),-(b+f(0,6)),S):v(M,S*f(9,12),-(b+f(0,8)),f(4,6));w.add(M.mesh(!0,!0))}{let x=new O;x.box("#7a4a25",3.4,.6,2.4,-6.6,.3,-24),x.box("#c4303a",3.5,.08,2.5,-6.6,.62,-24),x.box("#d63d3d",.1,2.2,2.4,-8.3,1.7,-24);for(let M=0;M<6;M++)x.add(Y,_(["#ffd84a","#fffbe6"]),-8.2,2.9,-22.9-M*.45,[0,0,0],[.1,.12,.1]);w.add(x.mesh(!0,!0))}}{let o=new O;for(let d of[-1,1])o.box("#f6dfba",1.5,6,2,d*3.4,3,-pt),o.add(bt,"#c9502f",d*3.4,6.6,-pt,[0,.785,0],[1.4,1.4,1.4]);o.box("#f6dfba",6,1.5,1.6,0,5.2,-pt);for(let d=0;d<8;d++)for(let v=0;v<3;v++)o.box((d+v)%2?"#2a1830":"#ffffff",.72,.05,.5,-2.52+d*.72,.01,-pt-.9-v*.5);for(let d=0;d<9;d++)o.box(["#d63d3d","#f4d03f","#1f8f8a"][d%3],.45,.6,.08,-2.2+d*.55,4.2,-pt+.9,[0,0,.785]);w.add(o.mesh(!0,!0))}let Vt=new Ge(new Dr(300,620),new ds({color:"#2f9dbb"}));Vt.rotation.x=-Math.PI/2,Vt.position.set(0,-4.6,-190),w.add(Vt);let Ut=new de;{let o=new O;for(let x=0;x<30;x++){let M=x/30*6.283,b=f(16,34);o.add(ut,_(["#8fb9c4","#9cc4cb","#85aebd"]),Math.cos(M)*120,b/2-9,Math.sin(M)*120,[0,f(0,3),0],[22,b,22])}let d=new Ge(o.geo(),new yi({vertexColors:!0,fog:!1}));Ut.add(d);let v=new O;for(let x=0;x<12;x++){let M=f(0,6.28),b=f(32,50);for(let S=0;S<3;S++)v.add(nt,"#ffffff",Math.cos(M+S*.07)*110,b+(S==1?2:0),Math.sin(M+S*.07)*110,[0,0,0],[8,3.4,5])}Ut.add(new Ge(v.geo(),new yi({color:"#fff",fog:!1})))}w.add(Ut),i===3&&(Vt.material.color.set("#b07a48"),Ut.visible=!1);let Bt=(o,d,v,x)=>(o.position.set(d,v,-x),w.add(o),o),be=(()=>{let o=new O;o.box("#c98743",1,1,1,0,0,0);for(let d of[-1,1])for(let v of[-1,1])o.box("#8a5426",1.08,.16,.16,0,d*.46,v*.46),o.box("#8a5426",.16,1.08,.16,d*.46,0,v*.46),o.box("#8a5426",.16,.16,1.08,d*.46,v*.46,0);for(let d of[-1,1])o.box("#a96a32",.14,1.15,.04,0,0,d*.51,[0,0,.785]),o.box("#a96a32",.04,1.15,.14,d*.51,0,0,[.785,0,0]);return o.geo()})(),ze=(()=>{let o=new O;return o.add(I,"#d97a45",0,-.12,0,[0,0,0],[.5,.44,.5]),o.add(V,"#d97a45",0,.3,0,[0,0,0],[.2,.3,.2]),o.add(V,"#b85c2e",0,.47,0,[0,0,0],[.3,.1,.3]),o.add(V,"#fff3df",0,-.06,0,[0,0,0],[.505,.1,.505]),o.add(V,"#1f8f8a",0,-.2,0,[0,0,0],[.5,.06,.5]),o.add(V,"#b85c2e",0,-.5,0,[0,0,0],[.28,.08,.28]),o.geo()})(),le=(()=>{let o=new O;for(let d=0;d<6;d++){let v=-.42+d*.17,x=Math.sin(d*1.9)*.05;o.add(V,"#fbfaf5",x,v,0,[0,0,0],[.5,.11,.5]),o.add(V,"#3f6fb5",x,v+.03,0,[0,0,0],[.505,.025,.505])}return o.add(V,"#3f6fb5",.02,.46,0,[0,0,0],[.38,.01,.38]),o.add(V,"#fbfaf5",.02,.47,0,[0,0,0],[.3,.01,.3]),o.geo()})(),Et=(()=>{let o=new O,d="#f0a23a",v="#c9701e",x="#fff1dc";o.add(I,d,0,.52,.05,[0,0,0],[.34,.31,.55]);for(let M of[-.18,.08,.32])o.add(I,v,0,.58,M,[0,0,0],[.345,.28,.06]);o.add(I,x,0,.4,-.1,[0,0,0],[.24,.2,.3]),o.add(I,d,0,.98,-.46,[0,0,0],[.3,.27,.27]),o.add(I,x,0,.9,-.68,[0,0,0],[.15,.1,.08]),o.add(I,"#ee8f9a",0,.95,-.74,[0,0,0],[.045,.03,.03]);for(let M of[-1,1])o.add(ut,d,M*.16,1.22,-.42,[0,0,-M*.25],[.11,.22,.08]),o.add(ut,"#ee8f9a",M*.16,1.2,-.47,[0,0,-M*.25],[.06,.14,.03]),o.add(I,"#ffffff",M*.11,1.03,-.68,[0,0,0],[.07,.085,.04]),o.add(I,"#2a1830",M*.11,1.03,-.715,[0,0,0],[.03,.07,.02]),o.add(J,"#2a1830",M*.25,.9,-.7,[0,M*.3,0],[.22,.012,.012]);for(let[M,b]of[[-.16,-.3],[.16,-.3],[-.16,.35],[.16,.35]])o.add(V,d,M,.17,b,[0,0,0],[.08,.34,.08]),o.add(I,x,M,.03,b-.03,[0,0,0],[.09,.05,.11]);for(let M=0;M<7;M++){let b=M/6;o.add(I,M>4?v:d,0,.55+b*.8,.58+Math.sin(b*2.4)*.26,[0,0,0],[.075,.075,.075])}return o.geo()})(),q=(()=>{let o=new O,d="#c9952f";o.box(d,1,.08,1.5,0,1,-.35),o.box(d,1,.08,1.5,0,.45,-.35);for(let v of[-1,1])for(let x of[-1,1])o.box("#a3781f",.07,.95,.07,v*.45,.55,-.35+x*.7);for(let v of[-1,1])for(let x of[-1,1])o.add(V,"#33303f",v*.45,.1,-.35+x*.7,[0,0,1.57],[.1,.06,.1]);for(let[v,x]of[[-.25,-.75],[.25,-.75],[-.25,-.25],[.25,-.25],[-.25,.25],[.25,.25]])o.add(V,"#ffffff",v,1.05,x-.35+.35,[0,0,0],[.15,.02,.15]),o.add(V,"#b8321f",v,1.16,x,[0,0,0],[.07,.2,.07]),o.add(V,"#e9f4f7",v,1.3,x,[0,0,0],[.085,.1,.085]);for(let v=0;v<5;v++)o.add(Y,"#ffffff",f(-.3,.3),.55,-.35+f(-.6,.6),[0,0,0],[.12,.06,.12]);return o.geo()})(),Ct=(()=>{let o=new O,d="#c7ccd3";o.add(V,d,0,.3,0,[0,0,0],[.6,.55,.6]),o.add(I,d,0,.57,0,[0,0,0],[.6,.14,.6]),o.add(V,d,.62,.5,0,[0,0,-.9],[.07,.5,.07]),o.add(J,"#3a2a22",-.66,.45,0,[0,0,0],[.12,.4,.12]),o.add(I,"#ffffff",0,.86,0,[0,0,0],[.33,.27,.33]);for(let v of[0,2.1,4.2])o.add(I,"#e0452c",Math.cos(v)*.31,.88,Math.sin(v)*.31,[0,-v,0],[.03,.07,.07]);return o.add(I,"#e0452c",0,1.14,0,[0,0,0],[.07,.07,.07]),o.add(V,"#ffffff",.36,.86,0,[0,0,-1.1],[.045,.25,.045]),o.geo()})(),Pt=(()=>{let o=new O;o.add(I,"#c9302c",0,.45,0,[0,0,0],[.98,.42,.98]);for(let d of[-.45,0,.45])o.add(I,"#ffd84a",0,.47,d,[0,0,0],[.99,.4,.07]);for(let d of[-.22,.22])o.add(I,"#2f5f8f",0,.47,d,[0,0,0],[.995,.39,.05]);for(let d of[-1,1])for(let v of[-1,1])o.add(I,"#ffd84a",d*.75,.45,v*.75,[0,0,0],[.12,.12,.12]);return o.geo()})(),jt=(()=>{let o=new O;o.box("#7a4a25",1,1,.9,0,0,0);for(let d=0;d<3;d++)for(let v=0;v<3;v++)o.add(V,"#c9925a",-.33+d*.33,-.33+v*.33,-.46,[1.57,0,0],[.15,.02,.15]),o.add(V,"#8d5a35",-.33+d*.33,-.33+v*.33,-.455,[1.57,0,0],[.06,.02,.06]);for(let d of[-1,1])o.box("#5c3322",1.04,.12,.94,0,d*.3,0);return o.geo()})(),Zt=(()=>{let o=new O;o.add(I,"#fffaf0",0,.48,.05,[0,0,0],[.3,.3,.38]),o.add(I,"#fffaf0",0,.7,.38,[.6,0,0],[.12,.25,.08]),o.add(I,"#fffaf0",0,.9,-.25,[0,0,0],[.19,.2,.19]),o.add(ut,"#f0a020",0,.88,-.47,[-1.57,0,0],[.06,.14,.06]),o.add(I,"#e0302c",0,1.1,-.24,[0,0,0],[.04,.08,.12]),o.add(I,"#e0302c",0,.77,-.4,[0,0,0],[.04,.07,.04]);for(let d of[-1,1])o.add(I,"#222",d*.1,.95,-.38,[0,0,0],[.035,.045,.03]),o.add(I,"#efe6d6",d*.27,.5,.05,[0,0,0],[.06,.18,.28]),o.box("#f0a020",.05,.3,.05,d*.1,.15,0),o.box("#f0a020",.14,.04,.2,d*.1,.02,-.05);return o.geo()})(),we=(()=>{let o=new O,d="#2a2530",v="#fffdf7";o.add(I,v,0,1.05,-.35,[0,0,0],[.55,.5,.95]);for(let[x,M,b,S]of[[.3,1.25,-.6,.32],[-.35,1.1,-.1,.3],[.25,1,.2,.25],[-.2,1.3,-.9,.22]])o.add(I,d,x,M,b,[0,0,0],[S*1.75,S,S*1.2]);o.add(I,"#f2a7b5",0,.6,-.15,[0,0,0],[.22,.15,.2]);for(let[x,M]of[[-.3,-.95],[.3,-.95],[-.3,.25],[.3,.25]])o.add(V,v,x,.38,M,[0,0,0],[.11,.7,.11]),o.add(V,d,x,.06,M,[0,0,0],[.12,.12,.12]);o.add(I,v,0,1.35,.65,[0,0,0],[.3,.32,.36]),o.add(I,"#f2a7b5",0,1.2,.95,[0,0,0],[.24,.17,.12]);for(let x of[-1,1])o.add(I,d,x*.12,1.48,.92,[0,0,0],[.06,.07,.03]),o.add(ut,"#f3e6c2",x*.2,1.72,.6,[0,0,-x*.6],[.06,.2,.06]),o.add(I,v,x*.36,1.45,.58,[0,0,-x*.4],[.15,.06,.09]),o.add(I,"#1d1a17",x*.05,1.18,1.05,[0,0,0],[.025,.03,.02]);return o.add(V,"#ffc531",0,.95,.75,[0,0,0],[.1,.16,.1]),o.add(V,d,0,1,-1.25,[.4,0,0],[.04,.5,.04]),o.geo()})(),Te=(()=>{let o=new O;return o.add(Y,"#8f8a86",0,.35,0,[0,.4,0],[.75,.5,.62]),o.add(Y,"#a39f9a",.25,.55,-.1,[.3,0,0],[.42,.35,.4]),o.add(Y,"#6f9f42",-.2,.72,.05,[0,0,0],[.3,.1,.28]),o.add(Y,"#7e7974",-.45,.2,.2,[0,0,0],[.35,.25,.3]),o.geo()})(),Ye=(()=>{let o=new O;o.add(I,"#e8c25a",0,.3,0,[0,0,0],[.95,.75,.95]),o.add(I,"#d4aa45",0,.62,0,[0,0,0],[.6,.35,.6]);for(let d=0;d<14;d++){let v=d/14*6.283;o.add(J,"#f0d27a",Math.cos(v)*.8,.4,Math.sin(v)*.8,[0,-v,.8],[.04,.4,.04])}return o.geo()})(),sn=["#ff8fb0","#6fb8e8","#ffd84a"].map((o,d)=>{let v=new O,x=["#d63d3d","#ffffff","#2f7f5f"][d];v.box(o,.96,.9,.9,0,-.05,0),v.box(x,.98,.92,.18,0,-.05,0),v.box(x,.18,.92,.92,0,-.05,0);for(let M of[-1,1])v.add(I,x,M*.16,.48,0,[0,0,M*.7],[.18,.1,.09]);return v.add(I,x,0,.45,0,[0,0,0],[.08,.07,.08]),v.geo()}),Ee=(()=>{let o=new O,d="#f4f3ee";for(let v=0;v<3;v++){let x=.44+v*.12;o.add(J,d,0,x,0,[0,0,0],[.85,.06,.8]),o.add(J,d,0,x+.36,.38,[-.18,0,0],[.85,.62,.06])}for(let v of[-1,1])for(let x of[-1,1])o.add(J,d,v*.38,.22,x*.36,[x*.08,0,-v*.08],[.06,.46,.06]);return o.add(J,"#e8e6df",.1,.2,-.5,[0,.4,1.4],[.85,.06,.8]),o.geo()})(),Se=ne.map(([o,d,v,x])=>{let M=new Ge(x?ze:i===3?le:i===4?jt:i===5?sn[Math.abs(Math.round(o*7+v*3))%3]:be,E);return M.castShadow=M.receiveShadow=!0,Bt(M,o,d+.54,v),{x:o,y:d,y0:d,s:v,m:M,kd:x,on:!0,vy:0,pop:0}}),Cn=(()=>{let o=new O;o.add(ht,"#fffdf5",0,.5,0,[0,0,0],[.36,.34,.52]),o.add(ut,"#fffdf5",0,.66,.5,[1.1,0,0],[.2,.5,.2]),o.add(V,"#fffdf5",0,.95,-.36,[-.15,0,0],[.11,.75,.11]),o.add(ht,"#fffdf5",0,1.35,-.42,[0,0,0],[.19,.18,.21]),o.add(ut,"#f08a24",0,1.31,-.7,[-1.57,0,0],[.1,.34,.1]);for(let d of[-1,1])o.add(ht,"#222",d*.14,1.42,-.54,[0,0,0],[.045,.06,.045]),o.box("#222",.16,.04,.05,d*.12,1.52,-.56,[0,0,d*.5]),o.add(ht,"#e3e6e4",d*.34,.56,.06,[0,0,0],[.09,.22,.38]),o.box("#f08a24",.07,.25,.07,d*.15,.12,0),o.box("#f08a24",.18,.05,.26,d*.15,.03,-.07);return o.geo()})(),Gr=(()=>{let o=new O;o.box("#2f7fb5",1,.5,1.5,0,.75,-.35),o.box("#245f8a",1.1,.1,1.6,0,1,-.35);for(let d of[-1,1])o.add(V,"#33303f",d*.56,.36,-.45,[0,0,1.57],[.36,.12,.36]),o.add(V,"#f4d03f",d*.62,.36,-.45,[0,0,1.57],[.14,.06,.14]),o.box("#7a4a25",.08,.08,.8,d*.36,.85,.65);for(let d=0;d<22;d++)o.add(nt,_(["#f08a24","#f59a30","#e87a1a"]),f(-.38,.38),1.1+f(0,.3),-.35+f(-.6,.6),[0,0,0],[.19,.19,.19]);o.add(V,"#4a5573",0,.4,1.25,[0,0,0],[.27,.8,.24]),o.add(I,"#ffffff",0,1.1,1.22,[0,0,0],[.38,.45,.32]),o.add(I,"#f0b184",0,1.8,1.2,[0,0,0],[.29,.31,.29]),o.add(I,"#3a2a22",0,1.95,1.27,[0,0,0],[.31,.22,.3]),o.box("#3a2a22",.34,.08,.08,0,1.7,.92);for(let d of[-1,1])o.add(I,"#ffffff",d*.36,1.15,.95,[1.2,0,0],[.1,.3,.1]),o.add(I,"#222",d*.1,1.84,.92,[0,0,0],[.04,.05,.03]);return o.geo()})(),Bn=Kt.map(([o,d,v,x,M],b)=>{let S=new Ge(M?i===3?q:i===4?we:Gr:i===3?Et:i===4?Zt:Cn,E);return S.castShadow=!0,Bt(S,o,v,d),{x:o,x0:o,y:v,s:d,a:x,m:S,cart:M,ph:b*1.3,on:!0,fly:0}}),gs=(()=>{let o=new O;o.add(nt,"#4c7a3a",0,.4,0,[0,0,0],[.75,.5,.6]);for(let d=0;d<22;d++){let v=f(0,6.28),x=f(.1,1.3),M=Math.cos(x);o.add(ut,d%3?"#f3e6c2":"#e06a8f",Math.cos(v)*M*.75,.4+Math.sin(x)*.5,Math.sin(v)*M*.62,[Math.sin(v)*(1.57-x),0,-Math.cos(v)*(1.57-x)],[.07,.45,.07])}return o.geo()})(),kn=xe.map(([o,d,v])=>{let x=new Ge(i===3?Ct:i===4?Te:i===5?Ee:gs,E);return x.castShadow=!0,Bt(x,o,v,d),i<3&&x.scale.set(1.25,1,1.1),{x:o,s:d,y:v,m:x,on:!0}}),xs=(()=>{let o=new O;o.add(V,"#c93b32",0,.4,0,[0,0,0],[.85,.7,.85]),o.add(V,"#fff3d6",0,.78,0,[0,0,0],[.82,.08,.82]);for(let d of[.08,.72])o.add(V,"#e7a020",0,d,0,[0,0,0],[.92,.12,.92]);for(let d=0;d<12;d++){let v=d/12*6.283;o.box("#fff3d6",.05,.66,.05,Math.cos(v)*.87,.4,Math.sin(v)*.87,[0,-v,(d%2,0)])}return o.geo()})(),_s=ot.map(([o,d,v])=>{let x=new Ge(i===3?Pt:i===4?Ye:xs,E);return x.castShadow=!0,Bt(x,o,v,d),{x:o,s:d,y:v,m:x,t:0}}),Kn=nn.map(([o,d,v])=>{let x=new O;x.add(V,"#1746a8",0,0,0,[1.57,0,0],[.5,.14,.5]),x.add(V,"#ffffff",0,0,0,[1.57,0,0],[.35,.18,.35]),x.add(V,"#58b8ee",0,0,0,[1.57,0,0],[.24,.22,.24]),x.add(V,"#101828",0,0,0,[1.57,0,0],[.11,.26,.11]);let M=x.mesh();return Bt(M,o,v+1,d),{x:o,s:d,y:v,m:M,on:!0}}),ys=$t.map(([o,d,v])=>{let x=new O;x.box("#7a4a25",.18,2.6,.18,-.6,1.3,0),x.box("#7a4a25",.18,2.6,.18,.6,1.3,0),x.box("#8d5a35",1.6,.2,.26,0,2.6,0);let M=new de;M.add(x.mesh());let b=new O;b.add(new An(.16,.42,.6,14),"#f0b429",0,-.45,0),b.add(ht,"#f0b429",0,-.16,0,[0,0,0],[.17,.14,.17]),b.add(ht,"#8a5a12",0,-.8,0,[0,0,0],[.1,.1,.1]);let S=b.mesh();return S.position.y=2.5,S.scale.setScalar(1.35),M.add(S),Bt(M,o,v,d),o===0&&M.scale.set(4.4,1.75,1.5),o===0&&S.scale.set(1.35/2.5,1.35,1.35),{x:o,s:d,y:v,bell:S,on:!1,t:0}});for(let o of zt){let d=new O;if(i===4){for(let v of[-1.05,-.35,.35,1.05])d.add(V,"#7a4a25",v,-.2,0,[1.57,0,0],[.36,4.1,.36]),d.add(V,"#c9925a",v,-.2,-2.06,[1.57,0,0],[.3,.02,.3]);d.box("#5c3322",2.9,.12,.2,0,.05,-1.4),d.box("#5c3322",2.9,.12,.2,0,.05,1.4)}else if(i===3){d.add(V,"#a85d2e",0,-.16,0,[0,0,0],[1.6,.1,2.1]),d.add(V,"#d0873f",0,-.1,0,[0,0,0],[1.5,.1,2]),d.add(V,"#e9a65a",0,-.045,0,[0,0,0],[1.05,.02,1.4]);for(let v=0;v<12;v++){let x=v/12*6.283;d.add(Y,"#a85d2e",Math.cos(x)*1.25,-.04,Math.sin(x)*1.68,[0,0,0],[.09,.03,.09])}}else for(let v=0;v<5;v++)d.box(v%2?"#b67a42":"#c98d52",2.8,.25,.76,0,-.13,-1.6+v*.8);if(i<3)for(let v of[-1,1])d.box("#d63d3d",.16,.34,4.1,v*1.4,-.13,0);o.m=d.mesh(!0,!0),Bt(o.m,0,0,o.s)}let Mo=(()=>{let o=new O;o.add(new Rn(.3,.115,7,16),"#d98324");for(let d=0;d<16;d++){let v=d/16*6.283;o.add(nt,"#ffeec2",Math.cos(v)*(.3+(d%2?.05:-.05)),Math.sin(v)*(.3+(d%2?.05:-.05)),d%4<2?.1:-.1,[0,0,0],[.03,.04,.03])}return o.geo()})(),Hi=new ir(Mo,E,ie.length);Hi.frustumCulled=!1,w.add(Hi);let U=ie.map(([o,d,v,,x])=>({x:o,y:d,s:v,p:x,on:!0,f:0}));if(i===4)for(let o of U)qt.some(d=>o.s>d+1&&o.s<d+9)&&(o.kz=!0);let Q=new de,st=2.7;if(i===1){let o=new O;o.add(new An(st,st,2.6,30),"#f6c431",0,0,0,[0,0,1.57]);for(let d of[-1,1]){o.add(new An(st*.9,st*.9,.1,30),"#ffdf72",d*1.32,0,0,[0,0,1.57]);for(let[v,x,M]of[[1.2,.6,.42],[-.8,1.1,.5],[-1,-1,.34],[.7,-1.3,.46],[0,0,.3]])o.add(new An(M,M,.12,12),"#d99a17",d*1.37,v,x,[0,0,1.57])}for(let d=0;d<11;d++){let v=d/11*6.283;o.add(nt,"#d99a17",(d%3-1)*.75,Math.cos(v)*st,Math.sin(v)*st,[v,0,0],[.38,.09,.38])}Q.add(o.mesh())}Q.visible=!1,w.add(Q);let lt=ae.map(([o,d,v],x)=>{let M=new O(.028),b=v?i===3?1.2:1.3:2.95,S=v?i===3?1.15:.85:.7,C=v?1.05:.42;if(i===5){if(v){M.box("#2a2a33",1.5,2.2,1.1,0,1.1,0);for(let ft of[.55,1.45])M.add(V,"#4a4a55",0,ft,.56,[1.57,0,0],[.42,.04,.42]),M.add(V,"#15151a",0,ft,.58,[1.57,0,0],[.2,.04,.2]);M.box("#c4303a",1.52,.1,1.12,0,2.2,0),M.add(Y,"#ffd84a",.5,2.35,0,[0,0,0],[.14,.16,.14])}else{M.box("#8d5a35",5.9,.12,.9,0,.42,0),M.box("#c4303a",5.7,.12,.8,0,.52,0);for(let ft of[-2.6,0,2.6])for(let z of[-1,1])M.box("#5c3322",.12,.42,.12,ft,.21,z*.35)}let ct=M.mesh(!0,!0);return Bt(ct,o,0,d),{x:o,s:d,hi:v,hw:v?.85:2.95,hd:v?.6:.5,h:v?2.2:.62,m:ct,on:!0}}if(i===4){if(v){M.add(V,"#e8c25a",0,1.05,0,[0,0,1.57],[1.05,2.3,1.05]);for(let ft of[-1,1])M.add(V,"#d4aa45",ft*1.16,1.05,0,[0,0,1.57],[.98,.03,.98]),M.add(V,"#c9952f",ft*1.17,1.05,0,[0,0,1.57],[.5,.03,.5]);for(let ft of[-.5,.5])M.add(V,"#d63d3d",ft,1.05,0,[0,0,1.57],[1.07,.08,1.07])}else{M.add(V,"#7a4a25",0,.3,0,[0,0,1.57],[.3,5.9,.3]);for(let ft of[-1,1])M.add(V,"#c9925a",ft*2.96,.3,0,[0,0,1.57],[.27,.02,.27]);for(let ft=0;ft<5;ft++)M.add(Y,"#6f9f42",-2.2+ft*1.1,.55,0,[0,0,0],[.2,.08,.18])}let ct=M.mesh(!0,!0);return Bt(ct,o,0,d),{x:o,s:d,hi:v,hw:v?1.2:2.95,hd:v?1.1:.5,h:v?2.1:.55,m:ct,on:!0}}if(i===3){if(v){M.add(V,"#c7ccd3",0,.95,0,[0,0,0],[1.15,1.9,1.15]),M.add(V,"#aeb5be",0,1.92,0,[0,0,0],[1.2,.1,1.2]),M.add(I,"#3a2a22",0,2.05,0,[0,0,0],[.2,.14,.2]);for(let ft of[-1,1])M.add(J,"#3a2a22",ft*1.25,1.55,0,[0,0,0],[.3,.14,.5]);M.add(V,"#c9302c",0,.95,0,[0,0,0],[1.16,.25,1.16])}else{M.box("#c9302c",5.9,.16,1.4,0,.08,0);for(let ft of[-2.2,-1.1,0,1.1,2.2])M.box("#ffffff",.18,.17,1.42,ft,.08,0);for(let ft=0;ft<7;ft++){let z=-2.5+ft*.83;if(M.add(V,"#ffffff",z,.18,0,[0,0,0],[.36,.06,.36]),M.add(V,"#3f6fb5",z,.185,0,[0,0,0],[.365,.02,.365]),ft%2)for(let[K,dt]of[[-.12,0],[.12,0],[0,.12]])M.add(I,"#5f8f35",z+K,.29,dt,[0,.4,0],[.17,.07,.08]);else M.add(bt,"#d99a3c",z,.32,0,[0,.5,0],[.22,.18,.22])}}let ct=M.mesh(!0,!0);return Bt(ct,o,0,d),{x:o,s:d,hi:v,hw:b,hd:S,h:v?2.05:.55,m:ct,on:!0}}let G=(ct,ft,z,K)=>{for(let dt=0;dt<5;dt++){let At=dt*1.257;M.nl(I,"#ff8fb0",ct+Math.cos(At)*.07,ft+(K?Math.sin(At)*.07:0),z+(K?0:Math.sin(At)*.07),[0,0,0],[.05,K?.05:.02,K?.02:.05])}M.nl(I,"#ffd84a",ct,ft,z,[0,0,0],[.035,.035,.035])};M.add(J,"#fffaf0",0,C/2,0,[0,0,0],[b*2,C,S*2]);for(let ct of[-1,1]){for(let ft=0;ft<b*2/.36;ft++)M.nl(I,"#ee3f5c",-b+.18+ft*.36,.06,ct*S,[0,0,0],[.17,.09,.03]);for(let ft=0;ft<Math.floor(b*2/.6);ft++)G(-b+.35+ft*.6,C*.62,ct*(S+.015),1)}let Z=(ct,ft,z)=>{if(M.add(V,"#ffffff",ct,C+.04,ft,[0,0,0],[.33,.05,.33]),z===0)for(let[K,dt,At]of[[-.1,.13,-.08],[.1,.13,-.08],[0,.13,.1],[0,.25,0]])M.add(I,"#5f8f35",ct+K,C+dt,ft+At,[0,.4,0],[.18,.075,.085]);else if(z===1)for(let[K,dt,At]of[[-.11,.12,0],[.11,.12,0],[0,.24,0]])M.add(bt,"#d99a3c",ct+K,C+dt,ft+At,[0,.5,0],[.17,.2,.17]);else M.add(I,"#e0452c",ct,C+.08,ft,[0,0,0],[.24,.12,.24])};if(v){for(let ct of[-.85,0,.85])Z(ct,-.45,(x+Math.round(ct+1))%3);M.add(V,"#d63d3d",-.5,C+.42,.3,[0,0,0],[.42,.7,.42]),M.add(V,"#fff3df",-.5,C+.8,.3,[0,0,0],[.45,.08,.45]),M.add(I,"#2a1830",-.5,C+.89,.3,[0,0,0],[.07,.07,.07]),M.add(V,"#1f8f8a",.5,C+.3,.3,[0,0,0],[.4,.46,.4]),M.add(V,"#e7a020",.5,C+.72,.3,[0,0,0],[.33,.4,.33]),M.add(I,"#e7a020",.5,C+.95,.3,[0,0,0],[.32,.14,.32])}else for(let ct=0;ct<7;ct++)Z(-2.5+ct*.83,ct%2?.22:-.2,ct%3);let it=M.mesh(!0,!0);return Bt(it,o,0,d),{x:o,s:d,hi:v,hw:b,hd:S,h:v?2.15:.6,m:it,on:!0}}),rt=Gt.map(([o,d,v],x)=>{let M=new O,b=["#d63d3d","#1f8f8a","#e7a020","#7a4fb0"][x],S=Math.round(v*2/.5);for(let G=0;G<5;G++)M.box(G%2?"#fff3df":b,.64,.14,v*2,-1.28+G*.64,-.07,0);for(let G of[-1,1]){for(let Z=0;Z<5;Z++)M.add(nt,Z%2?"#fff3df":b,-1.28+Z*.64,-.16,G*v,[0,0,0],[.32,.22,.07]);for(let Z of[-1,1])M.add(V,"#7a4a25",Z*1.4,-3.2,G*(v-.2),[0,0,0],[.09,6,.09])}let C=M.mesh(!0,!0);return Bt(C,o,F,d),{x:o,s:d,hl:v,m:C,t:0}}),Dt=(o=>{let d=new O(.03);d.add(I,"#5f8f35",0,0,0,[0,0,0],[.46,.21,.22]);for(let v of[-.22,0,.22])d.nl(I,"#456f24",v,0,0,[0,0,.25],[.025,.205,.215]);return d.nl(I,"#f4ead0",.42,0,0,[0,0,0],[.07,.12,.13]),d.nl(I,"#f4ead0",-.42,0,0,[0,0,0],[.07,.12,.13]),d}),Ft=De.map(([o,d])=>{let v=Dt().mesh();return Bt(v,o,1,d),v.scale.setScalar(1.45),{x:o,s:d,y:0,m:v,on:!0}}),Lt=(()=>{let o=new O(.03);if(i===1){o.add(J,"#3f5fa8",0,.35,0,[0,0,0],[.62,.22,.26]),o.add(J,"#2f4680",0,.47,0,[0,0,0],[.66,.08,.3]);for(let v of[-1,1])o.add(J,"#3f5fa8",v*.19,-.12,0,[0,0,v*.07],[.27,.85,.24]),o.add(J,"#8da7e0",v*.22,-.54,0,[0,0,v*.07],[.3,.08,.27]);o.nl(J,"#e7a020",-.2,-.05,-.135,[0,0,0],[.16,.16,.02])}else if(i===5){o.add(J,"#c4303a",0,.06,-.1,[0,0,0],[.22,.1,.18]),o.add(J,"#c4303a",0,.05,.32,[0,0,0],[.3,.06,.62]),o.add(J,"#c4303a",0,.05,.66,[0,.785,0],[.21,.06,.21]);for(let v=0;v<3;v++)o.nl(J,"#ffd84a",0,.085,.12+v*.22,[0,.6,0],[.3,.02,.05])}else if(i===4){o.add(I,"#5b6b54",0,.1,0,[0,0,0],[.5,.22,.48]);for(let v of[-.22,0,.22])o.nl(I,"#46543f",v,.12,0,[0,0,0],[.02,.21,.47-Math.abs(v)]);o.add(I,"#46543f",0,.02,-.42,[.15,0,0],[.33,.05,.2])}else if(i===3){o.tor=1;for(let v of[-1,1])o.add(new Rn(.24,.055,8,20),"#3a2a22",v*.3,0,0);o.tor=0,o.add(J,"#3a2a22",0,.05,0,[0,0,0],[.16,.06,.06]);for(let v of[-1,1])o.nl(V,"#bfe6ff",v*.3,0,0,[1.57,0,0],[.2,.02,.2]),o.add(J,"#3a2a22",v*.53,.05,.28,[0,0,0],[.05,.05,.58])}else{o.tor=1,o.add(new Rn(.24,.08,10,20),"#ffc531",0,.35,0),o.tor=0,o.add(V,"#ffc531",0,-.2,0,[0,0,0],[.075,.7,.075]);for(let v of[-.28,-.48])o.add(J,"#ffc531",.15,v,0,[0,0,0],[.22,.1,.1])}let d=o.mesh();return Bt(d,at[0],at[2],at[1]),d.scale.setScalar(1.3),{x:at[0],s:at[1],y:at[2],m:d,on:!0}})(),Wt="#fff4df",se="#ecd6b8",Jt="#c9773f",te=new de,Ie=new de,ln=new de,qe=[],Ae=new de,ue=new de,kt=new de,Vi=new de;Ae.add(ue);{let o=new O(.028);o.add(I,Wt,0,.8,.05,[0,0,0],[.43,.41,.6]);for(let[C,G,Z,it]of[[0,1.06,-.22,.2],[.26,.98,.42,.17],[-.27,.98,.42,.17],[.3,.95,-.1,.17],[0,.98,.56,.18]])o.add(I,Wt,C,G,Z,[0,0,0],[it,it*.85,it]);o.nl(I,Jt,-.17,1,.16,[0,0,0],[.28,.235,.32]),o.nl(I,Jt,.33,.82,.3,[0,0,0],[.13,.19,.2]),o.nl(I,se,0,.58,.05,[0,0,0],[.34,.21,.5]),o.add(I,Wt,0,1.1,.68,[.7,0,0],[.1,.2,.1]),o.add(V,Wt,0,1.02,-.46,[-.5,0,0],[.19,.5,.19]),o.tor=1,o.add(new Rn(.23,.06,8,18),"#e23c3c",0,1.04,-.5,[1.1,0,0]),o.tor=0,o.add(I,"#ffc531",0,.82,-.72,[0,0,0],[.12,.13,.12]),o.nl(I,"#c9861b",0,.71,-.74,[0,0,0],[.05,.05,.05]),ue.add(o.mesh());let d=new O(.026);d.add(I,Wt,0,.12,0,[0,0,0],[.34,.35,.33]),d.nl(I,Jt,-.17,.18,-.12,[0,0,0],[.2,.25,.235]),d.add(I,"#f9d9c2",0,-.08,-.27,[0,0,0],[.33,.2,.24]);let v=new O(.026),x=new O(.026),M=new O(.02);v.nl(J,"#2a1830",0,-.15,-.485,[0,0,0],[.2,.025,.03]);for(let C of[-1,1]){d.nl(I,"#2a1830",C*.1,-.02,-.485,[0,0,0],[.032,.045,.025]),v.nl(I,"#2a1830",C*.11,-.135,-.48,[0,0,0],[.02,.03,.02]),v.add(I,"#fff9d6",C*.175,.2,-.25,[0,0,0],[.155,.155,.13]),v.nl(I,"#2a1830",C*.17,.165,-.365,[0,0,0],[.06,.04,.025]),x.add(I,"#fffdf0",C*.2,.26,-.26,[0,0,0],[.2,.235,.14]),x.nl(I,"#2a1830",C*.17,.24,-.395,[0,0,0],[.038,.045,.02]),x.nl(J,"#2a1830",C*.21,.55,-.3,[0,0,-C*.45],[.24,.05,.05]),M.nl(I,C<0?"#b9672f":"#f2dfc0",C*.175,.2,-.25,[0,0,0],[.16,.16,.13]),M.nl(new Rn(.1,.021,8,16,Math.PI),"#2a1830",C*.175,.215,-.375,[0,0,Math.PI]),M.nl(I,"#f59a8a",C*.27,.02,-.4,[0,0,0],[.075,.045,.03]),d.add(I,C<0?Jt:Wt,C*.47,.1,.04,[0,0,-C*.35],[.22,.1,.1]),d.nl(I,"#f0a79a",C*.48,.09,-.03,[0,0,-C*.35],[.15,.055,.05]);for(let G=0;G<9;G++){let Z=G/8,it=.1*(1-Z*.72);d.add(I,G%2?"#a98d74":"#8f7460",C*(.13+Math.sin(Z*1.5)*.42),.42+Math.sin(Z*2)*.3,.02+Z*.06,[0,0,0],[it,it,it])}}for(let[C,G]of[[0,.47],[-.12,.42],[.12,.42]])d.add(I,"#fffaf0",C,G,-.13,[0,0,0],[.1,.09,.1]);d.add(ut,se,0,-.34,-.27,[Math.PI,0,0],[.08,.26,.08]),x.add(I,"#6d1830",0,-.17,-.43,[0,0,0],[.15,.13,.09]),x.nl(J,"#ffffff",0,-.085,-.505,[0,0,0],[.15,.05,.03]),x.nl(I,"#f0707a",0,-.235,-.485,[0,0,0],[.08,.045,.04]),M.nl(new Rn(.13,.02,8,18,Math.PI),"#2a1830",0,-.1,-.5,[0,0,Math.PI]);for(let[C,G]of[[v,te],[x,Ie],[M,ln]])G.add(C.mesh()),kt.add(G);for(let C=0;C<4;C++){let G=new O(.015);G.add(I,"#7fd4f5",0,0,0,[0,0,0],[.05,.075,.045]),G.add(ut,"#7fd4f5",0,.085,0,[0,0,0],[.036,.1,.036]);let Z=G.mesh(!1);qe.push(Z),Ie.add(Z)}kt.add(d.mesh());let b=new us(1,20,8,0,Math.PI*2,0,Math.PI*.47),S=new O(-1);for(let C of[-1,1])S.add(b,"#2a1830",C*.175,.192,-.25,[-.1,0,0],[.17,.17,.146]),S.add(b,C<0?"#a85d2e":"#e3c9a6",C*.175,.212,-.25,[-.1,0,0],[.178,.178,.156]);Vi.add(S.mesh()),kt.add(Vi),kt.position.set(0,1.3,-.62),ue.add(kt)}let Le=[[-.22,-.3],[.22,-.3],[-.22,.38],[.22,.38]].map(([o,d])=>{let v=new O(.024);v.add(V,Wt,0,-.2,0,[0,0,0],[.11,.42,.11]),v.add(V,"#4a3440",0,-.44,0,[0,0,0],[.12,.13,.12]);let x=v.mesh();return x.position.set(o,.52,d),ue.add(x),x}),Pn=(()=>{let o=new O(.03);return o.add(I,Wt,0,0,0),o.nl(I,Jt,-.45,.55,.35,[0,0,0],[.52,.5,.5]),o.nl(I,Jt,.6,-.2,.45,[0,0,0],[.42,.46,.42]),o.nl(I,se,0,-.3,-.1,[0,0,0],[.8,.72,.8]),o.mesh()})();ue.add(Pn),w.add(Ae),Ae.scale.setScalar(1.05);let _e=new de,jn=new de,yn=new de,Ce=new de;{let o=new O(.03),d="#f6c19b";o.add(new An(.34,.5,.62,20),"#5a3f86",0,.52,0),o.nl(new An(.485,.5,.05,20),"#ffd84a",0,.28,0);for(let b of[-1,1])o.add(I,"#7b2d3e",b*.2,.1,-.1,[0,0,0],[.16,.1,.24]);o.add(I,"#3f9c8f",0,1.15,0,[0,0,0],[.46,.46,.37]);for(let b of[.95,1.13,1.31])o.nl(I,"#ffd84a",0,b,-.375,[0,0,0],[.035,.035,.02]);o.add(I,"#3f9c8f",-.47,1.08,-.04,[0,0,-.5],[.12,.32,.12]),o.add(I,d,-.62,.82,-.08,[0,0,0],[.11,.11,.11]),_e.add(o.mesh());let v=new O(.03);v.add(I,"#c42a6e",0,.02,.06,[0,0,0],[.45,.47,.4]),v.add(I,"#c42a6e",0,-.42,-.12,[0,0,0],[.15,.11,.12]),v.add(I,d,0,0,-.13,[0,0,0],[.34,.36,.29]);for(let b=0;b<13;b++){let S=b/13*6.283;for(let C=0;C<4;C++){let G=C*1.57;v.nl(I,b%2?"#ffffff":"#ffe08a",Math.cos(S)*.4+Math.cos(G)*.035,.04+Math.sin(S)*.41+Math.sin(G)*.035,-.13+b%3*.04,[0,0,0],[.035,.035,.03])}}for(let b of[-1,1])v.nl(new Rn(.075,.02,8,14,Math.PI),"#2a1830",b*.13,.06,-.4,[0,0,0]),v.nl(J,"#7a4a35",b*.14,.2,-.385,[0,0,-b*.15],[.15,.035,.03]),v.nl(I,"#f08f7a",b*.21,-.07,-.37,[0,0,0],[.07,.05,.04]);v.add(I,"#eda27c",0,-.02,-.43,[0,0,0],[.075,.07,.06]),v.nl(new Rn(.1,.02,8,14,Math.PI),"#2a1830",0,-.11,-.41,[0,0,Math.PI]),v.nl(I,"#5c3322",-.19,-.17,-.36,[0,0,0],[.022,.022,.02]),jn.add(v.mesh()),jn.position.y=1.85,_e.add(jn);let x=new O(.026);x.add(I,"#3f9c8f",0,-.04,-.22,[1.25,0,0],[.12,.34,.12]),x.add(I,d,0,-.02,-.55,[0,0,0],[.11,.11,.11]),x.add(V,"#ffffff",0,.1,-.72,[0,0,0],[.42,.05,.42]);for(let[b,S,C]of[[-.15,.2,-.62],[.14,.2,-.62],[0,.2,-.82],[0,.34,-.7]])x.add(I,"#5f8f35",b,S,C,[0,.3,0],[.2,.09,.1]);yn.add(x.mesh()),yn.position.set(.34,1.25,0),_e.add(yn);let M=new O(.03);M.add(V,"#d63d3d",0,0,-.85,[0,0,0],[.56,.6,.56]),M.add(V,"#fff3df",0,.3,-.85,[0,0,0],[.6,.07,.6]);for(let b=0;b<9;b++){let S=b*.698;M.nl(I,"#ffffff",Math.cos(S)*.56,-.03,-.85+Math.sin(S)*.56,[0,0,0],[.055,.055,.055])}for(let b=0;b<9;b++){let S=b*.9,C=b<6?.33:.12;M.add(I,"#5f8f35",Math.cos(S)*C,.38+(b<6?0:.14),-.85+Math.sin(S)*C,[0,S,0],[.23,.1,.11])}for(let b of[-1,1])M.add(J,"#2a1830",b*.64,.12,-.85,[0,0,0],[.16,.09,.26]),M.add(I,"#3f9c8f",b*.56,-.02,-.32,[1.35,0,b*.1],[.13,.42,.13]),M.add(I,d,b*.64,.06,-.74,[0,0,0],[.12,.12,.12]);Ce.add(M.mesh()),Ce.position.y=1.16,_e.add(Ce)}_e.scale.setScalar(1.08),w.add(_e);let Ue=new de,vn=new de,He=new de,ni=new de,Mi=new de,ii=new de,bo=new de;Ue.add(vn);let Hr="#f0b184",Vr,So;{let o=new O(.03);o.add(I,"#8a4b32",0,1.22,0,[0,0,0],[.46,.5,.34]),o.nl(I,"#8fc7e8",0,1.22,-.05,[0,0,0],[.17,.49,.335]);for(let S of[-.07,.07])o.nl(I,"#6dabd2",S,1.22,-.06,[0,0,0],[.016,.47,.335]);for(let S of[1.05,1.25,1.43])o.nl(I,"#2a1830",0,S,-.385+(S>1.4?.04:0),[0,0,0],[.026,.026,.02]);o.add(V,"#ffffff",0,.82,0,[0,0,0],[.4,.22,.31]);for(let S of[-1,1])o.add(V,"#ffffff",S*.2,.66,0,[0,0,0],[.21,.26,.25]);for(let S=0;S<10;S++){let C=S/10*6.283;o.nl(I,"#ee3f5c",Math.cos(C)*.4,.84,Math.sin(C)*.31,[0,0,0],[.05,.05,.05])}for(let S of[-1,1])for(let C=0;C<6;C++){let G=C/6*6.283+.5;o.nl(I,"#ee3f5c",S*.2+Math.cos(G)*.205,.66,Math.sin(G)*.245,[0,0,0],[.045,.045,.045])}vn.add(o.mesh());let d=new O(.03);d.add(I,Hr,0,0,0,[0,0,0],[.36,.42,.34]);for(let S of[-1,1])d.add(I,Hr,S*.37,-.02,.03,[0,0,0],[.09,.12,.07]),d.nl(I,"#e8e4ea",S*.31,.1,.06,[0,0,0],[.08,.14,.16]),d.add(I,"#f4f1f5",S*.23,-.13,-.33,[0,0,S*.28],[.27,.1,.1]);d.add(I,"#e08c66",0,-.01,-.39,[0,0,0],[.13,.12,.12]),He.add(d.mesh());let v=new O(.024);for(let S of[-1,1])v.add(I,"#ffffff",S*.15,0,0,[0,0,0],[.14,.17,.1]),v.nl(I,"#2a1830",S*.14,-.01,-.095,[0,0,0],[.035,.045,.02]);ni.add(v.mesh()),ni.position.set(0,.14,-.28),He.add(ni);let x=new O(.02);for(let S of[-1,1])x.nl(new Rn(.095,.022,8,16,Math.PI),"#2a1830",S*.15,.12,-.345,[0,0,Math.PI]),x.nl(I,"#ee8f72",S*.26,-.02,-.25,[0,0,0],[.07,.05,.04]);x.nl(new Rn(.11,.022,8,16,Math.PI),"#2a1830",0,-.235,-.335,[0,0,Math.PI]),bo.add(x.mesh(!1)),He.add(bo);let M=new O(.02);M.add(I,"#6d1830",0,0,0,[0,0,0],[.15,.17,.08]),M.nl(I,"#f0707a",0,-.08,-.05,[0,0,0],[.09,.06,.05]),Mi.add(M.mesh()),Mi.position.set(0,-.3,-.25),He.add(Mi);let b=new O(.03);b.add(I,"#5b6b54",0,.04,.02,[0,0,0],[.43,.19,.42]);for(let S of[-.2,0,.2])b.nl(I,"#46543f",S,.05,.02,[0,0,0],[.015,.185-Math.abs(S)*.1,.415-Math.abs(S)*.2]),b.nl(I,"#46543f",0,.05,.02+S,[0,0,0],[.42-Math.abs(S)*.2,.185-Math.abs(S)*.1,.015]);b.add(I,"#46543f",0,-.03,-.36,[.15,0,0],[.28,.045,.17]),ii.add(b.mesh()),ii.position.y=.33,He.add(ii),He.position.y=1.98,vn.add(He),Vr=[-1,1].map(S=>{let C=new O(.026);C.add(I,"#8fc7e8",0,-.27,0,[0,0,0],[.115,.34,.115]),C.add(I,Hr,0,-.64,0,[0,0,0],[.125,.13,.12]);let G=C.mesh();return G.position.set(S*.41,1.5,0),vn.add(G),G}),So=[-1,1].map(S=>{let C=new O(.024);C.add(V,Hr,0,-.2,0,[0,0,0],[.085,.36,.085]),C.add(V,"#ffffff",0,-.38,0,[0,0,0],[.1,.14,.1]),C.add(I,"#33303f",0,-.5,-.07,[0,0,0],[.13,.09,.21]);let G=C.mesh();return G.position.set(S*.19,.6,0),vn.add(G),G})}w.add(Ue),Ue.scale.setScalar(1.06);let yt={x:0,y:0,s:0,role:"",fly:0,vy:0,vx:0,rot:Math.PI,run:0,seen:!1},wo=[],Wi=ee.map(([o,d,v])=>{let x=new O(.03);for(let b=0;b<8;b++){let S=b/7,C=.2*(1-S*.85);x.add(I,"#e8271c",Math.sin(S*1.7)*.22-.1,.28-S*.72,0,[0,0,0],[C,C*1.1,C])}x.add(I,"#3f8f3a",-.1,.42,0,[0,0,0],[.17,.07,.17]),x.add(V,"#3f8f3a",-.07,.55,0,[0,0,-.3],[.04,.2,.04]),x.nl(I,"#ff9a8c",-.17,.22,-.17,[0,0,.2],[.035,.1,.03]);let M=x.mesh();return Bt(M,o,v+1.05,d),M.scale.setScalar(1.25),{x:o,s:d,y:v,m:M,on:!0}}),vs=new Ge(new ao(.52,20),new yi({color:"#3a2413",transparent:!0,opacity:.38,depthWrite:!1}));vs.rotation.x=-Math.PI/2,w.add(vs);let cr=Kn[0].m.clone();cr.scale.setScalar(.6),w.add(cr);let Ms=Ht.map(([o,d])=>{let v=new O(.03);v.add(V,"#ffffff",0,-.28,0,[0,0,0],[.5,.04,.5]);for(let[M,b,S]of[[-.17,0,0],[.17,0,0],[0,.3,0]]){v.add(J,"#ff8fb6",M,b,S,[0,.3,0],[.3,.3,.3]);for(let C=0;C<4;C++)v.nl(Y,"#ffffff",M+f(-.12,.12),b+.15,S+f(-.12,.12),[0,0,0],[.05,.02,.05])}let x=v.mesh();return Bt(x,o,1,d),x.scale.setScalar(1.3),{x:o,s:d,y:0,m:x,on:!0}}),Wr=Mt.map(o=>({s:o,on:!1})),bi=new de,Xi=new de,lr=[];if(i===3){let o=new O(.03);o.add(V,"#ffffff",0,.28,0,[0,0,0],[.42,.56,.42]),o.add(V,"#ff8fb6",0,.3,0,[0,0,0],[.425,.2,.425]),o.add(V,"#7a4a25",0,.3,0,[0,0,0],[.43,.04,.43]),bi.add(o.mesh());let d=new O(.03);d.add(V,"#ff8fb6",0,0,0,[0,0,0],[.46,.07,.46]),d.add(I,"#ffffff",0,.06,0,[0,0,0],[.12,.05,.12]),Xi.add(d.mesh()),Xi.position.y=.6,bi.add(Xi),Bt(bi,.55,0,pt+2.45);for(let v=0;v<4;v++){let x=Dt().mesh();x.scale.setScalar(1.15),x.visible=!1,w.add(x),lr.push({m:x,vx:0,vy:0,vs:0,x:0,y:0,s:0})}}let hr=new de,qi=new de,bs=[];if(i===3){let o=new O(.03);o.add(V,"#d63d3d",0,0,0,[1.57,0,0],[1,2.4,1]),o.add(I,"#d63d3d",0,0,-1.2,[0,0,0],[1,1,.4]),o.add(V,"#2a2a33",0,.95,0,[0,0,0],[.12,.3,.12]),o.add(J,"#2a2a33",0,1.12,0,[0,0,0],[.9,.14,.14]);for(let M of[-1,1])for(let b of[-1,1])o.add(V,"#2a2a33",M*.75,-.85,b*.8,[0,0,1.57],[.3,.2,.3]);o.add(V,"#c7ccd3",0,0,-1.45,[1.57,0,0],[.35,.3,.35]),hr.add(o.mesh()),hr.visible=!1,w.add(hr);let d=new O(.03);d.add(J,"#6d7480",0,.2,0,[0,0,0],[3.4,.3,.8]),d.add(J,"#d63d3d",0,.37,0,[0,0,0],[3.42,.08,.5]),d.add(J,"#2a2a33",0,.03,.05,[0,0,0],[3.3,.08,.5]),d.add(V,"#9aa3ad",0,.75,.25,[-.5,0,0],[.2,.8,.2]),qi.add(d.mesh()),qi.visible=!1,w.add(qi);let v=new An(1,1,1,9,1,!0),x=new ds({color:"#8d96a1",side:Xn});for(let M=0;M<12;M++){let b=new Ge(v,x);b.visible=!1,w.add(b),bs.push(b)}}let fr=new de;if(i===4){let o=new O(.03);for(let d of[-1,1])o.add(J,"#7a4a25",d*.42,.06,0,[0,0,0],[.1,.1,2.1]),o.add(V,"#7a4a25",d*.42,.25,-1.05,[1.57,0,0],[.06,.4,.06]),o.add(J,"#5c3322",d*.42,.2,0,[0,0,0],[.08,.25,.08]);for(let d=0;d<5;d++)o.add(J,"#c9925a",0,.3,-.8+d*.4,[0,0,0],[1.05,.08,.32]);o.add(V,"#d63d3d",0,.45,-1.1,[0,0,1.57],[.04,.9,.04]),fr.add(o.mesh())}fr.visible=!1,Ae.add(fr);let Xr=new de;i===4&&(Xr.add(fr.children[0].clone()),Bt(Xr,0,gt(It[2],wt),wt+1)),w.add(Xr);let nu=(()=>{let o=new O;o.add($,"#ffc531",0,0,0,[0,0,0],[.5,.42,.65]);for(let d of[-.15,.18])o.add($,"#2a1830",0,0,d,[0,0,0],[.51,.43,.1]);o.add($,"#2a1830",0,.05,-.6,[0,0,0],[.33,.33,.3]);for(let d of[-1,1])o.add($,"#eaf6ff",d*.45,.4,0,[0,0,d*.5],[.35,.08,.25]);return o.geo()})(),To=48,In=new ir(nu,E,To);In.frustumCulled=!1,In.visible=!1,w.add(In);let iu=Array.from({length:To},(o,d)=>({a:Math.random()*6.28,b:Math.random()*6.28,r:.4+Math.random(),w:1.5+Math.random()*2.5})),rn=new de,ur=new de;if(i===4){let o=()=>{let d=new O(.03);d.add(I,"#b5683a",0,.42,0,[0,0,0],[.46,.44,.46]),d.add(V,"#b5683a",0,.85,0,[0,0,0],[.28,.16,.28]),d.add(V,"#8d4a25",0,.94,0,[0,0,0],[.32,.05,.32]),d.add(V,"#f0a820",0,.92,0,[0,0,0],[.26,.04,.26]);for(let v of[0,2,4.2])d.add(I,"#f0a820",Math.cos(v)*.3,.85,Math.sin(v)*.3,[0,0,0],[.07,.16,.07]);for(let v=0;v<8;v++){let x=v/8*6.283;d.nl(I,"#e8d0a0",Math.cos(x)*.46,.42,Math.sin(x)*.46,[0,-x,0],[.03,.04,.04])}return d.mesh()};rn.add(o()),Bt(rn,.55,0,pt+2.45),ur.add(o()),Bt(ur,0,0,St-3)}let qr=!1;w.add(rn),w.add(ur);let su=o=>{let d=new O(.03),v=["#f0b184","#e8a878","#f6c19b","#d99a6c"][o],x=o%2===1,M=["#f4f1ea","#d6336c","#4f8fd6","#2f9e6a"][o],b=["#3a3a44","#5a3f86","#5c4636","#c9502f"][o];for(let S of[-1,1])d.add(V,x?v:b,S*.12,.36,0,[0,0,0],[.08,.68,.08]),d.add(J,"#2a1d18",S*.12,.05,.06,[0,0,0],[.13,.1,.22]);x?d.add(ut,b,0,.68,0,[0,0,0],[.34,.72,.34]):d.add(V,b,0,.82,0,[0,0,0],[.2,.22,.16]),d.add(V,M,0,1.13,0,[0,0,0],[.2,.5,.15]),o===0&&d.add(J,"#3a3a44",0,1.15,.1,[0,0,0],[.32,.42,.06]);for(let S of[-1,1])d.add(V,M,S*.31,1.22,0,[0,0,S*1.25],[.06,.3,.06]),d.add(I,v,S*.45,1.16,0,[0,0,0],[.06,.06,.06]);d.add(I,v,0,1.58,0,[0,0,0],[.17,.19,.17]);for(let S of[-1,1])d.nl(Y,"#1d1a17",S*.06,1.61,.155,[0,0,0],[.025,.03,.02]);return d.nl(I,"#e48a6a",0,1.53,.16,[0,0,0],[.04,.035,.03]),x?(d.add(I,["","#f6d860","","#ffffff"][o],0,1.65,-.02,[0,0,0],[.2,.17,.2]),d.add(ut,["","#f6d860","","#ffffff"][o],0,1.5,-.14,[.3,0,0],[.15,.3,.06])):(d.add(I,o===2?"#6b6b6b":"#2a1d18",0,1.7,-.01,[0,0,0],[.18,.09,.18]),o===2&&d.add(J,"#5a5a5a",0,1.68,.17,[0,0,0],[.2,.03,.12]),d.nl(I,"#2a1d18",0,1.5,.165,[0,0,0],[.08,.025,.02])),d.mesh(!0,!1)},wl=[0,1,2,3].map(su),Tl=()=>{let o=new de,d=new O(.02);return d.add(J,"#e0302c",0,.12,0,[0,0,.2],[.05,.26,.2]),d.add(J,"#ffd84a",0,.02,0,[0,0,0],[.06,.04,.21]),o.add(d.mesh(!1,!1)),o},Eo=oe.map(([o,d,v,x,M],b)=>{let S=(d-1)*.85,C=[];for(let Z=0;Z<d;Z++){let it=wl[(Z+b)%4].clone();w.add(it),it.visible=!1,C.push(it)}let G=Tl();return G.position.set(.46,1.2,0),C[M>0?d-1:0].add(G),{s:o,n:d,v,ph:x,dir:M,L:S,ms:C,md:G}}),Ao=o=>{let d=2*(tt+1.6)+o.L,v=((Xt*o.v+o.ph*d)%d+d)%d;return o.dir>0?-(tt+1.6)-o.L+v:tt+1.6-v},dr=[];if(i===5)for(let o=0;o<6;o++){let d=wl[(o+1)%4].clone();d.visible=!1,w.add(d),dr.push(d)}let Yr=Tl();i===5&&(dr[5].add(Yr),Yr.position.set(.46,1.2,0));let Yi=new de,Qn=new de;if(i===5){let o=new O(.03);o.add(V,"#fff3df",0,.36,0,[0,0,0],[.75,.72,.75]),o.add(V,"#c4303a",0,.73,0,[0,0,0],[.78,.04,.78]),[[.62,.4,.92],[.47,.36,1.3],[.32,.32,1.64]].forEach(([x,M,b],S)=>{o.add(V,"#ffffff",0,b,0,[0,0,0],[x,M,x]),o.add(V,"#f3c6d3",0,b-M/2+.03,0,[0,0,0],[x+.03,.06,x+.03]);for(let C=0;C<8;C++){let G=C/8*6.283;o.add(Y,S===1?"#d63d3d":"#f3c6d3",Math.cos(G)*x,b+M/2,Math.sin(G)*x,[0,0,0],[.06,.06,.06])}}),o.add(ut,"#ffffff",-.09,1.98,0,[0,0,0],[.09,.22,.09]),o.add(I,"#f6c19b",-.09,2.14,0,[0,0,0],[.05,.05,.05]),o.add(V,"#1d1a17",.09,1.98,0,[0,0,0],[.06,.22,.06]),o.add(I,"#f6c19b",.09,2.14,0,[0,0,0],[.05,.05,.05]),Yi.add(o.mesh(!0,!1)),Bt(Yi,1.2,0,pt+1.85);let v=new O(.02);for(let[x,M,b,S]of[[0,.42,.05,.26],[.15,.38,-.1,.2],[-.16,.36,-.05,.2],[0,.3,.3,.18],[.1,.2,.42,.12],[-.12,.18,.38,.1]])v.add(I,"#ffffff",x,M,b,[0,0,0],[S,S*.7,S]);v.add(Y,"#d63d3d",.05,.62,.02,[0,0,0],[.07,.07,.07]),v.add(ut,"#ffffff",-.07,.66,.05,[0,0,0],[.07,.17,.07]),v.add(I,"#f6c19b",-.07,.79,.05,[0,0,0],[.04,.04,.04]),v.add(V,"#1d1a17",.08,.66,.05,[0,0,0],[.05,.17,.05]),v.add(I,"#f6c19b",.08,.79,.05,[0,0,0],[.04,.04,.04]),Qn.add(v.mesh(!1,!1))}Qn.visible=!1;let pr=160,si=new ir(J,new ds,pr);si.frustumCulled=!1,w.add(si);let Ro=Array.from({length:pr},()=>({t:0,x:0,y:0,s:0,vx:0,vy:0,vs:0,r:0,z:.1})),Si=0;for(let o=0;o<pr;o++)si.setColorAt(o,A.set("#fff"));function re(o,d,v,x,M,b=5,S=.2,C=4){for(let G=0;G<x;G++){let Z=Ro[Si];Z.t=Z.l=.4+Math.random()*.45,Z.x=o,Z.y=d,Z.s=v,Z.vx=(Math.random()-.5)*b*2,Z.vs=(Math.random()-.3)*b*2,Z.vy=Math.random()*C+1,Z.z=S*(.5+Math.random()),Z.r=Math.random()*6,si.setColorAt(Si,A.set(M[G%M.length])),Si=(Si+1)%pr}si.instanceColor.needsUpdate=!0}let _t,je,Ss;function El(){if(_t){_t.resume();return}try{_t=t.AC||(t.AC=new(window.AudioContext||window.webkitAudioContext)),_t.resume(),je=_t.createGain(),je.gain.value=t.sessiz?0:.5,je.connect(_t.destination),Ss=_t.createBuffer(1,_t.sampleRate*.5,_t.sampleRate);let o=Ss.getChannelData(0);for(let d=0;d<o.length;d++)o[d]=Math.random()*2-1;wi=_t.currentTime+.1}catch{}}function Be(o,d,v,x="square",M=.2,b=0){if(!_t)return;let S=b||_t.currentTime,C=_t.createOscillator(),G=_t.createGain();C.type=x,C.frequency.setValueAtTime(o,S),C.frequency.exponentialRampToValueAtTime(d,S+v),G.gain.setValueAtTime(M,S),G.gain.exponentialRampToValueAtTime(.001,S+v),C.connect(G).connect(je),C.start(S),C.stop(S+v)}function Ln(o,d,v=.4,x=0){if(!_t)return;let M=x||_t.currentTime,b=_t.createBufferSource(),S=_t.createBiquadFilter(),C=_t.createGain();b.buffer=Ss,S.type="bandpass",S.frequency.value=d,C.gain.setValueAtTime(v,M),C.gain.exponentialRampToValueAtTime(.001,M+o),b.connect(S).connect(C).connect(je),b.start(M),b.stop(M+o)}function ws(){if(!_t)return;let o=_t.currentTime,d=_t.createOscillator(),v=_t.createOscillator(),x=_t.createGain(),M=_t.createBiquadFilter(),b=_t.createGain();d.type="sawtooth",d.frequency.setValueAtTime(430,o),d.frequency.linearRampToValueAtTime(340,o+.55),v.frequency.value=17,x.gain.value=38,v.connect(x).connect(d.frequency),M.type="bandpass",M.frequency.value=1150,M.Q.value=1.6,b.gain.setValueAtTime(.001,o),b.gain.linearRampToValueAtTime(.4,o+.05),b.gain.exponentialRampToValueAtTime(.001,o+.6),d.connect(M).connect(b).connect(je),d.start(o),v.start(o),d.stop(o+.62),v.stop(o+.62)}function Ts(o=.7){if(!_t)return;let d=_t.currentTime,v=_t.createOscillator(),x=_t.createOscillator(),M=_t.createGain(),b=_t.createBiquadFilter(),S=_t.createGain();v.type="sawtooth",v.frequency.setValueAtTime(165,d),v.frequency.linearRampToValueAtTime(235,d+o*.3),v.frequency.linearRampToValueAtTime(150,d+o),x.frequency.value=7,M.gain.value=12,x.connect(M).connect(v.frequency),b.type="bandpass",b.frequency.setValueAtTime(520,d),b.frequency.linearRampToValueAtTime(760,d+o*.4),b.Q.value=2,S.gain.setValueAtTime(.001,d),S.gain.linearRampToValueAtTime(.5,d+.07),S.gain.exponentialRampToValueAtTime(.001,d+o),v.connect(b).connect(S).connect(je),v.start(d),x.start(d),v.stop(d+o),x.stop(d+o)}let ru=()=>{if(_t)for(let o=0;o<3;o++){let d=_t.currentTime+o*.11;Be(o===2?900:720,o===2?620:560,.09,"square",.12,d)}},au=()=>{if(!_t)return;let o=_t.currentTime,d=_t.createOscillator(),v=_t.createBiquadFilter(),x=_t.createGain();d.type="sawtooth",d.frequency.setValueAtTime(520,o),d.frequency.linearRampToValueAtTime(880,o+.18),d.frequency.linearRampToValueAtTime(560,o+.45),v.type="bandpass",v.frequency.value=1300,v.Q.value=2.5,x.gain.setValueAtTime(.001,o),x.gain.linearRampToValueAtTime(.45,o+.05),x.gain.exponentialRampToValueAtTime(.001,o+.5),d.connect(v).connect(x).connect(je),d.start(o),d.stop(o+.52)},Dn=null;function Al(){if(!_t||Dn)return;if(i===5){let b=_t.createGain();b.gain.value=0,b.gain.setTargetAtTime(.8,_t.currentTime,.1),b.connect(je);let S=[587,622,740,784,880,784,740,622,587,622,740,784,740,622,587,587],C=0,G=_t.currentTime+.05,Z=(z,K)=>{let dt=_t.createOscillator(),At=_t.createGain();dt.type="sine",dt.frequency.setValueAtTime(130,z),dt.frequency.exponentialRampToValueAtTime(55,z+.22),At.gain.setValueAtTime(K,z),At.gain.exponentialRampToValueAtTime(.001,z+.28),dt.connect(At).connect(b),dt.start(z),dt.stop(z+.3)},it=z=>{let K=_t.createBufferSource(),dt=_t.createBiquadFilter(),At=_t.createGain();K.buffer=Ss,dt.type="bandpass",dt.frequency.value=1500,At.gain.setValueAtTime(.12,z),At.gain.exponentialRampToValueAtTime(.001,z+.06),K.connect(dt).connect(At).connect(b),K.start(z),K.stop(z+.08)},ct=(z,K)=>{let dt=_t.createOscillator(),At=_t.createOscillator(),H=_t.createGain(),mt=_t.createBiquadFilter(),Ot=_t.createGain();dt.type="triangle",dt.frequency.value=z,At.frequency.value=5,H.gain.value=z*.008,At.connect(H).connect(dt.frequency),mt.type="lowpass",mt.frequency.value=1100,Ot.gain.setValueAtTime(.001,K),Ot.gain.exponentialRampToValueAtTime(.06,K+.04),Ot.gain.setValueAtTime(.06,K+.2),Ot.gain.exponentialRampToValueAtTime(.001,K+.27),dt.connect(mt).connect(Ot).connect(b),dt.start(K),At.start(K),dt.stop(K+.28),At.stop(K+.28)},ft=setInterval(()=>{for(;G<_t.currentTime+.25;){let z=C%16;z===0||z===6||z===8||z===10?Z(G,z===0?.45:.34):(z%4===2||z===13)&&it(G),z%2===0&&ct(S[(C>>1)%16],G),C++,G+=.135}},50);Dn={n:{stop:()=>clearInterval(ft)},o:{stop(){}},g:b};return}if(i===4){let b=_t.createOscillator(),S=_t.createOscillator(),C=_t.createOscillator(),G=_t.createGain(),Z=_t.createBiquadFilter(),it=_t.createGain();b.type="sawtooth",b.frequency.value=205,S.type="sawtooth",S.frequency.value=232,C.frequency.value=11,G.gain.value=18,C.connect(G),G.connect(b.frequency),G.connect(S.frequency),Z.type="bandpass",Z.frequency.value=1100,Z.Q.value=.8,it.gain.value=0,it.gain.setTargetAtTime(.16,_t.currentTime,.2),b.connect(Z),S.connect(Z),Z.connect(it).connect(je),b.start(),S.start(),C.start(),Dn={n:C,o:{stop:()=>{b.stop(),S.stop()}},g:it};return}let o=_t.createBufferSource(),d=_t.createBiquadFilter(),v=_t.createOscillator(),x=_t.createGain();o.buffer=Ss,o.loop=!0,d.type="bandpass",d.frequency.value=900,d.Q.value=.6,v.type="sawtooth",v.frequency.value=96;let M=_t.createGain();M.gain.value=.05,x.gain.value=0,x.gain.setTargetAtTime(.22,_t.currentTime,.2),o.connect(d).connect(x),v.connect(M).connect(x),x.connect(je),o.start(),v.start(),Dn={n:o,o:v,g:x}}function $r(){if(!Dn)return;let o=Dn;Dn=null;try{o.g.gain.setTargetAtTime(0,_t.currentTime,.08),setTimeout(()=>{try{o.n.stop(),o.o.stop()}catch{}},400)}catch{}}let Ne={pep:()=>{Ln(.5,1500,.35),Be(180,760,.5,"sawtooth",.12),Be(90,380,.5,"triangle",.3)},jump:()=>Be(260,620,.16,"triangle",.3),ram:()=>{Ln(.16,700,.35),Be(190,90,.16,"sawtooth",.12)},crate:()=>{Ln(.2,420,.9),Be(150,60,.14,"square",.2)},simit:()=>{let o=[0,2,4,7,9,12][Po%6];Po++,Io=1,Be(620*2**(o/12),640*2**(o/12),.11,"triangle",.24)},bell:()=>{for(let o of[880,1320,2210])Be(o,o*.99,1.1,"sine",.17)},drum:()=>{Be(190,60,.35,"sine",.9),Ln(.08,1200,.3)},hit:()=>{Be(320,70,.35,"sawtooth",.25)},goose:()=>{Be(520,300,.12,"sawtooth",.2),_t&&Be(480,260,.16,"sawtooth",.2,_t.currentTime+.13)},win:()=>{[0,4,7,12,7,12].forEach((o,d)=>_t&&Be(440*2**(o/12),440*2**(o/12),.28,"triangle",.3,_t.currentTime+d*.13))}},wi=0,Co=0,Po=0,Io=0,ou=[0,-1,1,4,5,4,1,0,-1,5,-1,7,5,4,5,4,1,-1,7,-1,8,7,5,4,5,7,-1,4,5,4,1,0,1,0,-1,-1];function cu(){if(!(!_t||_t.state!=="running"||Tt!=="play"))for(wi<_t.currentTime-.3&&(wi=_t.currentTime+.05);wi<_t.currentTime+.15;){let o=ve?.135:.165,d=Co%9;d===0||d===4?Be(120,50,.2,"sine",.42,wi):(d===2||d===6||d===7)&&Ln(.05,2600,.16,wi);let v=ou[Co%36];v>=0&&Be(293.7*2**((v+(ve?2:0))/12),293.7*2**((v+(ve?2:0))/12)*1.003,o*1.5,"sawtooth",.045,wi),wi+=o,Co++}}let m={x:0,y:0,s:0,vx:0,vy:0,vs:0,gr:!0,coy:0,buf:0,ram:0,rcd:0,airRam:!0,face:0,shield:!1,boost:0,lok:0,kz:!1,dj:!1,fat:0,ball:0,fv:0,roll:0,aim:0,key:!1,inv:0,sq:0,run:0,dx:0,ds:1},Rl=!1,Tt="menu",ve=!1,he=0,ri=0,Es=0,Ti=0,ai=0,$i=0,Un=0,Mn=null,Xe=0,Ei=0,ye=0,Xt=0,Ve=0,z1=0,Yt={x:0,y:0,jump:!1,jumpHeld:!1,ram:!1,tgt:0,brake:!1},hn=!0;try{hn=localStorage.keci_mod!=="klasik"}catch{}let Nn=(o,d)=>{let v=-99;for(let x of Me)d>=x[0]&&d<=x[1]&&Math.abs(o-(x[4]||0))<=x[2]+.2&&(v=Math.max(v,gt(x,d)));return v},Cl=(o,d)=>zt.find(v=>Math.abs(o-v.x)<v.hw+.2&&Math.abs(d-v.s)<v.hl+.15),Lo=(o,d)=>Math.max(Nn(o,d),Nn(o,d-.22),Nn(o,d+.22),Cl(o,d)?0:-99);function Do(){Mn={c:Se.map(o=>o.on),g:Bn.map(o=>o.on),s:U.map(o=>o.on),n:Kn.map(o=>o.on),t:kn.map(o=>o.on),p:Wi.map(o=>o.on),d:Ft.map(o=>o.on),k:Lt.on,tb:lt.map(o=>o.on),lk:Ms.map(o=>o.on),ck:Wr.map(o=>o.on),got:ai,broke:$i}}function Pl(){Se.forEach((o,d)=>{o.on=Mn.c[d],o.y=o.y0,o.vy=0,o.m.visible=o.on}),Bn.forEach((o,d)=>{o.on=Mn.g[d],o.fly=0,o.m.visible=o.on,o.m.rotation.set(0,0,0),o.m.position.set(o.x,o.y,-o.s)}),U.forEach((o,d)=>o.on=Mn.s[d]),Kn.forEach((o,d)=>{o.on=Mn.n[d],o.m.visible=o.on}),kn.forEach((o,d)=>{o.on=Mn.t[d],o.m.visible=o.on}),Wi.forEach((o,d)=>{o.on=Mn.p[d],o.m.visible=o.on}),Ft.forEach((o,d)=>{o.on=Mn.d[d],o.m.visible=o.on}),lt.forEach((o,d)=>{o.on=Mn.tb[d],o.m.visible=o.on}),Ms.forEach((o,d)=>{o.on=Mn.lk[d],o.m.visible=o.on}),Wr.forEach((o,d)=>o.on=Mn.ck[d]),Se.forEach(o=>o.pop=0),Lt.on=Mn.k,Lt.m.visible=Lt.on,m.key=!Lt.on,ai=Mn.got,$i=Mn.broke,Zi()}function Zr(){yt.role="",m.kz=Rl&&Un>wt&&Un<Nt,m.kzB=!1,m.kzX=Un>wt,qr=Un>=St-3,m.boost=m.ball=m.fat=m.aim=m.lok=0,m.dj=!1,$r(),yt.flat=0,Uo=0,wo.length=0,Yt.tgt=0,Yt.brake=!1,Object.assign(m,{x:0,y:Lo(0,Un)+.02,s:Un,vx:0,vy:0,vs:0,ram:0,rcd:0,inv:1.5,gr:!0,sq:0,dx:0,ds:1,face:0,buf:0}),ve=Un>St,he=Un-13,Q.visible=i===1&&ve,ri=ve?1:0,Xe=0,Ae.visible=!0,Qr="",Su()}function lu(){Se.forEach(o=>o.on=!0),Bn.forEach(o=>o.on=!0),U.forEach(o=>o.on=!0),Kn.forEach(o=>o.on=!0),kn.forEach(o=>o.on=!0),Wi.forEach(o=>o.on=!0),Ft.forEach(o=>o.on=!0),Lt.on=!0,lt.forEach(o=>o.on=!0),Ms.forEach(o=>o.on=!0),Wr.forEach(o=>o.on=!1),ys.forEach(o=>o.on=!1),ai=$i=Ti=Es=0,Un=0,m.shield=!1,Do(),Pl(),Zr()}function Jr(o){Xe||Tt!=="play"||($r(),Ti++,Xe=.85,ye=.5,m.shield=!1,Ne.hit(),ws(),o||re(m.x,m.y+.8,m.s,22,["#fffaf0","#f1e6d3","#d63d3d"],5,.22,6),Ae.visible=!1,Zi())}function mr(){m.inv>0||Xe||m.ball>0||(m.shield?(m.shield=!1,m.inv=1.4,ye=.3,Ne.hit(),re(m.x,m.y+1.2,m.s,12,["#1746a8","#fff","#58b8ee"],4,.15),m.vy=6,Zi()):Jr())}function Kr(o){o.on=!1,o.m.visible=!1,$i++,re(o.x,o.y+.5,o.s,11,i===5?["#ffffff","#d63d3d","#ffd84a","#6fb8e8"]:i===4?["#8d5a35","#c9925a","#5c3322"]:i===3?["#ffffff","#3f6fb5","#e9e2d0"]:o.kd?["#d97a45","#b85c2e","#fff3df","#1f8f8a"]:["#c98743","#8a5426","#e0a765"],4.5,.28,6),Ne.crate(),ye=Math.max(ye,.16),Ei=.035,Zi()}function Il(o,d){if(i===4){o.fly=.01,o.on=!1,o.vx=m.x<o.x?4:-4,o.up=d?3:11,re(o.x,o.y+.7,o.s,12,["#ffffff","#fffaf0","#e0302c"],3,.14,4),ru(),ye=Math.max(ye,.15),Ei=.04;return}if(i===3){o.fly=.01,o.on=!1,o.vx=m.x<o.x?4:-4,o.up=d?3:11,re(o.x,o.y+.7,o.s,10,o.cart?["#c9952f","#b8321f","#ffffff"]:["#f0a23a","#fff1dc"],3,.14,4),o.cart?Ne.crate():au(),ye=Math.max(ye,.15),Ei=.04;return}o.fly=.01,o.on=!1,o.vx=m.x<o.x?4:-4,o.up=d?3:11,re(o.x,o.y+.7,o.s,10,["#fff","#f3f3ee"],3,.14,4),Ne.goose(),ye=Math.max(ye,.15),Ei=.04}let hu=()=>ve?"run":i===5?m.s<60?"selam":"b1":i===4?m.s<60?"selam":m.s<170?"yok":"b1":i===3?m.s<60?"selam":"b1":i===1?m.s<20?"selam":m.s<150?"b1":"b2":m.s<60?"selam":"b1",fu=o=>{for(let d=1;d<It.length;d++)if(o>It[d-1][1]-1&&o<It[d][0]+1&&It[d][0]>St)return Math.sin((o-It[d-1][1]+1)/(It[d][0]-It[d-1][1]+2)*Math.PI)*1.7;return 0};function uu(o){let d=hu();if(d!==yt.role){yt.role=d,yt.fly=yt.flat=0,yt.seen=!1;let x=(i===1?{selam:[2.1,5.5],b1:[0,124],b2:[0,245],run:[m.x,he+5]}:i===3?{selam:[2.1,5.5],b1:[0,132],run:[m.x,m.s-4]}:i===4?{selam:[2.1,5.5],yok:[0,-60],b1:[0,214],run:[m.x,m.s-4]}:i===5?{selam:[2.1,5.5],b1:[0,132],run:[m.x,m.s-4]}:{selam:[-2.1,5.5],b1:[0,142],run:[m.x,m.s-4]})[d];yt.x=x[0],yt.s=x[1],yt.y=Math.max(0,Nn(yt.x,yt.s)),yt.rot=d==="run"?0:Math.PI}if(yt.fly>0){yt.fly+=o,yt.x+=yt.vx*o,yt.s+=9*o,yt.vy-=20*o,yt.y+=yt.vy*o;return}if(yt.flat>0){yt.flat-=o;return}if(d==="run"){wo[Math.round(m.s*4)]=[m.x,m.y],yt.s=i===1?l(yt.s+Math.max(5,8.2+(m.s-5-yt.s)*1.4)*o,he+3.5,m.s-2.4):l(yt.s+Math.max(5,8.2+(m.s-2.7-yt.s)*3)*o,he+2.8,m.s-1.9);let x=wo[Math.round(yt.s*4)];yt.x=h(yt.x,x?x[0]:m.x,1-Math.exp(-9*o)),yt.y=h(yt.y,x?x[1]:Math.max(0,Nn(0,yt.s)),1-Math.exp(-18*o)),yt.run+=o*17;return}let v=yt.s-m.s;if(d==="selam"){yt.rot=h(yt.rot,v>0?Math.PI:.15,1-Math.exp(-7*o)),v<0&&!yt.seen&&(yt.seen=!0,Tt==="play"&&Ts(.8));return}if(v>0&&v<13){yt.seen||(yt.seen=!0,Ts(.5));let x=l(m.x*.7-yt.x,-1,1)*1.7*o;yt.x+=x,yt.run+=Math.abs(x)*7}v<-.5&&(yt.rot=h(yt.rot,0,1-Math.exp(-7*o))),!Xe&&Math.abs(v)<(m.ball>0?1.5:.85)&&Math.abs(yt.x-m.x)<(m.ball>0?1.6:.95)&&m.y<yt.y+1.9&&(m.ball>0?(yt.flat=2.6,ye=.4,Ei=.06,Ts(.9),Ne.drum(),re(yt.x,.4,yt.s,12,["#ee3f5c","#fff","#8fc7e8"],4,.16,4),Qe("Amca yufka oldu!")):m.ram>0||m.boost>0?(yt.fly=.01,yt.vy=11,yt.vx=m.x<=yt.x?2.5:-2.5,ye=.35,Ei=.06,Ts(1.1),Ne.crate(),re(yt.x,yt.y+1.3,yt.s,16,["#ee3f5c","#fff","#8fc7e8"],4,.18,6),Qe("Amca uçtu!")):m.inv<=0&&(m.shield||Qe("Amca yakaladı!"),mr()))}function du(){if(!_t)return;let o=_t.currentTime,d=_t.createOscillator(),v=_t.createOscillator(),x=_t.createGain(),M=_t.createBiquadFilter(),b=_t.createGain();d.type="sawtooth",d.frequency.setValueAtTime(95,o),d.frequency.linearRampToValueAtTime(125,o+.2),d.frequency.linearRampToValueAtTime(62,o+.75),v.type="square",v.frequency.value=27,x.gain.value=22,v.connect(x).connect(d.frequency),M.type="bandpass",M.frequency.setValueAtTime(620,o),M.frequency.linearRampToValueAtTime(880,o+.25),M.frequency.linearRampToValueAtTime(480,o+.75),M.Q.value=1.3,b.gain.setValueAtTime(.001,o),b.gain.linearRampToValueAtTime(.8,o+.05),b.gain.setValueAtTime(.8,o+.5),b.gain.exponentialRampToValueAtTime(.001,o+.8),d.connect(M).connect(b).connect(je),d.start(o),v.start(o),d.stop(o+.82),v.stop(o+.82)}let Uo=0;function pu(){for(let o of lt)if(o.on){if(ve&&o.s<he+1.6){o.on=!1,o.m.visible=!1,re(o.x,.8,o.s,16,["#fffaf0","#ee3f5c","#5f8f35","#d99a3c"],5,.24,7),Ne.crate();continue}Math.abs(o.s-m.s)<o.hd+.35&&Math.abs(o.x-m.x)<o.hw+.32&&m.y<o.h&&(m.ball>0||m.boost>0?(o.on=!1,o.m.visible=!1,re(o.x,.8,o.s,20,["#fffaf0","#ee3f5c","#5f8f35","#d99a3c"],5,.26,7),Ne.crate(),ye=.25):mr())}}function Ll(o){Xt+=o;for(let H of zt){let mt=H.x;H.x=Math.sin(Xt*1.15+H.ph)*1.5,H.d=H.x-mt}for(let H of Se)if(H.on&&H.y0>0&&Math.abs(H.s-m.s)<30){let mt=H.y0>0?-99:0;mt=Nn(H.x,H.s);for(let Ot of Se)Ot!==H&&Ot.on&&Ot.s===H.s&&Ot.x===H.x&&Ot.y<H.y&&(mt=Math.max(mt,Ot.y+1.1));H.y>mt+.001?(H.vy-=28*o,H.y=Math.max(mt,H.y+H.vy*o)):H.vy=0}for(let H of Bn)if(H.on){let mt=H.x;H.x=H.x0+Math.sin(Xt*1.3+H.ph)*H.a,H.dir=H.x-mt}else H.fly>0&&H.fly<1.4&&(H.fly+=o,H.m.position.x+=H.vx*o,H.m.position.z-=12*o,H.m.position.y+=H.up*o,H.up-=20*o,H.m.rotation.x-=14*o,H.fly>=1.4&&(H.m.visible=!1));if(Tt==="menu"&&(yt.x=-1.5,yt.s=-.9,yt.y=0,yt.rot=Math.PI*0),Tt!=="play")return;if(Xe){Xe-=o,Xe<=0&&(Pl(),Zr());return}if(Es+=o,uu(o),Xe)return;m.boost=Math.max(0,m.boost-o),m.lok=Math.max(0,m.lok-o);let d=m.boost>0,v=m.ball>0;m.ball=Math.max(0,m.ball-o),v&&!m.ball&&(m.fat=0,m.inv=Math.max(m.inv,.5),du(),ye=.3,re(m.x,m.y+1.3,m.s+1.2,14,["#b8e06a","#e6f5b8","#8fbf4d"],2.4,.3,2),Qe("Geeeğk!"));let x=m.ball>0,M=d||x;if(pu(),Xe)return;m.inv-=o,m.rcd-=o,m.buf-=o,m.coy-=o,Yt.jump&&(m.buf=.15,Yt.jump=!1);let b=Yt.x,S=Yt.y;ve&&(b=-b,S=1);let C=hn?0:Math.min(1,Math.hypot(b,S)),G=d?12.4:x?9:ve?8.2:m.fat?7:7.6,Z=b*G,it=S*G;if(ve&&(Z=b*7,it=G),m.kz&&(Z=b*8,it=12),hn){Yt.tgt=l(Yt.tgt+b*7*o,-2.9,2.9);let H=Yt.tgt-m.x;Z=l(H*11,d?-12:-8.5,d?12:8.5);let mt=i===3&&m.gr&&ce(m.s);if(m.kz&&(Yt.brake=!1),it=m.kz?12:Yt.brake&&!ve&&!M?0:ve||M?G:m.fat?6.9:mt?7.8:7.3,S=it?1:0,m.dx=0,m.ds=1,Math.abs(H)>.25){let Ot=Math.hypot(Z,7.3);m.dx=Z/Ot*.8,m.ds=Math.sqrt(1-m.dx*m.dx)}it&&!M&&!m.kz&&m.rcd<=0&&m.ram<=0&&(Se.some(Ot=>Ot.on&&Ot.s>m.s&&Ot.s-m.s<2.1&&Math.abs(Ot.x-m.x)<1&&m.y<Ot.y+1&&m.y+1.3>Ot.y)||Bn.some(Ot=>Ot.on&&!Ot.cart&&Ot.s>m.s&&Ot.s-m.s<2.3&&Math.abs(Ot.x-m.x)<1.5&&Math.abs(Ot.y-m.y)<1))&&(Yt.ram=!0)}if(!hn&&(C>.12||ve)){let H=Math.hypot(Z,it)||1;m.dx=Z/H,m.ds=it/H}if(m.aim&&(m.gr?m.aim=0:it=m.aim),Yt.ram&&(Yt.ram=!1,!x&&!m.aim&&!m.kz&&m.rcd<=0&&(m.gr||m.airRam)&&(m.ram=.3,m.rcd=hn?.36:.5,m.gr||(m.airRam=!1,m.vy=Math.max(m.vy,1.5)),Ne.ram(),re(m.x,m.y+.2,m.s,6,["#f3e2c0","#fff"],2,.16,2))),m.ram>0)m.ram-=o,m.vx=m.dx*(ve?11.5:13.5),m.vs=m.ds*(ve?11.5:13.5);else{let H=1-Math.exp(-(m.gr?i===3&&ce(m.s)?3:16:9)*o);m.vx=h(m.vx,Z,H),m.vs=h(m.vs,it,H)}if(m.buf>0&&m.coy>0){let H=m.lok>0;m.vy=H?14.6:10.6,m.gr=!1,m.coy=0,m.buf=0,m.sq=H?.4:.22,m.cut=!H,H?(Be(420,1260,.3,"triangle",.3),re(m.x,m.y+.2,m.s,10,["#ff8fb6","#ffffff"],2.4,.15,1.5)):Ne.jump(),re(m.x,m.y+.1,m.s,5,["#f3e2c0"],2,.13,1.5)}m.cut&&!hn&&!Yt.jumpHeld&&m.vy>5&&(m.vy=5,m.cut=!1),m.vy-=(m.vy<0?34:27)*o,m.vy=Math.max(m.vy,-24);let ct=m.gr&&Cl(m.x,m.s);ct&&(m.x+=ct.d,Yt.tgt+=ct.d);let ft=l(m.x+m.vx*o,-2.9,2.9);Nn(ft,m.s)<=m.y+.3&&(m.x=ft);let z=Math.max(-6,m.s+m.vs*o);Nn(m.x,z+.2*Math.sign(m.vs))<=m.y+.3?m.s=z:!m.gr&&m.vy<0&&Nn(m.x,z+.2)<=m.y+.85&&m.vs>0&&(m.s=z+.1,m.y=Nn(m.x,z+.2)+.01,m.vy=0);let K=m.y;m.y+=m.vy*o;for(let H of Se){if(!H.on||Math.abs(H.s-m.s)>2.2)continue;let mt=.95-Math.abs(H.x-m.x),Ot=.95-Math.abs(H.s-m.s),pn=H.y+1.08;if((m.ram>0||M||m.kz)&&m.y<pn&&m.y+1.3>H.y){let Rs=H.x-m.x,pa=H.s-m.s;if(Math.abs(Rs)<(x?1.5:1.05)&&Math.abs(pa)<(x?1.8:1.35)&&Rs*m.dx+pa*m.ds>-.5){Kr(H);continue}}mt>0&&Ot>0&&m.y<pn&&m.y+1.3>H.y&&(m.vy<=0&&K>=pn-.4?(Kr(H),m.y=pn,m.vy=Yt.jumpHeld?11:7.5,m.cut=!1,m.sq=.2,m.airRam=!0,m.gr=!1):m.vy>0&&m.y+1.3-H.y<.35?(m.vy=-1,Kr(H)):mt<Ot?m.x+=H.x>m.x?-mt:mt:m.s+=H.s>m.s?-Ot:Ot)}let dt=Lo(m.x,m.s),At=m.gr;if(m.gr=!1,(m.vy<=0&&m.y<=dt+.02&&K>=dt-.45||i===4&&At&&m.vy<=0&&m.y>dt&&m.y-dt<.7)&&(m.y=dt,!At&&m.vy<-6&&(m.sq=-.22,re(m.x,m.y+.1,m.s,5,["#f3e2c0"],2,.12,1.5)),m.vy=0,m.gr=!0,m.coy=.12,m.airRam=!0,m.dj=!1),m.y<-4.2){mu(),Jr(!0);return}if(i===5&&!Xe){for(let H of Eo)if(Math.abs(m.s-H.s)<.36&&m.y<1.2){let mt=Ao(H);if(m.x>mt-.45&&m.x<mt+H.L+.45&&(mr(),Xe))return}}if(i===4){!m.kz&&!m.kzB&&!m.kzX&&m.s>=wt&&(Math.abs(m.x)>1.1||!m.gr)&&(m.kzX=!0),!m.kz&&!m.kzB&&!m.kzX&&m.s>=wt&&m.s<wt+1.5&&Math.abs(m.x)<=1.1&&m.gr&&(m.kz=!0,Qe("Kızağa bin!"),Be(300,600,.2,"triangle",.3),m.sq=.3),m.kz&&m.s>=Nt&&(m.kz=!1,ye=.4,Ne.crate(),re(m.x,m.y+.4,m.s+1,22,["#7a4a25","#c9925a","#e8c25a"],5,.25,7),Qe("Kızak bitti!"));for(let H of qt)m.kz&&m.gr&&m.s>H-1.4&&m.s<H+.1&&!Xe&&(m.vy=12.5,m.gr=!1,m.coy=0,m.sq=.4,m.cut=!1,Be(200,700,.3,"triangle",.3),re(m.x,m.y+.2,m.s,10,["#86c24f","#e9f3dc"],3,.15,2));!qr&&m.s>St-3&&(qr=!0,ur.visible=!1,re(0,.6,St-3,26,["#f0a820","#b5683a","#ffc531"],5,.25,7),Ln(.3,500,.6))}for(let H of _s)H.t=Math.max(0,H.t-o*3),Math.hypot(H.x-m.x,H.s-m.s)<1.2&&m.y<H.y+.95&&m.y>H.y-.2&&m.vy<=0&&(m.y=H.y+.9,m.vy=16.2,m.cut=!1,m.gr=!1,m.coy=0,m.airRam=!0,m.sq=.35,H.t=1,Ne.drum());for(let H of Bn){let mt=(H.cart?1.2:.95)+(x?.5:0),Ot=(H.cart,1.45);H.on&&Math.abs(H.s-m.s)<1.2&&Math.abs(H.x-m.x)<mt&&m.y<H.y+Ot&&m.y>H.y-1&&(M||(m.ram>0||m.kz)&&!H.cart?(Il(H),H.cart&&(re(H.x,1.2,H.s,18,["#f08a24","#f59a30","#2f7fb5"],5,.26,7),Ne.crate())):m.vy<-1&&m.y>H.y+(H.cart?.9:.45)?(H.cart||Il(H,!0),m.vy=Yt.jumpHeld?11:8,m.cut=!1,m.airRam=!0,m.sq=.2):Math.abs(H.s-m.s)<.85&&mr())}for(let H of rt)if(H.t=Math.max(0,H.t-o*3),m.vy<=0&&m.y<=F+.05&&K>=F-.55&&Math.abs(m.x-H.x)<1.85&&Math.abs(m.s-H.s)<H.hl+.25){let mt=rt.indexOf(H),Ot=rt[mt+1],pn=Ot?Ot.s:122.6,Rs=Ot?F:0,pa=R/27+Math.sqrt(2*(R*R/54+F-Rs)/34);m.y=F+.02,m.vy=R,m.gr=!1,m.coy=0,m.cut=!1,m.airRam=!0,m.sq=.32,H.t=1,m.aim=(pn-m.s)/pa,m.vs=m.aim,Ne.drum()}for(let H of Ms)if(H.on&&Math.hypot(H.x-m.x,H.s-m.s)<1.35&&m.y<2.2){H.on=!1,H.m.visible=!1,m.lok=3.4;for(let mt of[880,1175,1568])Be(mt,mt,.25,"triangle",.18);re(H.x,1.2,H.s,12,["#ff8fb6","#ffffff"],3,.14,3),Qe("Lokum! Süper zıplama")}for(let H of Wr)if(!H.on&&m.s>H.s&&m.s<H.s+3){H.on=!0,ye=.35,Ln(.5,500,.6),Qe("Örtü çekildi!");for(let mt of Se)mt.on&&mt.s>H.s&&mt.s<H.s+24&&(mt.pop=.12+(mt.s-H.s)/26)}for(let H of Se)H.on&&H.pop>0&&(H.pop-=o,H.pop<=0&&(H.pop=0,Kr(H),re(H.x,H.y+1,H.s,8,["#ffffff","#3f6fb5"],2,.2,10)));for(let H of Ft)H.on&&m.ball<=0&&Math.hypot(H.x-m.x,H.s-m.s)<1.35&&m.y<2&&(H.on=!1,H.m.visible=!1,m.fat++,m.sq=.3,Be(240+m.fat*90,160+m.fat*90,.16,"sine",.5),Ln(.08,900,.3),re(H.x,1,H.s,6,["#5f8f35","#f4ead0"],2,.14,3),m.fat>=3?(m.ball=4.2,m.ram=0,ye=.35,Ne.drum(),ws(),Qe("Top gibi oldu!")):Qe(m.fat===1?"Ye yavrum, ye!":"Bir tane daha!"));Lt.on&&Math.hypot(Lt.x-m.x,Lt.s-m.s)<1.6&&Math.abs(Lt.y-m.y-.7)<1.8&&(Lt.on=!1,Lt.m.visible=!1,m.key=!0,Ne.bell(),re(Lt.x,Lt.y,Lt.s,14,["#ffc531","#fff3b8"],3,.15,4),Qe(i===1?"Amcanın pantolonunu yuttu!":i===5?"Amcanın kravatını yuttu!":i===4?"Amcanın kasketini yuttu!":i===3?"Amcanın gözlüğünü yuttu!":"Amcanın anahtarını yuttu!"));for(let H of kn)H.on&&Math.abs(H.s-m.s)<.75&&Math.abs(H.x-m.x)<1.05&&m.y<H.y+.6&&m.y>H.y-1&&(M?(H.on=!1,H.m.visible=!1,re(H.x,H.y+.4,H.s,14,["#4c7a3a","#e06a8f","#f3e6c2"],5,.24,6),Ne.crate(),ye=.2):m.kz?(m.kz=!1,m.kzB=!0,H.on=!1,H.m.visible=!1,m.inv=1,m.vs=4,m.vy=5,m.gr=!1,ye=.45,Ne.crate(),re(m.x,m.y+.4,m.s,22,["#7a4a25","#c9925a","#8f8a86"],5,.25,7),Qe("Kızak kırıldı!")):mr());if(!Xe){for(let H of U)H.p!=null&&(H.x=zt[H.p].x),H.on&&(!H.kz||m.kz)&&Math.abs(H.s-m.s)<1.25&&Math.abs(H.x-m.x)<1.35&&Math.abs(H.y-m.y-.7)<1.6&&(H.on=!1,H.f=.16,ai++,Ne.simit(),re(H.x,H.y,H.s,3,["#ffd36b"],1.5,.09,2),Zi());Io-=o,Io<0&&(Po=0);for(let H of Wi)H.on&&Math.hypot(H.x-m.x,H.s-m.s)<1.25&&Math.abs(m.y-H.y)<2&&(H.on=!1,H.m.visible=!1,m.boost=1.9,Ne.pep(),ws(),ye=.3,re(H.x,1.2+H.y,H.s,16,["#ff5a1f","#ffc531","#e8271c"],4,.2,5),Qe("Acı biber!"));for(let H of Kn)H.on&&Math.hypot(H.x-m.x,H.s-m.s)<1.1&&Math.abs(m.y-H.y)<2&&(H.on=!1,H.m.visible=!1,m.shield=!0,Ne.bell(),Qe("Nazar boncuğu bir kez korur"),Zi());for(let H of ys)H.t=Math.max(0,H.t-o),!H.on&&m.s>H.s&&(H.on=!0,H.t=2.2,Un=H.s,Rl=m.kz,Do(),Ne.bell(),re(H.x,H.y+2.4,H.s,12,["#f0b429","#fff3d6"],3,.13,3),Qe("Çan çaldı!"));if(!ve&&m.s>St&&(ve=!0,he=m.s-n.ara,Q.visible=i===1,ye=.6,ws(),Qe(i===5?"Halay geliyor!":i===4?"Arılar!":"Kaç!",1),Ts(.8),yt.role="",i>=3&&Al()),ve){let H=m.s-he;if(he+=l(7.5+(H-n.hedef)*.4,6.6,n.hiz)*o,i===2){let mt=Math.floor(he/2.3);mt!==Uo&&(Uo=mt,ye=Math.max(ye,.13),Be(85,42,.16,"sine",.55),re(0,.15,he,4,["#e9cf9f","#fff3df"],2.5,.22,2.5))}if(ye=Math.max(ye,.05),i===1&&(ye=Math.max(ye,.05)),m.s-he<st+n.pay&&(Qe(i===1?"Peynir ezdi!":i===5?"Halaya katıldın!":i===4?"Arılar yakaladı!":i===3?"Süpürge çekti!":"Teyze yakaladı!"),Jr()),i===3&&!Xe){let mt=m.s-he;mt<7.5&&(m.s-=(7.5-mt)*.3*o)}for(let mt of Se)mt.on&&mt.s<he+st*.6&&mt.s>St&&(mt.on=!1,mt.m.visible=!1,re(mt.x,mt.y+.5,mt.s,5,["#c98743","#8a5426"],4,.25,5));for(let mt of kn)mt.on&&mt.s<he+1.6&&mt.s>St&&(mt.on=!1,mt.m.visible=!1,re(mt.x,.5,mt.s,8,["#4c7a3a","#e06a8f"],4,.2,5));m.s>pt+1.5&&!Xe&&xu()}}}function mu(){re(m.x,-4,m.s,20,["#bff0ff","#fff","#58b8ee"],3,.2,9),Ln(.4,900,.5)}let No=!1,Oo=!1;function gu(){if(!_t)return;let o=_t.currentTime;for(let[d,v,x]of[[700,.9,0],[480,1.1,.12]]){let M=_t.createBufferSource(),b=_t.createBiquadFilter(),S=_t.createGain();M.buffer=Ss,M.loop=!0,b.type="bandpass",b.Q.value=1.4,b.frequency.setValueAtTime(d*1.5,o+x),b.frequency.exponentialRampToValueAtTime(d*.6,o+x+v),S.gain.setValueAtTime(.001,o+x),S.gain.linearRampToValueAtTime(.3,o+x+.15),S.gain.exponentialRampToValueAtTime(.001,o+x+v),M.connect(b).connect(S).connect(je),M.start(o+x),M.stop(o+x+v)}}function xu(){$r(),i===5&&re(1.2,1.4,pt+1.85,10,["#ffffff","#f3c6d3"],3,.2,3),m.kz=!1,No=Oo=!1,m.ball=m.fat=m.aim=m.lok=0,m.boost=0,Tt="win",kl(),a("br").hidden=a("bj").hidden=!0,a("toast").className="",Ve=0,ye=i===1?.9:.3,Q.visible=!1,i===3?re(0,1,pt+1,18,["#fff3df","#ffffff"],5,.3,4):i===1?re(0,2.5,pt-2,60,["#f6c431","#ffdf72","#d99a17"],7,.6,9):i===2&&re(0,1,pt+1,24,["#fff3df","#e9cf9f"],5,.3,4),Ne.crate(),setTimeout(()=>Tt==="win"&&Ne.win(),n.muzik);let o=[1,ai===U.length,Ti===0];document.querySelectorAll("#st svg").forEach((v,x)=>v.classList.toggle("on",!!o[x])),a("rA").textContent=m.key?"Bulundu":"Saklı kaldı",a("next").hidden=!(e.acik&&e.acik(i+1));let d=e.kaydet(i,{yildiz:o,esya:m.key,sure:Es});a("rT").textContent=Dl(Es),a("rS").textContent=ai+"/"+U.length,a("rK").textContent=$i,a("rH").textContent=ai===U.length?"Bütün simitler senin!":n.bitis,a("rD").textContent=Ti,a("rB").textContent=!d||Es<d?"Yeni en iyi süren":"En iyi süren "+Dl(d),setTimeout(()=>{Tt==="win"&&(a("end").hidden=!1)},n.kart)}let Dl=o=>Math.floor(o/60)+":"+String(Math.floor(o%60)).padStart(2,"0");function Zi(){a("nS").textContent=ai+"/"+U.length,a("nK").textContent=$i,a("nD").textContent=Ti,a("naz").hidden=!m.shield}let jr;function Qe(o,d){let v=a("toast");v.textContent=o,v.className=d?"big on":"on",clearTimeout(jr),jr=setTimeout(()=>v.className=d?"big":"",d?1100:1900)}let Ai=matchMedia("(pointer:coarse)").matches,Qr="",_u=[[-5,6,Ai?"Keçi kendi koşar, parmağını kaydırıp yönlendir":"Keçi kendi koşar, sol ve sağ okla yönlendir"],[9,16,"Kasalara ve kazlara kendisi toslar"],[20,30,Ai?"Zıplamak için ekrana dokun":"Boşluk tuşuyla zıpla"],[33,36,"Acı biberi ye, her şeyi ez geç"],[92,97,"Dikenlere toslanmaz, yanından geç"],[103,108,"Davula bas, yükseğe fırla"],[152,164,Ai?"Durmak için parmağını aşağı çekip tut":"Durmak için aşağı oku basılı tut"],[235,245,"Amcaya yakalanma, yanından geç"],[254,262,"Dikenlerden kaç, boşluklarda zıpla"]],yu=Ai?[[-5,8,"Sol tarafta parmağını sürükleyip koş"],[10,16,"Tosla düğmesiyle kasaları kır"],[22,30,"Zıpla düğmesiyle boşluğu aş"],[36,42,"Kazlara tosla ya da üstlerine zıpla"],[33,36,"Acı biberi ye, her şeyi ez geç"],[92,97,"Dikenlere toslanmaz, yanından geç"],[103,108,"Davula bas, yükseğe fırla"],[254,262,"Keçi kendi koşar, sen sağa sola kaçır"]]:[[-5,8,"Ok tuşlarıyla ya da WASD ile koş"],[10,16,"X ya da Shift ile kasalara tosla"],[22,30,"Boşluk tuşuyla zıpla"],[36,42,"Kazlara tosla ya da üstlerine zıpla"],[33,36,"Acı biberi ye, her şeyi ez geç"],[92,97,"Dikenlere toslanmaz, yanından geç"],[103,108,"Davula bas, yükseğe fırla"],[254,262,"Keçi kendi koşar, sen sağa sola kaçır"]],Ul=[[-5,5,Ai?"Kaydırıp yönlendir, dokunup zıpla":"Oklarla yönlendir, boşlukla zıpla"],[9,21,"Teyzenin dolmalarından üç tane ye"],[54,60,"Zıpla!"],[65,73,"El arabasına toslanmaz, boş taraftan geç"],[88,97,"Tenteler zıplatır, sen sağa sola ayarla"],[124,133,"Üç dolma daha, amcaya sürpriz var"],[263,274,"Yüksek masanın yanından geç"],[281,288,"Alçak sofranın üstünden zıpla"]],Nl=[[-5,5,Ai?"Kaydırıp yönlendir, dokunup zıpla":"Oklarla yönlendir, boşlukla zıpla"],[28,32,"Lokum ye, süper zıpla"],[33,38,"Baklava kulesine zıpla"],[63,70,"Muşamba kaygan, erken dön"],[112,114,"Mindere bas, zıpla"],[150,153,"Bakır tepsilere zıpla"],[228,231,"Çay arabasına toslanmaz, üstünden atla"],[268,274,"Süpürgeden kaç, tencerelerin yanından geç"],[278.5,284.3,"Tabak sırasının üstünden zıpla"],[304.5,310.5,hn?"Tabak yığınlarına kendisi toslar":"Tabak yığınlarına tosla"]],Ol=[[-5,5,Ai?"Kaydırıp yönlendir, dokunup zıpla":"Oklarla yönlendir, boşlukla zıpla"],[61,66,"Kızağın üstünden geç, bin!"],[67,73,"Kızakla hızlı, yürüyerek güvenli"],[86,90,"Kızakla rampadan uç, yürürken kütüğe zıpla"],[155,159,"Saman yığınına bas, zıpla"],[176,179,"Kütük sallara zıpla"],[218,223,"İneğe toslanmaz, üstünden zıpla"],[264,270,"Bal küpüne dokunma... çok geç!"],[277,283,"Arılardan kaç, saman rulolarının yanından geç"],[287,292.3,"Kütüğün üstünden zıpla"]],Fl=[[-5,5,Ai?"Kaydırıp yönlendir, dokunup zıpla":"Oklarla yönlendir, boşlukla zıpla"],[27,33,"Halay geçiyor! Boşluktan geç ya da üstünden zıpla"],[108,112,"Davula bas, zıpla"],[151,154,"Sallara zıpla"],[176,180,"Halaylar sıklaşıyor"],[229,233,"El arabasına toslanmaz, üstünden zıpla"],[268,274,"Halaydan kaç, hoparlörlerin yanından geç"],[279,284.3,"Bankın üstünden zıpla"]],vu=i===1?_u:i===3?Nl:i===4?Ol:i===5?Fl:Ul,Mu=i===1?yu:i===3?Nl:i===4?Ol:i===5?Fl:Ul;function bu(){let o=Tt==="play"&&!Xe&&(hn?vu:Mu).find(v=>m.s>=v[0]&&m.s<=v[1]),d=o?o[2]:"";d!==Qr&&(Qr=d,d&&(a("hint").textContent=d),a("hint").className=d?"on":"")}function ta(){El(),a("br").hidden=a("bj").hidden=hn,a("end").hidden=a("pause").hidden=!0,a("ui").hidden=!1,lu(),Tt="play",ws()}a("again").onclick=ta,a("next").hidden=!0,a("next").onclick=()=>e.gec(i+1),a("evh").onclick=a("pzh").onclick=()=>e.harita(),a("rE").textContent=n.esya,a("mu").classList.toggle("off",!!t.sessiz),a("pz").onclick=()=>ea(),a("res").onclick=()=>{El(),a("pause").hidden=!0,Tt="play"},a("rst").onclick=ta;function ea(){Tt==="play"&&(Tt="pause",a("pause").hidden=!1,kl())}document.addEventListener("visibilitychange",()=>{document.hidden&&ea()},r),a("mu").onclick=()=>{t.sessiz=!t.sessiz,je&&(je.gain.value=t.sessiz?0:.5),a("mu").classList.toggle("off",t.sessiz),a("mu").setAttribute("aria-label",t.sessiz?"Sesi aç":"Sesi kapat")};let Ji=null,gr=0,xr=0,na=a("pad"),Ki=a("ring"),Fo=a("nub");function zo(o){hn=o;try{localStorage.keci_mod=o?"rahat":"klasik"}catch{}for(let d of document.querySelectorAll("[data-m]"))d.setAttribute("aria-pressed",String(d.dataset.m==="r"===o));Yt.tgt=m.x,Yt.brake=!1,a("br").hidden=a("bj").hidden=o,Qr=""}for(let o of document.querySelectorAll("#oyun [data-m]"))o.onclick=()=>zo(o.dataset.m==="r");let zl=0,Bo=0,B1=0,Bl=0,ia=0,sa=0,ra=0,aa=!1;function kl(){Yt.brake=!1,Yt.x=Yt.y=0,Yt.jumpHeld=!1,Ji=null,Ki.className="",Fo.style.transform="";for(let o in _r)_r[o]=0}na.addEventListener("pointerdown",o=>{if(o.preventDefault(),Ji!==null){hn&&(Yt.jump=!0);return}Ji=o.pointerId;try{na.setPointerCapture(Ji)}catch{}if(hn){zl=ra=o.timeStamp,Bo=Bl=o.clientX,ia=sa=o.clientY,aa=!1;return}gr=o.clientX,xr=o.clientY,Ki.style.left=gr+"px",Ki.style.top=xr+"px",Ki.className="on"}),na.addEventListener("pointermove",o=>{if(o.pointerId!==Ji)return;if(hn){let C=o.timeStamp;Yt.tgt=l(Yt.tgt+(ve?-1:1)*(o.clientX-Bo)*5.8/Math.min(innerWidth*.48,230),-2.9,2.9),Bo=o.clientX,!aa&&sa-o.clientY>30&&(Yt.jump=!0,aa=!0,ia=sa=o.clientY,ra=C),C-ra>170&&(ra=C,sa=o.clientY,aa=!1),Yt.brake=o.clientY-ia>42;return}let d=o.clientX-gr,v=o.clientY-xr,x=Math.hypot(d,v),M=46;x>M&&(x>M*1.5&&(gr+=d*(1-M*1.5/x),xr+=v*(1-M*1.5/x),Ki.style.left=gr+"px",Ki.style.top=xr+"px"),d*=M/x,v*=M/x),Fo.style.transform=`translate(${d}px,${v}px)`;let b=x<7?0:1;Yt.x=b*d/M,Yt.y=-b*v/M;let S=Math.hypot(Yt.x,Yt.y);S>.45&&(Yt.x/=S,Yt.y/=S)});for(let o of["pointerup","pointercancel"])na.addEventListener(o,d=>{d.pointerId===Ji&&(Ji=null,hn&&o==="pointerup"&&d.timeStamp-zl<350&&Math.hypot(d.clientX-Bl,d.clientY-ia)<14&&(Yt.jump=!0),Yt.brake=!1,Yt.x=Yt.y=0,Ki.className="",Fo.style.transform="")});let Gl=(o,d,v)=>{let x=a(o);x.addEventListener("pointerdown",M=>{M.preventDefault(),x.classList.add("dn"),d()});for(let M of["pointerup","pointercancel","pointerleave"])x.addEventListener(M,()=>{x.classList.remove("dn"),v&&v()})};Gl("bj",()=>{Yt.jump=Yt.jumpHeld=!0},()=>Yt.jumpHeld=!1),Gl("br",()=>Yt.ram=!0);for(let o of["touchstart","touchmove","touchend"])a("ui").addEventListener(o,d=>{d.target.closest(".top")||d.preventDefault()},{passive:!1});let _r={},Hl=()=>{let o=(...M)=>M.some(b=>_r[b])?1:0,d=o("ArrowRight","KeyD")-o("ArrowLeft","KeyA"),v=o("ArrowUp","KeyW")-o("ArrowDown","KeyS"),x=Math.hypot(d,v)||1;Yt.x=d/x,Yt.y=v/x,hn&&(Yt.x=d,Yt.brake=v<0)};addEventListener("keydown",o=>{Tt==="play"&&(/^(Arrow|Space)/.test(o.code)&&o.preventDefault(),!o.repeat&&(_r[o.code]=1,o.code==="Space"?Yt.jump=Yt.jumpHeld=!0:o.code==="KeyX"||o.code.startsWith("Shift")?Yt.ram=!0:o.code==="Escape"?ea():Hl()))},r),addEventListener("keyup",o=>{_r[o.code]=0,o.code==="Space"?Yt.jumpHeld=!1:Tt==="play"&&!o.code.startsWith("Shift")&&o.code!=="KeyX"&&Hl()},r),addEventListener("blur",()=>ea(),r);let Gn=new j,As=new j,ji=new j,yr=new j,ti=0;function Vl(){let o=y.aspect<1,d=ri*ri*(3-2*ri),v=[m.x*.75,ti+(o?5.4:4.5),-m.s+(o?7.6:7.4)],x=[m.x*.75,ti+.6,-m.s-4.5],M=[m.x*.6,ti+(o?6.8:5.2),-m.s-(o?11.5:10.5)],b=[m.x*.6,ti+.3,-m.s-(o?.6:-.2)];ji.set(h(v[0],M[0],d)+Math.sin(d*Math.PI)*3,h(v[1],M[1],d)+Math.sin(d*Math.PI)*3,h(v[2],M[2],d)),yr.set(h(x[0],b[0],d),h(x[1],b[1],d),h(x[2],b[2],d))}function Su(){ti=m.y,Vl(),Gn.copy(ji),As.copy(yr)}let $e=new cn,ko=0;function wu(o){if(ko-=o,ko>0)return;ko=.12;let d=v=>v>m.s-26&&v<m.s+64;for(let v of[Se,kn,Wi,Kn,Ft,lt])for(let x of v)x.m.visible=x.on&&d(x.s);for(let v of Bn)v.m.visible=(v.on||v.fly>0&&v.fly<1.4)&&d(v.s);for(let v of[_s,zt,rt])for(let x of v)x.m.visible=d(x.s);Lt.m.visible=Lt.on&&d(Lt.s)}let k1=new Zn,Tu=new j(0,1,0),oa=new j,ca=new j,la=new j,Go=new j,vr=new j;function Eu(o){if(i!==3)return;for(let v of Ms)v.on&&(v.m.rotation.y=Xt*2,v.m.position.y=1+Math.sin(Xt*3+v.s)*.14);if(Tt==="play"&&o)for(let v of kn)v.on&&v.m.visible&&Math.abs(v.s-m.s)<30&&Math.random()<.06&&re(v.x+.1,v.y+1.25,v.s,1,["#ffffff"],.3,.22,1.4);let d=ve&&(Tt==="play"||Tt==="pause");hr.visible=qi.visible=d;for(let v of bs)v.visible=d;if(Tt==="play"||Tt==="pause")if(!ve&&m.s<75)_e.visible=!0,yn.visible=!0,Ce.visible=!1,_e.scale.setScalar(3.2),_e.position.set(6.3,-4.6+Math.abs(Math.sin(Xt*2))*.06,-16),_e.rotation.set(0,-Math.atan2(m.x-6.3,m.s-16)*.5-.6,0);else if(d){_e.visible=!0,yn.visible=Ce.visible=!1,_e.scale.setScalar(3.2),_e.position.set(-6.4,-4.6+Math.abs(Math.sin(he*.9))*.15,-(he-2.6)),_e.rotation.set(0,-.55,Math.sin(he*.9)*.04);let v=h(qi.position.x,m.x*.35,1-Math.exp(-3*o));qi.position.set(v,0,-he),qi.rotation.z=Math.sin(Xt*30)*.015,hr.position.set(-8.2,-3.6,-(he-7.5)),oa.set(-8.2,-3.2,-(he-8.9)),ca.set(-4.3,2.4,-(he-1.4)),la.set(v,.95,-(he-.35));for(let x=0;x<bs.length;x++){let M=(S,C)=>{let G=1-S;return C.set(G*G*oa.x+2*G*S*ca.x+S*S*la.x,G*G*oa.y+2*G*S*ca.y+S*S*la.y,G*G*oa.z+2*G*S*ca.z+S*S*la.z)};M(x/bs.length,Go),M((x+1)/bs.length,vr);let b=bs[x];b.position.copy(Go).add(vr).multiplyScalar(.5),vr.sub(Go),b.scale.set(.19,vr.length()+.04,.19),b.quaternion.setFromUnitVectors(Tu,vr.normalize())}if(Tt==="play"&&o&&Math.random()<.7){let x=Ro[Si];x.t=x.l=.5,x.x=(Math.random()-.5)*5.6,x.y=.15+Math.random()*.5,x.s=he+1.5+Math.random()*5,x.vx=(v-x.x)*1.6,x.vy=1.5,x.vs=-9,x.z=.07+Math.random()*.06,x.r=0,si.setColorAt(Si,A.set(["#ffffff","#f2e6cf","#d9a860"][Math.random()*3|0])),Si=(Si+1)%pr,si.instanceColor.needsUpdate=!0}Dn&&Dn.g.gain.setTargetAtTime(Tt==="play"?.22:0,_t.currentTime,.05)}else _e.visible=!1;if(Tt==="win"){let v=Ve;if(v>2.15&&v<3.4&&(kt.rotation.x=h(kt.rotation.x,.42,1-Math.exp(-8*o))),v>2.55){let x=Math.min(1,(v-2.55)*2.2);if(Xi.position.set(x*.4,.6+Math.sin(x*Math.PI)*1.1,x*.2),Xi.rotation.set(x*2.4,0,-x*1.2),!bi.userData.p){bi.userData.p=1,Ln(.12,1800,.4),Be(300,900,.25,"triangle",.25);for(let M=0;M<lr.length;M++){let b=lr[M];b.x=bi.position.x,b.y=.7,b.s=-bi.position.z,b.vx=(M-1.5)*1.1,b.vy=7.5+M%2*1.6,b.vs=.3+Math.random()*.9,b.m.visible=!0}}}for(let x of lr)x.m.visible&&(x.vy-=16*o,x.x+=x.vx*o,x.y+=x.vy*o,x.s+=x.vs*o,x.y<.16?(x.y=.16,x.vy=0,x.vx*=.8,x.vs*=.8):x.m.rotation.x+=o*9,x.m.position.set(x.x,x.y,-x.s),x.m.rotation.y+=o*3)}else{bi.userData.p=0,Xi.position.set(0,.6,0),Xi.rotation.set(0,0,0);for(let v of lr)v.m.visible=!1}}let oi=new j;function Au(o){if(i!==4)return;fr.visible=m.kz&&Tt!=="win",Xr.visible=!m.kz&&!m.kzB&&!(m.kzX&&m.s>wt)&&m.s<wt+3,ii.visible=!m.key,m.kz&&Tt==="play"&&(Le.forEach((v,x)=>v.rotation.x=x<2?-1.1:1.2),ue.position.y=-.18,ue.rotation.x=-.12,o&&m.gr&&Math.random()<.5&&re(m.x+(Math.random()-.5)*.8,m.y+.1,m.s-1,1,["#e9f3dc","#86c24f"],1.2,.12,1.5)),ur.visible=!qr;let d=ve&&(Tt==="play"||Tt==="pause");if(In.visible=d||Tt==="win"&&Ve>3,d){let v=h(In.userData.x||0,m.x*.5,1-Math.exp(-3*o));In.userData.x=v;let x=Math.max(0,Nn(0,he))+1.4;iu.forEach((M,b)=>{M.a+=o*M.w,M.b+=o*M.w*.7;let S=1+M.r;$e.position.set(v+Math.cos(M.a)*S*1.4,x+Math.sin(M.b)*S*.8+Math.sin(Xt*9+b)*.1,-(he+Math.sin(M.a*1.3)*S*1.1)),$e.rotation.set(0,M.a+1.57,0),$e.scale.setScalar(.24),$e.updateMatrix(),In.setMatrixAt(b,$e.matrix)}),In.count=To,In.instanceMatrix.needsUpdate=!0}if(Tt==="win"){let v=Ve;if(v>2.15&&v<2.6&&(kt.rotation.x=h(kt.rotation.x,.5,1-Math.exp(-8*o))),v>2.5){kt.getWorldPosition(oi);let x=Math.min(1,(v-2.5)*3);rn.position.lerp(oi.set(oi.x,oi.y+.5,oi.z+.28),x<1?x*.6:1),rn.rotation.x=h(0,Math.PI,x),rn.scale.setScalar(h(1,1.42,x)),x>=.8&&(kt.visible=!1),rn.userData.p||(rn.userData.p=1,Ln(.15,600,.5),Be(160,90,.3,"sine",.4))}if(v>2.8&&(Ae.rotation.z=Math.sin(v*7)*.16,Ae.position.x=m.x+Math.sin(v*3.5)*.25,rn.userData.q||(rn.userData.q=1,setTimeout(()=>{if(Tt==="win"&&_t){let x=_t.currentTime,M=_t.createOscillator(),b=_t.createBiquadFilter(),S=_t.createGain();M.type="sawtooth",M.frequency.setValueAtTime(380,x),M.frequency.linearRampToValueAtTime(300,x+.5),b.type="lowpass",b.frequency.value=500,S.gain.setValueAtTime(.4,x),S.gain.exponentialRampToValueAtTime(.001,x+.55),M.connect(b).connect(S).connect(je),M.start(x),M.stop(x+.6)}},100))),v>3){rn.getWorldPosition(oi);for(let x=0;x<5;x++){let M=Xt*3+x*1.26;$e.position.set(oi.x+Math.cos(M)*.95,oi.y-.2+Math.sin(Xt*5+x)*.15,oi.z+Math.sin(M)*.95),$e.rotation.set(0,-M,0),$e.scale.setScalar(.12),$e.updateMatrix(),In.setMatrixAt(x,$e.matrix)}In.count=5,In.instanceMatrix.needsUpdate=!0}}else rn.userData.p&&(rn.userData.p=rn.userData.q=0,rn.position.set(.55,0,-(pt+2.45)),rn.rotation.set(0,0,0),rn.scale.setScalar(1),Ae.rotation.z=0,kt.visible=!0)}let ha=!1;function Ru(o){if(i!==5)return;let d=Tt==="play"||Tt==="pause";for(let x of Eo){if(!(d&&x.s-m.s<48&&x.s-m.s>-12)){x.ms[0].visible&&x.ms.forEach(C=>C.visible=!1);continue}let b=Ao(x),S=Math.sin(Xt*7);x.ms.forEach((C,G)=>{C.visible=!0,C.position.set(b+(x.dir>0?G:x.n-1-G)*.85+(x.dir>0,0),Math.abs(S)*.09,-x.s),C.rotation.set(0,0,Math.sin(Xt*3.5)*.07)}),x.md.rotation.x=Math.sin(Xt*9)*.8}let v=ve&&d&&Tt!=="win";if(dr.forEach((x,M)=>{if(x.visible=v,v){let b=M<3?M:M+1;x.position.set(-2.6+b*.87,Math.abs(Math.sin(he*1.4))*.14,-(he+1.2)),x.rotation.set(0,Math.PI,Math.sin(he*.7)*.08)}}),Yr.rotation.x=Math.sin(Xt*10)*.9,v&&(Ue.visible=Ue.visible&&!0,Ue.position.set(-2.6+3*.87,Math.abs(Math.sin(he*1.4))*.14,-(he+1.2)),Ue.rotation.set(0,0,Math.sin(he*.7)*.08)),Dn&&Dn.g.gain.setTargetAtTime(Tt==="play"||Tt==="win"?.8:0,_t.currentTime,.05),d&&!ve&&m.s<70&&(_e.visible=!0,yn.visible=!0,Ce.visible=!1,_e.scale.setScalar(1.08),_e.position.set(4.3,Math.abs(Math.sin(Xt*5))*.06,-16),_e.rotation.set(0,-Math.atan2(m.x-4.3,m.s-16)*.6,0)),Tt==="win"){let x=Ve;if(x>2.1&&x<2.95){let M=x<2.5?(x-2.1)/.4:1-(x-2.5)/.45,b=M*M*(3-2*M);Ae.position.x=h(m.x,.55,b),Ae.position.z=h(-m.s,-(pt+1.75),b),kt.rotation.x=h(kt.rotation.x,x<2.5?.6:-.15,1-Math.exp(-10*o))}if(x>2.5&&!Qn.visible&&(Qn.visible=!0,kt.add(Qn),Qn.position.set(0,.1,0),Yi.children[0].scale.set(1.15,.55,1.15),re(1.2,1.3,pt+1.85,30,["#ffffff","#f3c6d3","#d63d3d","#fff3df"],5,.28,7),Ln(.25,700,.6),Be(220,90,.3,"sine",.5),ye=.35),Yi.visible=x<4.3,x>4.3){let M=Math.sin((x-4.3)*Math.PI*1.25)*.2,b=Math.abs(Math.sin((x-4.3)*Math.PI*2.5))*.1,S=-m.s,C=[2.7,1.8,-.9,null,null,-2.7];dr.forEach((G,Z)=>{G.visible=C[Z]!=null,G.visible&&(G.position.set(C[Z]+M,b,S),G.rotation.set(0,Math.PI,M*.3))}),Yr.rotation.x=Math.sin(Xt*10)*.9,_e.visible=!0,yn.visible=!0,Ce.visible=!1,_e.scale.setScalar(1.08),_e.position.set(-1.8+M,b,S),_e.rotation.set(0,0,M*.3),Ue.visible=!0,Ue.position.set(.9+M,b,S),Ue.rotation.set(0,0,M*.3),Ae.position.set(0+M,b,S),Ae.rotation.set(0,0,M*.25),!ha&&x>4.8&&(ha=!0,Qe("Devamı gelecek...",1),clearTimeout(jr)),!Dn&&x>4.4&&Al()}}else Yi.visible=!0,Qn.visible&&(Qn.visible=!1,kt.remove(Qn),Yi.children[0].scale.set(1,1,1)),ha&&(ha=!1,a("toast").className=""),Ae.rotation.z=0}function Wl(o){if(ri=l(ri+(ve?o:-o)/.9,0,1),m.gr||m.y<ti?ti=h(ti,Math.max(m.y,-1),1-Math.exp(-6*o)):ti=h(ti,m.y,1-Math.exp(-1.5*o)),Tt==="menu"){let z=.1+Math.sin(Xt*.35)*.22;y.position.set(Math.sin(z-.1)*4,2.2,-m.s-Math.cos(z-.1)*(y.aspect<1?7.1:5.2)),y.lookAt(0,y.aspect<1?.6:1.1,-m.s)}else if(Tt==="win"){Ve+=o;{let z=y.aspect<1,K=i===5?-.3:i!==2?-.85:-1.15,dt=i!==2?0:l((Ve-2.3)*2,0,1);i===5&&Ve>4.3?(Gn.lerp(ji.set(0,2.8,-m.s-(z?9.6:7.6)),1-Math.exp(-2.2*o)),As.lerp(yr.set(0,z?2:1.4,-m.s),1-Math.exp(-2.2*o))):(Gn.lerp(ji.set(K,2.1,-m.s-(i!==2?z?i===5?7:6.2:5.4:h(z?6.9:5.6,z?7.4:6,dt))),1-Math.exp(-4*o)),As.lerp(yr.set(K+(z?0:-1.7),z?i!==2?-.55:h(-.7,-.8,dt):1,-m.s),1-Math.exp(-4*o)))}y.position.copy(Gn),y.lookAt(As)}else{Vl();let z=1-Math.exp(-14*o);Gn.x=h(Gn.x,ji.x,z),Gn.y=h(Gn.y,ji.y,z),Gn.z=h(Gn.z,ji.z,z),As.lerp(yr,z),y.position.copy(Gn),y.lookAt(As)}ye=Math.max(0,ye-o*1.3),ye>0&&!Ho&&(y.position.x+=(Math.random()-.5)*ye*.5,y.position.y+=(Math.random()-.5)*ye*.5);{let z=(y.aspect<1?70:52)+(m.boost>0&&Tt==="play"&&!Ho?13:0)+(m.kz&&Tt==="play"&&!Ho?7:0);Math.abs(y.fov-z)>.05&&(y.fov=h(y.fov,z,1-Math.exp(-7*o)),y.updateProjectionMatrix())}let d=m.boost>0&&Tt==="play",v=Tt==="win"&&Ve>.75&&(i===1||Ve<(i>2?2.8:3.05)),x=Tt==="win"&&Ve>.75&&(i===1||Ve<(i>2?2.9:3.3)),M=ve&&Tt!=="menu"&&!v||m.ball>0&&Tt==="play";if(i>1&&Tt==="win"&&Ve>(i>2?2.8:3.05)&&!Oo&&(Oo=!0,ws(),setTimeout(()=>Tt==="win"&&Ts(.6),300)),Ie.visible=M||d,ln.visible=v,te.visible=!M&&!v&&!d,qe.forEach((z,K)=>{let dt=(Xt*1.5+K*.25)%1,At=K%2?1:-1;z.visible=M,z.position.set(At*(.36+dt*.22),.42+Math.sin(dt*Math.PI)*.22-dt*.25,-.15),z.scale.setScalar(1.2-dt*.6)}),M||d){let z=1+Math.sin(Xt*31)*.025;Ie.scale.set(z,1/z,1)}if(Vi.visible=te.visible&&!(m.inv>1&&Ti)&&!(Tt==="menu"&&Math.sin(Xt*.9)>.985),d&&!Xe&&o)for(let z=0;z<2;z++)re(m.x+(Math.random()-.5)*.4,m.y+.5+Math.random()*.4,m.s-.6,1,[["#ff5a1f","#ffc531","#e8271c","#fff3b8"][Math.random()*4|0]],.9,.19,2);let b=m.ball>0&&Tt==="play",S=m.lok>0&&Tt==="play"&&!d&&!b;a("pep").hidden=!d&&!b&&!S,a("pb").style.transform=`scaleX(${b?m.ball/4.2:S?m.lok/3.4:m.boost/1.9})`,a("pb").style.background=b?"#7fb243":S?"#ff7fb0":"#ff5a1f";{let z=yt.role==="run"&&Tt==="play",K=z||yt.fly>0||yt.role==="selam"||Tt==="menu"||Tt==="win"&&!x;if(Tt==="win"){let H=1-Math.exp(-5*o);yt.x=h(yt.x,i===2?-2.4:-1.75,H),yt.s=h(yt.s,m.s-.15,H),yt.flat=0,yt.y=h(yt.y,0,H),yt.rot=0,yt.fly=0,x||(yt.run+=o*17)}ni.visible=!x,Mi.visible=!x,bo.visible=x,Ue.visible=!(yt.fly>1.6)&&!(i>2&&ve&&ri<.85&&Tt==="play"),Ue.position.set(yt.x,yt.y,-yt.s),Ue.rotation.set(0,yt.rot,0),vn.rotation.x=yt.fly>0?-yt.fly*9:z?-.2:0,Ue.scale.set(1.06*(yt.flat>0?1.5:1),1.06*(yt.flat>0?yt.flat<.25?h(1.25,.1,yt.flat/.25):.1:1),1.06*(yt.flat>0?1.5:1)),i===3&&(Ue.scale.x*=1.22,Ue.scale.z*=1.22),vn.position.y=z?Math.abs(Math.sin(yt.run))*.14:Math.abs(Math.sin(Xt*6))*.03;let dt=Math.sin(Xt*(z?22:13))*.16;Vr.forEach((H,mt)=>{let Ot=mt?1:-1;H.rotation.z=K?Ot*(2.65+dt*Ot):Ot*(1.25+Math.sin(Xt*5)*.2),H.rotation.x=K?0:.55}),So.forEach((H,mt)=>H.rotation.x=yt.fly>0?Math.sin(Xt*25+mt*3)*.9:z||yt.run&&yt.role[0]==="b"?Math.sin(yt.run+mt*Math.PI)*(z?1:.5):0);let At=K?1.35+Math.sin(Xt*20)*.05:1;if(ni.scale.set(At,At*(K?1.2:1),1.1),Mi.scale.set(1,K?1.35+Math.sin(Xt*17)*.2:.25,1),Mi.position.y=K?-.36:-.27,ii.position.y=K?.46+Math.abs(Math.sin(Xt*9))*.07:.33,ii.rotation.z=K?-.16:0,x){let H=Math.min(1,(Ve-.75)*3),mt=Math.sin(Ve*4)*.16;Vr[0].rotation.set(0,0,-.35-Math.sin(Ve*2)*.05),Vr[1].rotation.set(.75*H,0,(2.72+mt)*H),vn.position.y=0,vn.scale.set(1+Math.sin(Ve*2.6)*.02,1+Math.sin(Ve*2.6)*.025,1),He.rotation.x=.08+Math.sin(Ve*2.6)*.06,So.forEach(Ot=>Ot.rotation.x=0)}else vn.scale.set(1,1,1),He.rotation.x=0;He.rotation.y=z?Math.sin(Xt*5)*.25:0}for(let z of Wi)z.on&&(z.m.rotation.y=Xt*2.2,z.m.position.y=z.y+1.1+Math.sin(Xt*4)*.12);Ae.position.set(m.x,m.y,-m.s);let G=(Tt==="menu"||Tt==="win"?Tt==="win"?0:-.1:Math.atan2(-m.dx,m.ds))-m.face;G=Math.atan2(Math.sin(G),Math.cos(G)),m.face+=G*(1-Math.exp(-16*o)),Ae.rotation.y=m.face;let Z=Tt==="play"?Math.hypot(m.vx,m.vs):0;m.run+=Z*o*2.1,m.sq*=Math.exp(-9*o),ue.scale.set(1-m.sq*.6,1+m.sq,1-m.sq*.6);let it=m.ram>0&&Tt==="play";if(Le.forEach((z,K)=>{let dt=K===0||K===3?0:Math.PI;z.rotation.x=!m.gr&&Tt==="play"?K<2?-.9:.9:Math.sin(m.run+dt)*Math.min(1,Z/6)*.95}),ue.position.y=m.gr?Math.abs(Math.sin(m.run))*.1*Math.min(1,Z/6):0,ue.rotation.x=it?-.32:m.gr?0:l(m.vy*.025,-.3,.25),kt.rotation.x=h(kt.rotation.x,it?-1:Tt==="win"?v?.14+Math.sin(Ve*2.6)*.1:0:Math.sin(m.run*2)*.07*Math.min(1,Z/6),1-Math.exp(-25*o)),kt.position.z=it?-.78:-.62,kt.rotation.z=Tt==="menu"?Math.sin(Xt*1.4)*.12:0,kt.rotation.y=Tt==="menu"?Math.sin(Xt*.8)*.25:0,Tt==="win"&&(m.y=Math.max(0,m.y-o*5),m.x=h(m.x,0,1-Math.exp(-5*o)),m.gr=!0,v)){let z=Math.sin(Ve*2.6);if(ue.scale.set(1+z*.03,1+z*.03,1),!No){No=!0,gu();for(let[K,dt]of[[m.x,1.25],[yt.x,1.85]])re(K,dt,m.s+.9,5,["#ffffff","#eef8ff"],.7,.16,.6)}}{let z=m.ball>0?1:m.fat*.3;m.fv=h(m.fv,z,1-Math.exp(-(z>m.fv?11:8)*o));let K=m.fv,dt=.42+K*.6;if(Pn.visible=K>.04,Pn.scale.setScalar(dt),Pn.position.set(0,.82+K*.2,.05),kt.position.y=1.3+K*.22,kt.position.z=(it?-.78:-.62)-K*.42,Le.forEach((At,H)=>{let mt=H%2?1:-1;At.position.set(mt*(.22+K*.5),.52-K*.02,(H<2?-.3:.38)*(1+K*.4)),At.rotation.z=mt*K*.85}),m.ball>0&&Tt==="play"){m.roll+=Z*o/1.05;let At=-m.roll;ue.rotation.x=At,ue.position.set(0,1.02-1.02*Math.cos(At)+Math.abs(Math.sin(m.roll))*.16,-1.02*Math.sin(At))}else m.roll=0,ue.position.x=ue.position.z=0}Xe||(Ae.visible=!(m.inv>0&&Ti&&Tt==="play"&&Math.sin(Xt*40)>.3));let ct=Lo(m.x,m.s);for(let z of rt)Math.abs(m.x-z.x)<1.6&&Math.abs(m.s-z.s)<z.hl&&(ct=F);vs.visible=!Xe&&ct>-50,vs.position.set(m.x,Math.max(ct,m.y>2&&0)+.03,-m.s),ct>-50&&(vs.position.y=ct+.03),vs.scale.setScalar(l(1.1-(m.y-ct)*.1,.5,1.1)*(1+m.fv*.8)),cr.visible=m.shield&&!Xe&&Tt!=="win",cr.position.set(m.x+Math.cos(Xt*2.5)*1,m.y+1.5+Math.sin(Xt*3)*.15,-m.s+Math.sin(Xt*2.5)*1),cr.rotation.y=Xt*2,wu(o);for(let z of Qt)z.rotation.x=Xt*.8;for(let z of zt)z.m.position.x=z.x;for(let z of Se)z.on&&(z.m.position.y=z.y+.54);for(let z of Bn)z.on&&(z.m.position.set(z.x,z.y+Math.abs(Math.sin(Xt*7+z.ph))*.07,-z.s),z.cart?(z.m.position.y=z.y,z.m.rotation.y=h(z.m.rotation.y,z.dir>0?-1.57:1.57,.12)):(z.m.rotation.y=h(z.m.rotation.y,z.dir>0?-1.1+Math.PI:1.1+Math.PI,.15),z.m.rotation.z=Math.sin(Xt*7+z.ph)*.1));for(let z of _s){let K=Math.sin(z.t*14)*z.t*.25;z.m.scale.set(1+K,1-K,1+K)}for(let z of Kn)z.on&&(z.m.rotation.y=Math.sin(Xt*2)*.7,z.m.position.y=z.y+1+Math.sin(Xt*3)*.12);for(let z of ys)z.bell.rotation.z=Math.sin(z.t*14)*z.t*.35;let ft=0;for(let z of U){if(z.f>0&&(z.f-=o),!z.on&&z.f<=0||Math.abs(z.s-m.s)>62||Tt==="menu")continue;let K=z.f>0?1-z.f/.16:0;$e.position.set(h(z.x,m.x,K),h(z.y+Math.sin(Xt*3+z.s)*.07,m.y+1.1,K),h(-z.s,-m.s-.5,K)),$e.rotation.set(0,Xt*2.4+z.s*.3,0),$e.scale.setScalar(Tt==="menu"?0:z.on?1.05:z.f>0?1.05*(1-K*.6):0),$e.updateMatrix(),Hi.setMatrixAt(ft++,$e.matrix)}Hi.count=ft,Hi.instanceMatrix.needsUpdate=!0,Ro.forEach((z,K)=>{z.t>0&&(z.t-=o,z.vy-=16*o,z.x+=z.vx*o,z.y+=z.vy*o,z.s+=z.vs*o,z.r+=o*9),$e.position.set(z.x,z.y,-z.s),$e.rotation.set(z.r,z.r*.7,0),$e.scale.setScalar(z.t>0?z.z*Math.min(1,z.t*4):0),$e.updateMatrix(),si.setMatrixAt(K,$e.matrix)}),si.instanceMatrix.needsUpdate=!0,Q.visible&&(Q.position.set(0,st+Math.abs(Math.sin(Xt*9))*.12,-he),Q.rotation.x=-he/st,Tt==="play"&&Math.random()<.4&&re((Math.random()-.5)*3,.2,he,1,["#e9cf9f"],2,.3,3));for(let z of Ft)z.on&&(z.m.rotation.set(0,Xt*2,.25),z.m.position.y=1+Math.sin(Xt*3.5+z.s)*.12);Lt.on&&(Lt.m.rotation.y=Xt*2.5,Lt.m.position.y=Lt.y+Math.sin(Xt*3)*.15);for(let z of rt){let K=Math.sin(z.t*12)*z.t;z.m.position.y=F-K*.28,z.m.scale.y=1+K*.3}{let z=2.35,K=m.s<70?11:124,dt=0,At=1.08,H=-Math.atan2(m.x-z,m.s-K),mt=!1,Ot=0;if(_e.visible=i===2&&(m.s<150||Tt==="win"||ve),i>2&&(_e.visible=!1),Tt==="menu")z=1.55,K=-.7,H=0;else if(Tt==="win"){mt=!0;let pn=l((Ve-2.5)*2.2,0,1),Rs=pn*pn*(3-2*pn);_e.visible=i===2&&pn>0,z=-1.2,K=m.s-.55,dt=h(-2.7,.12,Rs),H=0}else ve&&(mt=!0,At=1.95,K=he,_e.userData.x=z=h(_e.userData.x||0,m.x*.5,1-Math.exp(-2*o)),dt=fu(he)+Math.abs(Math.sin(he/2.3*Math.PI))*.4,H=Math.sin(he/2.3*Math.PI)*.1,Ot=-.1);Ce.visible=mt,yn.visible=!mt,_e.scale.setScalar(At),_e.position.set(z,dt+(mt?0:Math.abs(Math.sin(Xt*5))*.06),-K),_e.rotation.set(Ot,H,ve&&Tt==="play"?Math.cos(he/2.3*Math.PI)*.07:0),jn.rotation.z=Math.sin(Xt*3)*.1,yn.rotation.x=.08+Math.sin(Xt*4)*.1,yn.position.z=-.04-Math.max(0,Math.sin(Xt*4))*.12,Ce.position.y=Tt==="win"?.86:1.16,Ce.position.z=Tt==="win"?-.1-l((Ve-3.2)*1.5,0,1)*.28:0,ve&&Tt==="play"&&o&&Math.random()<.1&&re(z,4,K+1.6,1,["#5f8f35"],1.2,.3,3)}Eu(o),Au(o),Ru(o),p.position.set(m.x-9,22,-m.s+(ri>.5?-9:9)),p.target.position.set(0,0,-m.s-(ri>.5?-1:5)),Ut.position.z=-m.s,a("bar").style.transform=`scaleX(${l(m.s/pt,0,1)})`,bu(),T.render(w,y)}let Ho=matchMedia("(prefers-reduced-motion:reduce)").matches,fa=0,ua=0,Vo=0,da=0;function Cu(o){if(Tt!=="play"||t.kBitti||o>.25||(ua+=o,Vo++,ua<2))return;if(fa=ua/Vo,ua=Vo=0,da){if(fa>da*.9){t.oran=t.oranE,t.kBitti=!0,L();return}da=0}let d=Math.min(devicePixelRatio||1,t.oran||2);fa>1/45&&d>1.25&&(t.oranE=d,t.oran=Math.max(1.25,d-.4),da=fa,L())}let Wo=0,Xo=0;function Xl(o){if(c)return;requestAnimationFrame(Xl);let d=(o-Wo)/1e3||0,v=Math.min(.05,d);if(Wo=o,Cu(d),!window.__manual){if(Tt!=="pause")if(Ei>0)Ei-=v;else for(Xo+=v;Xo>=1/120;)Ll(1/120),Xo-=1/120;cu(),Wl(Tt==="pause"?0:v)}}zo(hn),Do(),Zr(),Zi();{let o=[];w.traverse(v=>{v.frustumCulled&&(o.push(v),v.frustumCulled=!1)});let d=[];w.traverse(v=>{v.visible||(d.push(v),v.visible=!0)}),T.render(w,y);for(let v of o)v.frustumCulled=!0;for(let v of d)v.visible=!1}return ta(),Wo=performance.now(),requestAnimationFrame(Xl),window.__k={LV:i,hals:Eo,halA:Ao,HK:dr,cake:Yi,krema:Qn,kzS:wt,kzE:Nt,rampDef:qt,loks:Ms,raf:vt,kay:xt,ZEM:Me,floorAt:Nn,bells:ys,CHASE:St,oldur:()=>{m.inv=0,m.shield=!1,Jr()},dols:Ft,awns:rt,tabs:lt,key:Lt,TZ:_e,cam:y,scene:w,goat:Ae,DE:Ue,A:yt,peps:Wi,setMode:zo,P:m,inp:Yt,step:Ll,draw:Wl,start:ta,get:()=>({mode:Tt,chase:ve,cs:he,deaths:Ti,got:ai,broke:$i,time:Es,dead:Xe,cp:Un}),setCp:o=>{Un=o,Zr()},crates:Se,geese:Bn,thorns:kn,plats:zt,simits:U,seg:It,R:T},()=>{c=!0,Tt="kapali",$r(),s.abort(),clearTimeout(jr),je&&je.disconnect(),w.traverse(o=>{o.geometry&&o.geometry.dispose()}),T.dispose(),T.forceContextLoss()}}var Pe="#2a1830",Yf="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.2L12 17.9l-6.4 3.6L7 14.3l-5.3-5 7.2-.9z",Gi=[{ad:"Köy",x:112,y:655},{ad:"Pazar",x:276,y:545},{ad:"Teyzenin evi",x:112,y:432},{ad:"Yayla",x:272,y:322},{ad:"Düğün",x:150,y:212}],xl="M112 655C190 660 300 625 276 545C255 470 130 515 112 432C98 360 250 395 272 322C290 262 170 280 150 212",_l=(i,t,e,n,s)=>`<g transform="translate(${i} ${t}) scale(${e})" stroke="${Pe}" stroke-width="3" stroke-linejoin="round"><path d="M-22 -28h44v30h-44z" fill="${n}"/><path d="M-30 -26L0 -52L30 -26Z" fill="${s}"/><path d="M-6 -16h12v18h-12z" fill="#6b3d22"/><path d="M-18 -20h9v9h-9zM9 -20h9v9h-9z" fill="#58b8ee" stroke-width="2"/></g>`,Br=(i,t,e)=>`<path d="M${i} ${t-e}Q${i+13} ${t-e*.4} ${i} ${t-6}Q${i-13} ${t-e*.4} ${i} ${t-e}Z" fill="#3f8f5f" stroke="${Pe}" stroke-width="3"/><path d="M${i} ${t-8}V${t+3}" stroke="${Pe}" stroke-width="5"/>`,yl=(i,t,e,n)=>`<g transform="translate(${i} ${t}) scale(${n})" stroke="${Pe}" stroke-width="3"><path d="M-27 -14V10M27 -14V10"/><path d="M-30 -2h60v13h-60z" fill="#a9713f"/>${[0,1,2,3,4].map(s=>`<path d="M${-30+s*12} -30h12l${((s-2)*1.6+1.6).toFixed(1)} 16a6 6 0 0 1 -13.5 0z" fill="${s%2?"#fff3df":e}" stroke-width="2"/>`).join("")}${[[-16,"#e0452c"],[-4,"#f0a02c"],[8,"#6aa83a"],[19,"#e0452c"]].map(([s,r])=>`<circle cx="${s}" cy="-6" r="6" fill="${r}" stroke-width="2"/>`).join("")}</g>`,vl=(i,t,e,n)=>`<path d="M${i-e} ${t}L${i} ${t-n}L${i+e} ${t}Z" fill="#8a9fb5" stroke="${Pe}" stroke-width="3" stroke-linejoin="round"/><path d="M${i-e*.36} ${t-n*.64}L${i} ${t-n}L${i+e*.36} ${t-n*.64}L${i+e*.14} ${t-n*.54}L${i} ${t-n*.68}L${i-e*.16} ${t-n*.52}Z" fill="#fff" stroke="${Pe}" stroke-width="3" stroke-linejoin="round"/>`,or=(i,t)=>`<path d="${i}" fill="${t}" stroke="${Pe}" stroke-width="3"/>`;function U1(i,t){let e=Gi[i],n=t.tur,s={bitti:"#ffc531",sirada:"#ff5a5f",kilit:"#b9a98f"}[n],r=e.ad.length*9.6+26,c=t.yildiz.filter(Boolean).length;return`<g class="dg ${n}" data-b="${i+1}" role="button" tabindex="0" aria-label="${i+1}. bölüm ${e.ad}, ${n==="kilit"?"kilitli":c+" yıldız"}" transform="translate(${e.x} ${e.y})">${n==="sirada"?'<circle class="hal" r="49" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="12 8"/>':""}<circle r="52" fill="transparent"/><ellipse cy="9" rx="38" ry="34" fill="${Pe}"/><g class="ic"><circle r="36" fill="${s}" stroke="${Pe}" stroke-width="5"/><path d="M-24 -12A27 27 0 0 1 12 -24" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="5" stroke-linecap="round"/>${n==="kilit"?`<path d="M-8 -4V-10a8 8 0 0 1 16 0V-4" fill="none" stroke="${Pe}" stroke-width="5"/><rect x="-14" y="-5" width="28" height="21" rx="4" fill="#fff3d6" stroke="${Pe}" stroke-width="4"/><circle cy="5" r="3.5" fill="${Pe}"/>`:`<text y="14" font-size="40" fill="${n==="sirada"?"#fff":Pe}" text-anchor="middle">${i+1}</text>`}</g><rect x="${-r/2}" y="46" width="${r}" height="27" rx="13" fill="#fff3d6" stroke="${Pe}" stroke-width="3"/><text y="65" font-size="16" fill="${Pe}" text-anchor="middle">${e.ad}</text>${n==="kilit"?"":[0,1,2].map(a=>`<path transform="translate(${-39+a*27} ${a===1?-68:-62}) scale(1.05)" d="${Yf}" fill="${a<c?"#ffc531":"#e8dcc0"}" stroke="${Pe}" stroke-width="2.4" stroke-linejoin="round"/>`).join("")}</g>`}function $f(i,t,e,n){let s=Gi[t],r=s.x>200,c=s.x+(r?62:-62),a=s.y-25;return`<svg viewBox="0 0 390 760" xmlns="http://www.w3.org/2000/svg"><rect width="390" height="230" fill="#f08a6a"/><circle cx="318" cy="150" r="46" fill="#ffd98a"/>
${or("M-3 190Q100 130 210 170T393 160V340H-3Z","#c9657a")}${or("M-3 300Q120 235 230 275T393 250V470H-3Z","#cfe3ea")}${vl(50,320,62,92)}${vl(350,312,46,66)}${vl(116,338,44,60)}${or("M-3 395Q110 350 220 385T393 365V600H-3Z","#f2b8a0")}${or("M-3 520Q130 470 250 495T393 470V700H-3Z","#ecc983")}${or("M-3 620Q120 590 220 615T393 630V763H-3Z","#79ab48")}${or("M393 668Q300 660 262 700T180 763H250Q290 720 393 712Z","#3fb0cf")}
${_l(36,642,.95,"#fff3df","#c9502f")}${Br(64,742,46)}${Br(26,730,54)}${Br(352,655,44)}${yl(50,560,"#d63d3d",.95)}${yl(140,578,"#1f8f8a",.8)}${yl(352,612,"#7a4fb0",.82)}${_l(212,462,1.35,"#f7d6e0","#c42a6e")}${Br(350,445,52)}${Br(322,452,40)}${_l(255,215,.9,"#fff","#e7a020")}
${Array.from({length:15},(l,h)=>`<path d="M${20+h*25} ${(166-Math.abs(h-7)*2.2).toFixed(1)}h14l-7 15z" fill="${["#d63d3d","#f4d03f","#1f8f8a","#fff"][h%4]}" stroke="${Pe}" stroke-width="2"/>`).join("")}
<path d="${xl}" fill="none" stroke="${Pe}" stroke-width="22" stroke-linecap="round"/><path d="${xl}" fill="none" stroke="#fff3d6" stroke-width="14" stroke-linecap="round"/><path d="${xl}" fill="none" stroke="#d9a860" stroke-width="4" stroke-dasharray="2 13" stroke-linecap="round"/>
${Gi.map((l,h)=>U1(h,i(h))).join("")}
<g class="kc" transform="translate(${c} ${a})" pointer-events="none"><clipPath id="kc"><circle r="27"/></clipPath><circle r="31" fill="${Pe}"/><image href="icon-192.png" x="-29" y="-29" width="58" height="58" clip-path="url(#kc)"/><path d="${r?"M-30 10L-40 18L-22 23Z":"M30 10L40 18L22 23Z"}" fill="${Pe}"/></g>
<text x="195" y="66" font-size="48" text-anchor="middle" fill="#ffdf3d" stroke="${Pe}" stroke-width="13" paint-order="stroke" stroke-linejoin="round" transform="rotate(-3 195 60)">KEÇİ KAÇTI!</text>
<g transform="translate(12 90)" role="img" aria-label="${e} yıldız"><rect width="84" height="38" rx="12" fill="#fff3d6" stroke="${Pe}" stroke-width="3"/><path transform="translate(7 7)" d="${Yf}" fill="#ffc531" stroke="${Pe}" stroke-width="2"/><text x="56" y="25" font-size="17" text-anchor="middle" fill="${Pe}">${e}/15</text></g>
<g transform="translate(294 90)" role="img" aria-label="Amcanın eşyalarından ${n} tanesi bulundu"><rect width="84" height="38" rx="12" fill="#fff3d6" stroke="${Pe}" stroke-width="3"/><path d="M12 8h18l3 22h-9l-3-13l-3 13h-9z" fill="#3f5fa8" stroke="${Pe}" stroke-width="2"/><text x="58" y="25" font-size="17" text-anchor="middle" fill="${Pe}">${n}/5</text></g></svg>`}var _n=i=>document.getElementById(i),Kf=5,xo={AC:null,sessiz:!1},N1=_n("oyun").innerHTML,_o=null,yo={};var Zf,Ml=!1;try{let i=JSON.parse(localStorage.keci_ilerleme||"{}");i&&typeof i=="object"&&(yo=i)}catch{}var kr=i=>{let t=yo[i]||{};return{yildiz:Array.isArray(t.yildiz)?t.yildiz:[0,0,0],esya:!!t.esya,sure:+t.sure||0}},jf=i=>!!kr(i).yildiz[0],vo=i=>i<=Kf&&(i===1||jf(i-1)||typeof DENEME<"u"&&i>=4);function O1(i,t){let e=kr(i),n=e.sure;yo[i]={yildiz:t.yildiz.map((s,r)=>s||e.yildiz[r]?1:0),esya:t.esya||e.esya,sure:n?Math.min(n,t.sure):t.sure};try{localStorage.keci_ilerleme=JSON.stringify(yo)}catch{}return n}function Sl(i){let t=_n("msj");t.textContent=i,t.className="on",clearTimeout(Zf),Zf=setTimeout(()=>t.className="",2200)}function Qf(i){try{localStorage.keci_mod=i?"rahat":"klasik"}catch{}for(let t of _n("harita").querySelectorAll("[data-m]"))t.setAttribute("aria-pressed",String(t.dataset.m==="r"===i))}function F1(){let i=0,t=0,e=0;for(let r=1;r<=5;r++)i+=kr(r).yildiz.filter(Boolean).length,kr(r).esya&&t++,vo(r)&&(e=r-1);_n("hs").innerHTML=$f(r=>({tur:vo(r+1)?jf(r+1)?"bitti":"sirada":"kilit",yildiz:kr(r+1).yildiz}),e,i,t);for(let r of _n("hs").querySelectorAll(".dg"))r.onclick=()=>Jf(+r.dataset.b),r.onkeydown=c=>{(c.key==="Enter"||c.key===" ")&&(c.preventDefault(),Jf(+r.dataset.b))};let n=!1;try{n=localStorage.keci_mod==="klasik"}catch{}Qf(!n);let s=_n("harita");s.scrollTop=Math.max(0,s.scrollHeight*Gi[e].y/760-s.clientHeight*.6)}function Jf(i){vo(i)?eu(i):Sl(i>Kf?Gi[i-1].ad+" yakında geliyor":"Önce "+Gi[i-2].ad+" bölümünü bitir")}function tu(){_o&&(_o(),_o=null),_n("oyun").innerHTML=N1}function eu(i){if(!Ml){Ml=!0;try{xo.AC=xo.AC||new(window.AudioContext||window.webkitAudioContext),xo.AC.resume()}catch{}_n("yad").textContent=i+". bölüm: "+Gi[i-1].ad,_n("yuk").hidden=!1,setTimeout(()=>{try{tu(),_n("oyun").hidden=!1,_n("harita").hidden=!0,_o=qf(i,xo,{kaydet:O1,gec:eu,harita:bl,acik:vo})}catch(t){console.error(t),bl(),Sl("Bölüm açılamadı, tekrar dene")}_n("yuk").hidden=!0,Ml=!1},60)}}function bl(){tu(),_n("oyun").hidden=!0,_n("harita").hidden=!1,F1()}for(let i of _n("harita").querySelectorAll("[data-m]"))i.onclick=()=>{Qf(i.dataset.m==="r"),Sl(i.dataset.m==="r"?"Keçi kendi koşar ve toslar":"Koşmak, toslamak ve zıplamak sende")};for(let i of["contextmenu","gesturestart"])document.addEventListener(i,t=>t.preventDefault());bl();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
