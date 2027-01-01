(()=>{var Yn=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var Ad=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function Dr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function Cd(i,e){return(i%e+e)%e}function ul(i,e,t){return(1-t)*i+t*e}function Qs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function ec(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zh(){let i=lr("canvas");return i.style.display="block",i}function $i(i){i in Hc||(Hc[i]=!0,console.warn(i))}function Jh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Rd(){let i={enabled:!0,workingColorSpace:ui,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?or:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return $i("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return $i("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ui]:{primaries:e,whitePoint:n,transfer:or,toXYZ:Gc,fromXYZ:Wc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:Gc,fromXYZ:Wc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),i}function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function pl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function gl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Wi.fromArray(i,r);let a=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=e.dot(Wi),h=t.dot(Wi),u=n.dot(Wi);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>a)return!1}return!0}function Rl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function kd(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):h<-14?(n[l]=1024>>-h-14,n[l|256]=1024>>-h-14|32768,s[l]=-h-1,s[l|256]=-h-1):h<=15?(n[l]=h+15<<10,n[l|256]=h+15<<10|32768,s[l]=13,s[l|256]=13):h<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,u=0;for(;(h&8388608)===0;)h<<=1,u-=8388608;h&=-8388609,u+=947912704,r[l]=h|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Vd(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=pt(i,-65504,65504),ai.floatView[0]=i;let e=ai.uint32View[0],t=e>>23&511;return ai.baseTable[t]+((e&8388607)>>ai.shiftTable[t])}function Hd(i){let e=i>>10;return ai.uint32View[0]=ai.mantissaTable[ai.offsetTable[e]+(i&1023)]+ai.exponentTable[e],ai.floatView[0]}function Xd(i,e,t,n,s,r,o,a){let l;if(e.side===tn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ci,a),l===null)return null;xo.copy(a),xo.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(xo);return h<t.near||h>t.far?null:{distance:h,point:xo.clone(),object:i}}function vo(i,e,t,n,s,r,o,a,l,h){i.getVertexPosition(a,fo),i.getVertexPosition(l,po),i.getVertexPosition(h,mo);let u=Xd(i,e,t,n,fo,po,mo,th);if(u){let d=new z;Ii.getBarycoord(th,fo,po,mo,d),s&&(u.uv=Ii.getInterpolatedAttribute(s,a,l,h,d,new ut)),r&&(u.uv1=Ii.getInterpolatedAttribute(r,a,l,h,d,new ut)),o&&(u.normal=Ii.getInterpolatedAttribute(o,a,l,h,d,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c:h,normal:new z,materialIndex:0};Ii.getNormal(fo,po,mo,f.normal),u.face=f,u.barycoord=d}return u}function ss(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function dn(i){let e={};for(let t=0;t<i.length;t++){let n=ss(i[t]);for(let s in n)e[s]=n[s]}return e}function qd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function tc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}function ah(i,e,t,n,s,r,o){let a=Bl.distanceSqToPoint(i);if(a<t){let l=new z;Bl.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function bo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ef(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sc(i,e,t,n){let s=hf(n);switch(t){case $l:return i*e;case la:return i*e/s.components*s.byteLength;case ca:return i*e/s.components*s.byteLength;case Ql:return i*e*2/s.components*s.byteLength;case ha:return i*e*2/s.components*s.byteLength;case Kl:return i*e*3/s.components*s.byteLength;case un:return i*e*4/s.components*s.byteLength;case ua:return i*e*4/s.components*s.byteLength;case Er:case Ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cr:case Rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fa:case ma:return Math.max(i,16)*Math.max(e,8)/4;case da:case pa:return Math.max(i,8)*Math.max(e,8)/2;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ya:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ma:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ba:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Pa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case La:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ir:case Da:case Ua:return Math.ceil(i/4)*Math.ceil(e/4)*16;case jl:case Na:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Fa:case Oa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hf(i){switch(i){case Kn:case Yl:return{byteLength:1,components:1};case Fs:case Zl:case Qn:return{byteLength:2,components:1};case oa:case aa:return{byteLength:2,components:4};case Gn:case ra:case Cn:return{byteLength:4,components:1};case Jl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var lh,kl,ch,Vl,hh,$n,ci,tn,Qt,pi,Ji,Hl,Gl,Wl,Yo,Li,uh,dh,fh,ph,mh,Zo,gh,xh,To,As,vh,_h,yh,Mh,Sh,bh,wh,Th,Eh,Jo,$o,Ko,hi,Qo,jo,ea,ta,Xl,Ah,Ch,mi,Rh,Ih,Ph,Lh,Dh,Uh,Nh,ql,ns,is,na,ia,wr,Di,Pi,Eo,_n,Fh,Tr,Kt,sa,An,Kn,Yl,Zl,Fs,ra,Gn,Cn,Qn,oa,aa,Os,Jl,$l,Kl,un,Cs,Bs,la,ca,Ql,ha,ua,Er,Ar,Cr,Rr,da,fa,pa,ma,ga,xa,va,_a,ya,Ma,Sa,ba,wa,Ta,Ea,Aa,Ca,Ra,Ia,Pa,La,Ir,Da,Ua,jl,Na,Fa,Oa,rr,Ao,wo,Dl,Ul,Nl,Oh,Bh,zh,kh,Wn,gn,ui,or,Mt,Yi,Fl,Vh,Hh,Gh,Pr,Wh,Xh,qh,Yh,Ol,Lr,zs,Vn,ar,di,an,hl,Co,ut,fi,z,dl,Vc,rt,fl,Hc,Gc,Wc,mt,fs,Ro,Id,Rs,Pd,ml,en,bt,Io,wn,cr,Po,Jn,ni,Bn,no,ps,ms,gs,wi,Ti,Gi,js,io,so,Wi,Ld,er,xl,Hn,ii,vl,ro,Ei,_l,oo,yl,hr,St,xs,zn,Dd,Ud,Ai,ao,Sn,Xc,qc,Un,ur,Nd,Yc,vs,si,lo,tr,Fd,Od,Zc,Jc,$c,Kc,Bd,_s,Ml,Tn,kn,ri,Sl,oi,ys,Ms,Qc,bl,wl,Tl,El,Al,Cl,Ii,$h,Ci,co,xt,ln,zd,Ui,dr,ai,fr,Vt,ho,Gd,hn,pr,mr,Wt,Wd,Dn,Il,Ss,bn,nr,$t,Xt,jc,Xi,uo,eh,fo,po,mo,Pl,go,th,xo,qt,Is,Kh,Yd,Zd,Nn,Ki,Ri,nh,ih,cn,bs,ws,Lo,gr,Do,Zi,Jd,Ps,Qi,Ni,ji,Ts,sh,_o,rh,$d,ir,sr,xr,Ll,Kd,Qd,Zn,qi,jd,yo,es,Uo,oh,Bl,Mo,So,vr,_r,Fi,Ls,yr,Mr,Sr,Ds,No,Fo,ts,Oo,Bo,zo,En,Oi,ko,Vo,Ho,br,Bi,Go,Wo,Qh,Xo,Us,Ns,qo,nc,tf,ic,nf,sf,rf,of,af,lf,cf,zl,It,cx,rc=Yn(()=>{lh=0,kl=1,ch=2,Vl=1,hh=2,$n=3,ci=0,tn=1,Qt=2,pi=0,Ji=1,Hl=2,Gl=3,Wl=4,Yo=5,Li=100,uh=101,dh=102,fh=103,ph=104,mh=200,Zo=201,gh=202,xh=203,To=204,As=205,vh=206,_h=207,yh=208,Mh=209,Sh=210,bh=211,wh=212,Th=213,Eh=214,Jo=0,$o=1,Ko=2,hi=3,Qo=4,jo=5,ea=6,ta=7,Xl=0,Ah=1,Ch=2,mi=0,Rh=1,Ih=2,Ph=3,Lh=4,Dh=5,Uh=6,Nh=7,ql=300,ns=301,is=302,na=303,ia=304,wr=306,Di=1e3,Pi=1001,Eo=1002,_n=1003,Fh=1004,Tr=1005,Kt=1006,sa=1007,An=1008,Kn=1009,Yl=1010,Zl=1011,Fs=1012,ra=1013,Gn=1014,Cn=1015,Qn=1016,oa=1017,aa=1018,Os=1020,Jl=35902,$l=1021,Kl=1022,un=1023,Cs=1026,Bs=1027,la=1028,ca=1029,Ql=1030,ha=1031,ua=1033,Er=33776,Ar=33777,Cr=33778,Rr=33779,da=35840,fa=35841,pa=35842,ma=35843,ga=36196,xa=37492,va=37496,_a=37808,ya=37809,Ma=37810,Sa=37811,ba=37812,wa=37813,Ta=37814,Ea=37815,Aa=37816,Ca=37817,Ra=37818,Ia=37819,Pa=37820,La=37821,Ir=36492,Da=36494,Ua=36495,jl=36283,Na=36284,Fa=36285,Oa=36286,rr=2300,Ao=2301,wo=2302,Dl=2400,Ul=2401,Nl=2402,Oh=3200,Bh=3201,zh=0,kh=1,Wn="",gn="srgb",ui="srgb-linear",or="linear",Mt="srgb",Yi=7680,Fl=519,Vh=512,Hh=513,Gh=514,Pr=515,Wh=516,Xh=517,qh=518,Yh=519,Ol=35044,Lr=35048,zs="300 es",Vn=2e3,ar=2001,di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hl=Math.PI/180,Co=180/Math.PI;ut=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],h=n[s+1],u=n[s+2],d=n[s+3],f=r[o+0],m=r[o+1],v=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=h,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=v,e[t+3]=x;return}if(d!==x||l!==f||h!==m||u!==v){let p=1-a,c=l*f+h*m+u*v+d*x,y=c>=0?1:-1,b=1-c*c;if(b>Number.EPSILON){let P=Math.sqrt(b),E=Math.atan2(P,c*y);p=Math.sin(p*E)/P,a=Math.sin(a*E)/P}let S=a*y;if(l=l*p+f*S,h=h*p+m*S,u=u*p+v*S,d=d*p+x*S,p===1-a){let P=1/Math.sqrt(l*l+h*h+u*u+d*d);l*=P,h*=P,u*=P,d*=P}}e[t]=l,e[t+1]=h,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o],f=r[o+1],m=r[o+2],v=r[o+3];return e[t]=a*v+u*d+l*m-h*f,e[t+1]=l*v+u*f+h*d-a*m,e[t+2]=h*v+u*m+a*f-l*d,e[t+3]=u*v-a*d-l*f-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,h=a(n/2),u=a(s/2),d=a(r/2),f=l(n/2),m=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=f*u*d+h*m*v,this._y=h*m*d-f*u*v,this._z=h*u*v+f*m*d,this._w=h*u*d-f*m*v;break;case"YXZ":this._x=f*u*d+h*m*v,this._y=h*m*d-f*u*v,this._z=h*u*v-f*m*d,this._w=h*u*d+f*m*v;break;case"ZXY":this._x=f*u*d-h*m*v,this._y=h*m*d+f*u*v,this._z=h*u*v+f*m*d,this._w=h*u*d-f*m*v;break;case"ZYX":this._x=f*u*d-h*m*v,this._y=h*m*d+f*u*v,this._z=h*u*v-f*m*d,this._w=h*u*d+f*m*v;break;case"YZX":this._x=f*u*d+h*m*v,this._y=h*m*d+f*u*v,this._z=h*u*v-f*m*d,this._w=h*u*d-f*m*v;break;case"XZY":this._x=f*u*d-h*m*v,this._y=h*m*d-f*u*v,this._z=h*u*v+f*m*d,this._w=h*u*d+f*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],h=t[2],u=t[6],d=t[10],f=n+a+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-h)*m,this._z=(o-s)*m}else if(n>a&&n>d){let m=2*Math.sqrt(1+n-a-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+h)/m}else if(a>d){let m=2*Math.sqrt(1+a-n-d);this._w=(r-h)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+h)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,h=t._z,u=t._w;return this._x=n*u+o*a+s*h-r*l,this._y=s*u+o*l+r*a-n*h,this._z=r*u+o*h+n*l-s*a,this._w=o*u-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let h=Math.sqrt(l),u=Math.atan2(h,a),d=Math.sin((1-t)*u)/h,f=Math.sin(t*u)/h;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,h=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*h+o*d-a*u,this.y=n+l*u+a*h-r*d,this.z=s+l*d+r*u-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dl.copy(this).projectOnVector(e),this.sub(dl)}reflect(e){return this.sub(dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dl=new z,Vc=new fi,rt=class i{constructor(e,t,n,s,r,o,a,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,h)}set(e,t,n,s,r,o,a,l,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],u=n[4],d=n[7],f=n[2],m=n[5],v=n[8],x=s[0],p=s[3],c=s[6],y=s[1],b=s[4],S=s[7],P=s[2],E=s[5],I=s[8];return r[0]=o*x+a*y+l*P,r[3]=o*p+a*b+l*E,r[6]=o*c+a*S+l*I,r[1]=h*x+u*y+d*P,r[4]=h*p+u*b+d*E,r[7]=h*c+u*S+d*I,r[2]=f*x+m*y+v*P,r[5]=f*p+m*b+v*E,r[8]=f*c+m*S+v*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],u=e[8];return t*o*u-t*a*h-n*r*u+n*a*l+s*r*h-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],u=e[8],d=u*o-a*h,f=a*l-u*r,m=h*r-o*l,v=t*d+n*f+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return e[0]=d*x,e[1]=(s*h-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=m*x,e[7]=(n*l-h*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+e,-s*h,s*l,-s*(-h*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(fl.makeScale(e,t)),this}rotate(e){return this.premultiply(fl.makeRotation(-e)),this}translate(e,t){return this.premultiply(fl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fl=new rt;Hc={};Gc=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wc=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);mt=Rd();Ro=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fs===void 0&&(fs=lr("canvas")),fs.width=e.width,fs.height=e.height;let s=fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=li(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(li(t[n]/255)*255):t[n]=li(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Id=0,Rs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Dr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pl(s[o].image)):r.push(pl(s[o]))}else r=pl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};Pd=0,ml=new z,en=class i extends di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Pi,s=Pi,r=Kt,o=An,a=un,l=Kn,h=i.DEFAULT_ANISOTROPY,u=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Dr(),this.name="",this.source=new Rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ml).x}get height(){return this.source.getSize(ml).y}get depth(){return this.source.getSize(ml).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ql)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Di:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case Eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Di:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case Eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=ql;en.DEFAULT_ANISOTROPY=1;bt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,h=l[0],u=l[4],d=l[8],f=l[1],m=l[5],v=l[9],x=l[2],p=l[6],c=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(v-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(v+p)<.1&&Math.abs(h+m+c-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(h+1)/2,S=(m+1)/2,P=(c+1)/2,E=(u+f)/4,I=(d+x)/4,N=(v+p)/4;return b>S&&b>P?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=E/n,r=I/n):S>P?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=N/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=I/r,s=N/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-v)*(p-v)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-v)/y,this.y=(d-x)/y,this.z=(f-u)/y,this.w=Math.acos((h+m+c-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Io=class extends di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new en(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Rs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends Io{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cr=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Po=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jn=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),no.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(e.matrixWorld),this.union(no)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(js),io.subVectors(this.max,js),ps.subVectors(e.a,js),ms.subVectors(e.b,js),gs.subVectors(e.c,js),wi.subVectors(ms,ps),Ti.subVectors(gs,ms),Gi.subVectors(ps,gs);let t=[0,-wi.z,wi.y,0,-Ti.z,Ti.y,0,-Gi.z,Gi.y,wi.z,0,-wi.x,Ti.z,0,-Ti.x,Gi.z,0,-Gi.x,-wi.y,wi.x,0,-Ti.y,Ti.x,0,-Gi.y,Gi.x,0];return!gl(t,ps,ms,gs,io)||(t=[1,0,0,0,1,0,0,0,1],!gl(t,ps,ms,gs,io))?!1:(so.crossVectors(wi,Ti),t=[so.x,so.y,so.z],gl(t,ps,ms,gs,io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ni=[new z,new z,new z,new z,new z,new z,new z,new z],Bn=new z,no=new Jn,ps=new z,ms=new z,gs=new z,wi=new z,Ti=new z,Gi=new z,js=new z,io=new z,so=new z,Wi=new z;Ld=new Jn,er=new z,xl=new z,Hn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ld.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;er.subVectors(e,this.center);let t=er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(er.copy(e.center).add(xl)),this.expandByPoint(er.copy(e.center).sub(xl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ii=new z,vl=new z,ro=new z,Ei=new z,_l=new z,oo=new z,yl=new z,hr=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vl.copy(e).add(t).multiplyScalar(.5),ro.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(vl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ro),a=Ei.dot(this.direction),l=-Ei.dot(ro),h=Ei.lengthSq(),u=Math.abs(1-o*o),d,f,m,v;if(u>0)if(d=o*l-a,f=o*a-l,v=r*u,d>=0)if(f>=-v)if(f<=v){let x=1/u;d*=x,f*=x,m=d*(d+o*f+2*a)+f*(o*d+f+2*l)+h}else f=r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+h;else f=-r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+h;else f<=-v?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+h):f<=v?(d=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+h):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+h);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(vl).addScaledVector(ro,f),m}intersectSphere(e,t){ii.subVectors(e.center,this.origin);let n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return h>=0?(n=(e.min.x-f.x)*h,s=(e.max.x-f.x)*h):(n=(e.max.x-f.x)*h,s=(e.min.x-f.x)*h),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,s,r){_l.subVectors(t,e),oo.subVectors(n,e),yl.crossVectors(_l,oo);let o=this.direction.dot(yl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ei.subVectors(this.origin,e);let l=a*this.direction.dot(oo.crossVectors(Ei,oo));if(l<0)return null;let h=a*this.direction.dot(_l.cross(Ei));if(h<0||l+h>o)return null;let u=-a*Ei.dot(yl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class i{constructor(e,t,n,s,r,o,a,l,h,u,d,f,m,v,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,h,u,d,f,m,v,x,p)}set(e,t,n,s,r,o,a,l,h,u,d,f,m,v,x,p){let c=this.elements;return c[0]=e,c[4]=t,c[8]=n,c[12]=s,c[1]=r,c[5]=o,c[9]=a,c[13]=l,c[2]=h,c[6]=u,c[10]=d,c[14]=f,c[3]=m,c[7]=v,c[11]=x,c[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/xs.setFromMatrixColumn(e,0).length(),r=1/xs.setFromMatrixColumn(e,1).length(),o=1/xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*u,m=o*d,v=a*u,x=a*d;t[0]=l*u,t[4]=-l*d,t[8]=h,t[1]=m+v*h,t[5]=f-x*h,t[9]=-a*l,t[2]=x-f*h,t[6]=v+m*h,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,m=l*d,v=h*u,x=h*d;t[0]=f+x*a,t[4]=v*a-m,t[8]=o*h,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=m*a-v,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,m=l*d,v=h*u,x=h*d;t[0]=f-x*a,t[4]=-o*d,t[8]=v+m*a,t[1]=m+v*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*h,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,m=o*d,v=a*u,x=a*d;t[0]=l*u,t[4]=v*h-m,t[8]=f*h+x,t[1]=l*d,t[5]=x*h+f,t[9]=m*h-v,t[2]=-h,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,m=o*h,v=a*l,x=a*h;t[0]=l*u,t[4]=x-f*d,t[8]=v*d+m,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-h*u,t[6]=m*d+v,t[10]=f-x*d}else if(e.order==="XZY"){let f=o*l,m=o*h,v=a*l,x=a*h;t[0]=l*u,t[4]=-d,t[8]=h*u,t[1]=f*d+x,t[5]=o*u,t[9]=m*d-v,t[2]=v*d-m,t[6]=a*u,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dd,e,Ud)}lookAt(e,t,n){let s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ai.crossVectors(n,Sn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ai.crossVectors(n,Sn)),Ai.normalize(),ao.crossVectors(Sn,Ai),s[0]=Ai.x,s[4]=ao.x,s[8]=Sn.x,s[1]=Ai.y,s[5]=ao.y,s[9]=Sn.y,s[2]=Ai.z,s[6]=ao.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],u=n[1],d=n[5],f=n[9],m=n[13],v=n[2],x=n[6],p=n[10],c=n[14],y=n[3],b=n[7],S=n[11],P=n[15],E=s[0],I=s[4],N=s[8],w=s[12],T=s[1],L=s[5],G=s[9],W=s[13],X=s[2],K=s[6],H=s[10],de=s[14],$=s[3],le=s[7],ve=s[11],Se=s[15];return r[0]=o*E+a*T+l*X+h*$,r[4]=o*I+a*L+l*K+h*le,r[8]=o*N+a*G+l*H+h*ve,r[12]=o*w+a*W+l*de+h*Se,r[1]=u*E+d*T+f*X+m*$,r[5]=u*I+d*L+f*K+m*le,r[9]=u*N+d*G+f*H+m*ve,r[13]=u*w+d*W+f*de+m*Se,r[2]=v*E+x*T+p*X+c*$,r[6]=v*I+x*L+p*K+c*le,r[10]=v*N+x*G+p*H+c*ve,r[14]=v*w+x*W+p*de+c*Se,r[3]=y*E+b*T+S*X+P*$,r[7]=y*I+b*L+S*K+P*le,r[11]=y*N+b*G+S*H+P*ve,r[15]=y*w+b*W+S*de+P*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],h=e[13],u=e[2],d=e[6],f=e[10],m=e[14],v=e[3],x=e[7],p=e[11],c=e[15];return v*(+r*l*d-s*h*d-r*a*f+n*h*f+s*a*m-n*l*m)+x*(+t*l*m-t*h*f+r*o*f-s*o*m+s*h*u-r*l*u)+p*(+t*h*d-t*a*m-r*o*d+n*o*m+r*a*u-n*h*u)+c*(-s*a*u-t*l*d+t*a*f+s*o*d-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],u=e[8],d=e[9],f=e[10],m=e[11],v=e[12],x=e[13],p=e[14],c=e[15],y=d*p*h-x*f*h+x*l*m-a*p*m-d*l*c+a*f*c,b=v*f*h-u*p*h-v*l*m+o*p*m+u*l*c-o*f*c,S=u*x*h-v*d*h+v*a*m-o*x*m-u*a*c+o*d*c,P=v*d*l-u*x*l-v*a*f+o*x*f+u*a*p-o*d*p,E=t*y+n*b+s*S+r*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/E;return e[0]=y*I,e[1]=(x*f*r-d*p*r-x*s*m+n*p*m+d*s*c-n*f*c)*I,e[2]=(a*p*r-x*l*r+x*s*h-n*p*h-a*s*c+n*l*c)*I,e[3]=(d*l*r-a*f*r-d*s*h+n*f*h+a*s*m-n*l*m)*I,e[4]=b*I,e[5]=(u*p*r-v*f*r+v*s*m-t*p*m-u*s*c+t*f*c)*I,e[6]=(v*l*r-o*p*r-v*s*h+t*p*h+o*s*c-t*l*c)*I,e[7]=(o*f*r-u*l*r+u*s*h-t*f*h-o*s*m+t*l*m)*I,e[8]=S*I,e[9]=(v*d*r-u*x*r-v*n*m+t*x*m+u*n*c-t*d*c)*I,e[10]=(o*x*r-v*a*r+v*n*h-t*x*h-o*n*c+t*a*c)*I,e[11]=(u*a*r-o*d*r-u*n*h+t*d*h+o*n*m-t*a*m)*I,e[12]=P*I,e[13]=(u*x*s-v*d*s+v*n*f-t*x*f-u*n*p+t*d*p)*I,e[14]=(v*a*s-o*x*s-v*n*l+t*x*l+o*n*p-t*a*p)*I,e[15]=(o*d*s-u*a*s+u*n*l-t*d*l-o*n*f+t*a*f)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,h=r*o,u=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,u*a+n,u*l-s*o,0,h*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,h=r+r,u=o+o,d=a+a,f=r*h,m=r*u,v=r*d,x=o*u,p=o*d,c=a*d,y=l*h,b=l*u,S=l*d,P=n.x,E=n.y,I=n.z;return s[0]=(1-(x+c))*P,s[1]=(m+S)*P,s[2]=(v-b)*P,s[3]=0,s[4]=(m-S)*E,s[5]=(1-(f+c))*E,s[6]=(p+y)*E,s[7]=0,s[8]=(v+b)*I,s[9]=(p-y)*I,s[10]=(1-(f+x))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=xs.set(s[0],s[1],s[2]).length(),o=xs.set(s[4],s[5],s[6]).length(),a=xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],zn.copy(this);let h=1/r,u=1/o,d=1/a;return zn.elements[0]*=h,zn.elements[1]*=h,zn.elements[2]*=h,zn.elements[4]*=u,zn.elements[5]*=u,zn.elements[6]*=u,zn.elements[8]*=d,zn.elements[9]*=d,zn.elements[10]*=d,t.setFromRotationMatrix(zn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Vn,l=!1){let h=this.elements,u=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),m=(n+s)/(n-s),v,x;if(l)v=r/(o-r),x=o*r/(o-r);else if(a===Vn)v=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ar)v=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=u,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=d,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=v,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Vn,l=!1){let h=this.elements,u=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),m=-(n+s)/(n-s),v,x;if(l)v=1/(o-r),x=o/(o-r);else if(a===Vn)v=-2/(o-r),x=-(o+r)/(o-r);else if(a===ar)v=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=u,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=d,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=v,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xs=new z,zn=new St,Dd=new z(0,0,0),Ud=new z(1,1,1),Ai=new z,ao=new z,Sn=new z,Xc=new St,qc=new fi,Un=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],u=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qc.setFromEuler(this),this.setFromQuaternion(qc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nd=0,Yc=new z,vs=new fi,si=new St,lo=new z,tr=new z,Fd=new z,Od=new fi,Zc=new z(1,0,0),Jc=new z(0,1,0),$c=new z(0,0,1),Kc={type:"added"},Bd={type:"removed"},_s={type:"childadded",child:null},Ml={type:"childremoved",child:null},Tn=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Un,n=new fi,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new rt}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(Zc,e)}rotateY(e){return this.rotateOnAxis(Jc,e)}rotateZ(e){return this.rotateOnAxis($c,e)}translateOnAxis(e,t){return Yc.copy(e).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zc,e)}translateY(e){return this.translateOnAxis(Jc,e)}translateZ(e){return this.translateOnAxis($c,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?lo.copy(e):lo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(tr,lo,this.up):si.lookAt(lo,tr,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(si),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kc),_s.child=e,this.dispatchEvent(_s),_s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bd),Ml.child=e,this.dispatchEvent(Ml),Ml.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kc),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,e,Fd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,Od,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let d=l[h];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),h=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),m=o(e.animations),v=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let l=[];for(let h in a){let u=a[h];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Tn.DEFAULT_UP=new z(0,1,0);Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;kn=new z,ri=new z,Sl=new z,oi=new z,ys=new z,Ms=new z,Qc=new z,bl=new z,wl=new z,Tl=new z,El=new bt,Al=new bt,Cl=new bt,Ii=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),kn.subVectors(e,t),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){kn.subVectors(s,t),ri.subVectors(n,t),Sl.subVectors(e,t);let o=kn.dot(kn),a=kn.dot(ri),l=kn.dot(Sl),h=ri.dot(ri),u=ri.dot(Sl),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(h*l-a*u)*f,v=(o*u-a*l)*f;return r.set(1-m-v,v,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(o,oi.y),l.addScaledVector(a,oi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return El.setScalar(0),Al.setScalar(0),Cl.setScalar(0),El.fromBufferAttribute(e,t),Al.fromBufferAttribute(e,n),Cl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(El,r.x),o.addScaledVector(Al,r.y),o.addScaledVector(Cl,r.z),o}static isFrontFacing(e,t,n,s){return kn.subVectors(n,t),ri.subVectors(e,t),kn.cross(ri).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),kn.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ys.subVectors(s,n),Ms.subVectors(r,n),bl.subVectors(e,n);let l=ys.dot(bl),h=Ms.dot(bl);if(l<=0&&h<=0)return t.copy(n);wl.subVectors(e,s);let u=ys.dot(wl),d=Ms.dot(wl);if(u>=0&&d<=u)return t.copy(s);let f=l*d-u*h;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(ys,o);Tl.subVectors(e,r);let m=ys.dot(Tl),v=Ms.dot(Tl);if(v>=0&&m<=v)return t.copy(r);let x=m*h-l*v;if(x<=0&&h>=0&&v<=0)return a=h/(h-v),t.copy(n).addScaledVector(Ms,a);let p=u*v-m*d;if(p<=0&&d-u>=0&&m-v>=0)return Qc.subVectors(r,s),a=(d-u)/(d-u+(m-v)),t.copy(s).addScaledVector(Qc,a);let c=1/(p+x+f);return o=x*c,a=f*c,t.copy(n).addScaledVector(ys,o).addScaledVector(Ms,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},co={h:0,s:0,l:0};xt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=Cd(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Rl(o,r,e+1/3),this.g=Rl(o,r,e),this.b=Rl(o,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=gn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){let n=$h[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return mt.workingToColorSpace(ln.copy(this),e),Math.round(pt(ln.r*255,0,255))*65536+Math.round(pt(ln.g*255,0,255))*256+Math.round(pt(ln.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(ln.copy(this),t);let n=ln.r,s=ln.g,r=ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,u=(a+o)/2;if(a===o)l=0,h=0;else{let d=o-a;switch(h=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=h,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=gn){mt.workingToColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,s=ln.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(co);let n=ul(Ci.h,co.h,t),s=ul(Ci.s,co.s,t),r=ul(Ci.l,co.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new xt;xt.NAMES=$h;zd=0,Ui=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Dr(),this.name="",this.type="Material",this.blending=Ji,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=To,this.blendDst=As,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==To&&(n.blendSrc=this.blendSrc),this.blendDst!==As&&(n.blendDst=this.blendDst),this.blendEquation!==Li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},dr=class extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ai=kd();fr=class{static toHalfFloat(e){return Vd(e)}static fromHalfFloat(e){return Hd(e)}},Vt=new z,ho=new ut,Gd=0,hn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ol,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.applyMatrix3(e),this.setXY(t,ho.x,ho.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qs(t,this.array)),t}setX(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qs(t,this.array)),t}setY(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qs(t,this.array)),t}setW(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),n=vn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),n=vn(n,this.array),s=vn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),n=vn(n,this.array),s=vn(s,this.array),r=vn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ol&&(e.usage=this.usage),e}},pr=class extends hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},mr=class extends hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Wt=class extends hn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Wd=0,Dn=new St,Il=new Tn,Ss=new z,bn=new Jn,nr=new Jn,$t=new z,Xt=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ec(e)?mr:pr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return Il.lookAt(e),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];nr.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(bn.min,nr.min),bn.expandByPoint($t),$t.addVectors(bn.max,nr.max),bn.expandByPoint($t)):(bn.expandByPoint(nr.min),bn.expandByPoint(nr.max))}bn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($t));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)$t.fromBufferAttribute(a,h),l&&(Ss.fromBufferAttribute(e,h),$t.add(Ss)),s=Math.max(s,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<n.count;N++)a[N]=new z,l[N]=new z;let h=new z,u=new z,d=new z,f=new ut,m=new ut,v=new ut,x=new z,p=new z;function c(N,w,T){h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,w),d.fromBufferAttribute(n,T),f.fromBufferAttribute(r,N),m.fromBufferAttribute(r,w),v.fromBufferAttribute(r,T),u.sub(h),d.sub(h),m.sub(f),v.sub(f);let L=1/(m.x*v.y-v.x*m.y);isFinite(L)&&(x.copy(u).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(L),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(L),a[N].add(x),a[w].add(x),a[T].add(x),l[N].add(p),l[w].add(p),l[T].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let N=0,w=y.length;N<w;++N){let T=y[N],L=T.start,G=T.count;for(let W=L,X=L+G;W<X;W+=3)c(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let b=new z,S=new z,P=new z,E=new z;function I(N){P.fromBufferAttribute(s,N),E.copy(P);let w=a[N];b.copy(w),b.sub(P.multiplyScalar(P.dot(w))).normalize(),S.crossVectors(E,w);let L=S.dot(l[N])<0?-1:1;o.setXYZW(N,b.x,b.y,b.z,L)}for(let N=0,w=y.length;N<w;++N){let T=y[N],L=T.start,G=T.count;for(let W=L,X=L+G;W<X;W+=3)I(e.getX(W+0)),I(e.getX(W+1)),I(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,h=new z,u=new z,d=new z;if(e)for(let f=0,m=e.count;f<m;f+=3){let v=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,p),a.add(u),l.add(u),h.add(u),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(a,l){let h=a.array,u=a.itemSize,d=a.normalized,f=new h.constructor(l.length*u),m=0,v=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*u;for(let c=0;c<u;c++)f[v++]=h[m++]}return new hn(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=e(l,n);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let u=0,d=h.length;u<d;u++){let f=h[u],m=e(f,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let d=0,f=h.length;d<f;d++){let m=h[d];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(t))}let r=e.morphAttributes;for(let h in r){let u=[],d=r[h];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,u=o.length;h<u;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jc=new St,Xi=new hr,uo=new Hn,eh=new z,fo=new z,po=new z,mo=new z,Pl=new z,go=new z,th=new z,xo=new z,qt=class extends Tn{constructor(e=new Xt,t=new dr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){go.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let u=a[l],d=r[l];u!==0&&(Pl.fromBufferAttribute(d,e),o?go.addScaledVector(Pl,u):go.addScaledVector(Pl.sub(t),u))}t.add(go)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(uo.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(uo,eh)===null||Xi.origin.distanceToSquared(eh)>(e.far-e.near)**2))&&(jc.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(jc),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,x=f.length;v<x;v++){let p=f[v],c=o[p.materialIndex],y=Math.max(p.start,m.start),b=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let S=y,P=b;S<P;S+=3){let E=a.getX(S),I=a.getX(S+1),N=a.getX(S+2);s=vo(this,c,e,n,h,u,d,E,I,N),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=v,c=x;p<c;p+=3){let y=a.getX(p),b=a.getX(p+1),S=a.getX(p+2);s=vo(this,o,e,n,h,u,d,y,b,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,x=f.length;v<x;v++){let p=f[v],c=o[p.materialIndex],y=Math.max(p.start,m.start),b=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let S=y,P=b;S<P;S+=3){let E=S,I=S+1,N=S+2;s=vo(this,c,e,n,h,u,d,E,I,N),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=v,c=x;p<c;p+=3){let y=p,b=p+1,S=p+2;s=vo(this,o,e,n,h,u,d,y,b,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};Is=class i extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],u=[],d=[],f=0,m=0;v("z","y","x",-1,-1,n,t,e,o,r,0),v("z","y","x",1,-1,n,t,-e,o,r,1),v("x","z","y",1,1,e,n,t,s,o,2),v("x","z","y",1,-1,e,n,-t,s,o,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Wt(h,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(d,2));function v(x,p,c,y,b,S,P,E,I,N,w){let T=S/I,L=P/N,G=S/2,W=P/2,X=E/2,K=I+1,H=N+1,de=0,$=0,le=new z;for(let ve=0;ve<H;ve++){let Se=ve*L-W;for(let We=0;We<K;We++){let et=We*T-G;le[x]=et*y,le[p]=Se*b,le[c]=X,h.push(le.x,le.y,le.z),le[x]=0,le[p]=0,le[c]=E>0?1:-1,u.push(le.x,le.y,le.z),d.push(We/I),d.push(1-ve/N),de+=1}}for(let ve=0;ve<N;ve++)for(let Se=0;Se<I;Se++){let We=f+Se+K*ve,et=f+Se+K*(ve+1),ft=f+(Se+1)+K*(ve+1),J=f+(Se+1)+K*ve;l.push(We,et,J),l.push(et,ft,J),$+=6}a.addGroup(m,$,w),m+=$,f+=de}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Kh={clone:ss,merge:dn},Yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yd,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=qd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ki=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ri=new z,nh=new ut,ih=new ut,cn=class extends Ki{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Co*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Co*2*Math.atan(Math.tan(hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,nh,ih),t.subVectors(ih,nh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bs=-90,ws=1,Lo=class extends Tn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(bs,ws,e,t);s.layers=this.layers,this.add(s);let r=new cn(bs,ws,e,t);r.layers=this.layers,this.add(r);let o=new cn(bs,ws,e,t);o.layers=this.layers,this.add(o);let a=new cn(bs,ws,e,t);a.layers=this.layers,this.add(a);let l=new cn(bs,ws,e,t);l.layers=this.layers,this.add(l);let h=new cn(bs,ws,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let h of t)this.remove(h);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,h),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,f,m),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},gr=class extends en{constructor(e=[],t=ns,n,s,r,o,a,l,h,u){super(e,t,n,s,r,o,a,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Do=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new gr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Is(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:pi});r.uniforms.tEquirect.value=t;let o=new qt(s,r),a=t.minFilter;return t.minFilter===An&&(t.minFilter=Kt),new Lo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Zi=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jd={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),c=this._getHandJoint(h,x);p!==null&&(c.matrix.fromArray(p.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=p.radius),c.visible=p!==null}let u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,v=.005;h.inputState.pinching&&f>m+v?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=m-v&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qi=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ni=class extends en{constructor(e=null,t=1,n=1,s,r,o,a,l,h=_n,u=_n,d,f){super(null,o,a,l,h,u,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ji=class extends hn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ts=new St,sh=new St,_o=[],rh=new Jn,$d=new St,ir=new qt,sr=new Hn,xr=class extends qt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$d)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),rh.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union(rh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),sr.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(sr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ir.geometry=this.geometry,ir.material=this.material,ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sr.copy(this.boundingSphere),sr.applyMatrix4(n),e.ray.intersectsSphere(sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),sh.multiplyMatrices(n,Ts),ir.matrixWorld=sh,ir.raycast(e,_o);for(let o=0,a=_o.length;o<a;o++){let l=_o[o];l.instanceId=r,l.object=this,t.push(l)}_o.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ni(new Float32Array(s*this.count),s,this.count,la,Cn));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ll=new z,Kd=new z,Qd=new rt,Zn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ll.subVectors(n,t).cross(Kd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ll),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qd.getNormalMatrix(e),s=this.coplanarPoint(Ll).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new Hn,jd=new ut(.5,.5),yo=new z,es=class{constructor(e=new Zn,t=new Zn,n=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],h=r[3],u=r[4],d=r[5],f=r[6],m=r[7],v=r[8],x=r[9],p=r[10],c=r[11],y=r[12],b=r[13],S=r[14],P=r[15];if(s[0].setComponents(h-o,m-u,c-v,P-y).normalize(),s[1].setComponents(h+o,m+u,c+v,P+y).normalize(),s[2].setComponents(h+a,m+d,c+x,P+b).normalize(),s[3].setComponents(h-a,m-d,c-x,P-b).normalize(),n)s[4].setComponents(l,f,p,S).normalize(),s[5].setComponents(h-l,m-f,c-p,P-S).normalize();else if(s[4].setComponents(h-l,m-f,c-p,P-S).normalize(),t===Vn)s[5].setComponents(h+l,m+f,c+p,P+S).normalize();else if(t===ar)s[5].setComponents(l,f,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);let t=jd.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(yo.x=s.normal.x>0?e.max.x:e.min.x,yo.y=s.normal.y>0?e.max.y:e.min.y,yo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uo=class extends Ui{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},oh=new St,Bl=new hr,Mo=new Hn,So=new z,vr=class extends Tn{constructor(e=new Xt,t=new Uo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(s),Mo.radius+=r,e.ray.intersectsSphere(Mo)===!1)return;oh.copy(s).invert(),Bl.copy(e.ray).applyMatrix4(oh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=f,x=m;v<x;v++){let p=h.getX(v);So.fromBufferAttribute(d,p),ah(So,p,l,s,e,t,this)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let v=f,x=m;v<x;v++)So.fromBufferAttribute(d,v),ah(So,v,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};_r=class extends en{constructor(e,t,n,s,r,o,a,l,h){super(e,t,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fi=class extends en{constructor(e,t,n=Gn,s,r,o,a=_n,l=_n,h,u=Cs,d=1){if(u!==Cs&&u!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,o,a,l,u,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ls=class i extends Xt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],f=[],m=[],v=0,x=[],p=n/2,c=0;y(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Wt(d,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(m,2));function y(){let S=new z,P=new z,E=0,I=(t-e)/n;for(let N=0;N<=r;N++){let w=[],T=N/r,L=T*(t-e)+e;for(let G=0;G<=s;G++){let W=G/s,X=W*l+a,K=Math.sin(X),H=Math.cos(X);P.x=L*K,P.y=-T*n+p,P.z=L*H,d.push(P.x,P.y,P.z),S.set(K,I,H).normalize(),f.push(S.x,S.y,S.z),m.push(W,1-T),w.push(v++)}x.push(w)}for(let N=0;N<s;N++)for(let w=0;w<r;w++){let T=x[w][N],L=x[w+1][N],G=x[w+1][N+1],W=x[w][N+1];(e>0||w!==0)&&(u.push(T,L,W),E+=3),(t>0||w!==r-1)&&(u.push(L,G,W),E+=3)}h.addGroup(c,E,0),c+=E}function b(S){let P=v,E=new ut,I=new z,N=0,w=S===!0?e:t,T=S===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,p*T,0),f.push(0,T,0),m.push(.5,.5),v++;let L=v;for(let G=0;G<=s;G++){let X=G/s*l+a,K=Math.cos(X),H=Math.sin(X);I.x=w*H,I.y=p*T,I.z=w*K,d.push(I.x,I.y,I.z),f.push(0,T,0),E.x=K*.5+.5,E.y=H*.5*T+.5,m.push(E.x,E.y),v++}for(let G=0;G<s;G++){let W=P+G,X=L+G;S===!0?u.push(X,X+1,W):u.push(X+1,X,W),N+=3}h.addGroup(c,N,S===!0?1:2),c+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yr=class i extends Xt{constructor(e=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=pt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],h=[],u=1/t,d=new z,f=new ut,m=new z,v=new z,x=new z,p=0,c=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,c=e[y+1].y-e[y].y,m.x=c*1,m.y=-p,m.z=c*0,x.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:p=e[y+1].x-e[y].x,c=e[y+1].y-e[y].y,m.x=c*1,m.y=-p,m.z=c*0,v.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),l.push(m.x,m.y,m.z),x.copy(v)}for(let y=0;y<=t;y++){let b=n+y*u*s,S=Math.sin(b),P=Math.cos(b);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*S,d.y=e[E].y,d.z=e[E].x*P,o.push(d.x,d.y,d.z),f.x=y/t,f.y=E/(e.length-1),a.push(f.x,f.y);let I=l[3*E+0]*S,N=l[3*E+1],w=l[3*E+0]*P;h.push(I,N,w)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){let S=b+y*e.length,P=S,E=S+e.length,I=S+e.length+1,N=S+1;r.push(P,E,N),r.push(I,N,E)}this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("uv",new Wt(a,2)),this.setAttribute("normal",new Wt(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Mr=class i extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),h=a+1,u=l+1,d=e/a,f=t/l,m=[],v=[],x=[],p=[];for(let c=0;c<u;c++){let y=c*f-o;for(let b=0;b<h;b++){let S=b*d-r;v.push(S,-y,0),x.push(0,0,1),p.push(b/a),p.push(1-c/l)}}for(let c=0;c<l;c++)for(let y=0;y<a;y++){let b=y+h*c,S=y+h*(c+1),P=y+1+h*(c+1),E=y+1+h*c;m.push(b,S,E),m.push(S,P,E)}this.setIndex(m),this.setAttribute("position",new Wt(v,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Sr=class i extends Xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,u=[],d=new z,f=new z,m=[],v=[],x=[],p=[];for(let c=0;c<=n;c++){let y=[],b=c/n,S=0;c===0&&o===0?S=.5/t:c===n&&l===Math.PI&&(S=-.5/t);for(let P=0;P<=t;P++){let E=P/t;d.x=-e*Math.cos(s+E*r)*Math.sin(o+b*a),d.y=e*Math.cos(o+b*a),d.z=e*Math.sin(s+E*r)*Math.sin(o+b*a),v.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),p.push(E+S,1-b),y.push(h++)}u.push(y)}for(let c=0;c<n;c++)for(let y=0;y<t;y++){let b=u[c][y+1],S=u[c][y],P=u[c+1][y],E=u[c+1][y+1];(c!==0||o>0)&&m.push(b,S,E),(c!==n-1||l<Math.PI)&&m.push(S,P,E)}this.setIndex(m),this.setAttribute("position",new Wt(v,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ds=class extends Nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},No=class extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Oh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fo=class extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oo=class extends ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dl,endingEnd:Dl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ul:r=e,a=2*t-n;break;case Nl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ul:o=e,l=2*n-t;break;case Nl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let h=(n-t)*.5,u=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,v=(n-t)/(s-t),x=v*v,p=x*v,c=-f*p+2*f*x-f*v,y=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*v+1,b=(-1-m)*p+(1.5+m)*x+.5*v,S=m*p-m*x;for(let P=0;P!==a;++P)r[P]=c*o[u+P]+y*o[h+P]+b*o[l+P]+S*o[d+P];return r}},Bo=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,u=(n-t)/(s-t),d=1-u;for(let f=0;f!==a;++f)r[f]=o[h+f]*d+o[l+f]*u;return r}},zo=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},En=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bo(t,this.TimeBufferType),this.values=bo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bo(e.times,Array),values:bo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case rr:t=this.InterpolantFactoryMethodDiscrete;break;case Ao:t=this.InterpolantFactoryMethodLinear;break;case wo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return Ao;case this.InterpolantFactoryMethodSmooth:return wo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&ef(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=e[a],u=e[a+1];if(h!==u&&(a!==1||h!==e[0]))if(s)l=!0;else{let d=a*n,f=d-n,m=d+n;for(let v=0;v!==n;++v){let x=t[d+v];if(x!==t[f+v]||x!==t[m+v]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let m=0;m!==n;++m)t[f+m]=t[d+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)t[l+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Ao;Oi=class extends En{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=rr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;ko=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};ko.prototype.ValueTypeName="color";Vo=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};Vo.prototype.ValueTypeName="number";Ho=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),h=e*a;for(let u=h+a;h!==u;h+=4)fi.slerpFlat(r,0,o,h-a,o,h,l);return r}},br=class extends En{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}};br.prototype.ValueTypeName="quaternion";br.prototype.InterpolantFactoryMethodSmooth=void 0;Bi=class extends En{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=rr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;Go=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};Go.prototype.ValueTypeName="vector";Wo=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return h.push(u,d),this},this.removeHandler=function(u){let d=h.indexOf(u);return d!==-1&&h.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=h.length;d<f;d+=2){let m=h[d],v=h[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Qh=new Wo,Xo=class{constructor(e){this.manager=e!==void 0?e:Qh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Xo.DEFAULT_MATERIAL_NAME="__DEFAULT";Us=class extends Ki{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ns=class extends Xt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},qo=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},nc="\\[\\]\\.:\\/",tf=new RegExp("["+nc+"]","g"),ic="[^"+nc+"]",nf="[^"+nc.replace("\\.","")+"]",sf=/((?:WC+[\/:])*)/.source.replace("WC",ic),rf=/(WCOD+)?/.source.replace("WCOD",nf),of=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ic),af=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ic),lf=new RegExp("^"+sf+rf+of+af+"$"),cf=["material","materials","bones","map"],zl=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tf,"")}static parseTrackName(e){let t=lf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=zl;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];cx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179")});function Su(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function df(i){let e=new WeakMap;function t(a,l){let h=a.array,u=a.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,u),a.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,h){let u=l.array,d=l.updateRanges;if(i.bindBuffer(h,a),d.length===0)i.bufferSubData(h,0,u);else{d.sort((m,v)=>m.start-v.start);let f=0;for(let m=1;m<d.length;m++){let v=d[f],x=d[m];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++f,d[f]=x)}d.length=f+1;for(let m=0,v=d.length;m<v;m++){let x=d[m];i.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=e.get(a);if(h===void 0)e.set(a,t(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}function Ym(i,e,t,n,s,r,o){let a=new xt(0),l=r===!0?0:1,h,u,d=null,f=0,m=null;function v(b){let S=b.isScene===!0?b.background:null;return S&&S.isTexture&&(S=(b.backgroundBlurriness>0?t:e).get(S)),S}function x(b){let S=!1,P=v(b);P===null?c(a,l):P&&P.isColor&&(c(P,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(b,S){let P=v(S);P&&(P.isCubeTexture||P.mapping===wr)?(u===void 0&&(u=new qt(new Is(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:ss(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,I,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),rs.copy(S.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),u.material.uniforms.envMap.value=P,u.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(qm.makeRotationFromEuler(rs)),u.material.toneMapped=mt.getTransfer(P.colorSpace)!==Mt,(d!==P||f!==P.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=P,f=P.version,m=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):P&&P.isTexture&&(h===void 0&&(h=new qt(new Mr(2,2),new Nn({name:"BackgroundMaterial",uniforms:ss(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=P,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.toneMapped=mt.getTransfer(P.colorSpace)!==Mt,P.matrixAutoUpdate===!0&&P.updateMatrix(),h.material.uniforms.uvTransform.value.copy(P.matrix),(d!==P||f!==P.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=P,f=P.version,m=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null))}function c(b,S){b.getRGB(Ba,tc(i)),n.buffers.color.setClear(Ba.r,Ba.g,Ba.b,S,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,S=1){a.set(b),l=S,c(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,c(a,l)},render:x,addToRenderList:p,dispose:y}}function Zm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(T,L,G,W,X){let K=!1,H=d(W,G,L);r!==H&&(r=H,h(r.object)),K=m(T,W,G,X),K&&v(T,W,G,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,S(T,L,G,W),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function h(T){return i.bindVertexArray(T)}function u(T){return i.deleteVertexArray(T)}function d(T,L,G){let W=G.wireframe===!0,X=n[T.id];X===void 0&&(X={},n[T.id]=X);let K=X[L.id];K===void 0&&(K={},X[L.id]=K);let H=K[W];return H===void 0&&(H=f(l()),K[W]=H),H}function f(T){let L=[],G=[],W=[];for(let X=0;X<t;X++)L[X]=0,G[X]=0,W[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:G,attributeDivisors:W,object:T,attributes:{},index:null}}function m(T,L,G,W){let X=r.attributes,K=L.attributes,H=0,de=G.getAttributes();for(let $ in de)if(de[$].location>=0){let ve=X[$],Se=K[$];if(Se===void 0&&($==="instanceMatrix"&&T.instanceMatrix&&(Se=T.instanceMatrix),$==="instanceColor"&&T.instanceColor&&(Se=T.instanceColor)),ve===void 0||ve.attribute!==Se||Se&&ve.data!==Se.data)return!0;H++}return r.attributesNum!==H||r.index!==W}function v(T,L,G,W){let X={},K=L.attributes,H=0,de=G.getAttributes();for(let $ in de)if(de[$].location>=0){let ve=K[$];ve===void 0&&($==="instanceMatrix"&&T.instanceMatrix&&(ve=T.instanceMatrix),$==="instanceColor"&&T.instanceColor&&(ve=T.instanceColor));let Se={};Se.attribute=ve,ve&&ve.data&&(Se.data=ve.data),X[$]=Se,H++}r.attributes=X,r.attributesNum=H,r.index=W}function x(){let T=r.newAttributes;for(let L=0,G=T.length;L<G;L++)T[L]=0}function p(T){c(T,0)}function c(T,L){let G=r.newAttributes,W=r.enabledAttributes,X=r.attributeDivisors;G[T]=1,W[T]===0&&(i.enableVertexAttribArray(T),W[T]=1),X[T]!==L&&(i.vertexAttribDivisor(T,L),X[T]=L)}function y(){let T=r.newAttributes,L=r.enabledAttributes;for(let G=0,W=L.length;G<W;G++)L[G]!==T[G]&&(i.disableVertexAttribArray(G),L[G]=0)}function b(T,L,G,W,X,K,H){H===!0?i.vertexAttribIPointer(T,L,G,X,K):i.vertexAttribPointer(T,L,G,W,X,K)}function S(T,L,G,W){x();let X=W.attributes,K=G.getAttributes(),H=L.defaultAttributeValues;for(let de in K){let $=K[de];if($.location>=0){let le=X[de];if(le===void 0&&(de==="instanceMatrix"&&T.instanceMatrix&&(le=T.instanceMatrix),de==="instanceColor"&&T.instanceColor&&(le=T.instanceColor)),le!==void 0){let ve=le.normalized,Se=le.itemSize,We=e.get(le);if(We===void 0)continue;let et=We.buffer,ft=We.type,J=We.bytesPerElement,se=ft===i.INT||ft===i.UNSIGNED_INT||le.gpuType===ra;if(le.isInterleavedBufferAttribute){let re=le.data,Ue=re.stride,Ae=le.offset;if(re.isInstancedInterleavedBuffer){for(let ze=0;ze<$.locationSize;ze++)c($.location+ze,re.meshPerAttribute);T.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ze=0;ze<$.locationSize;ze++)p($.location+ze);i.bindBuffer(i.ARRAY_BUFFER,et);for(let ze=0;ze<$.locationSize;ze++)b($.location+ze,Se/$.locationSize,ft,ve,Ue*J,(Ae+Se/$.locationSize*ze)*J,se)}else{if(le.isInstancedBufferAttribute){for(let re=0;re<$.locationSize;re++)c($.location+re,le.meshPerAttribute);T.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let re=0;re<$.locationSize;re++)p($.location+re);i.bindBuffer(i.ARRAY_BUFFER,et);for(let re=0;re<$.locationSize;re++)b($.location+re,Se/$.locationSize,ft,ve,Se*J,Se/$.locationSize*re*J,se)}}else if(H!==void 0){let ve=H[de];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv($.location,ve);break;case 3:i.vertexAttrib3fv($.location,ve);break;case 4:i.vertexAttrib4fv($.location,ve);break;default:i.vertexAttrib1fv($.location,ve)}}}}y()}function P(){N();for(let T in n){let L=n[T];for(let G in L){let W=L[G];for(let X in W)u(W[X].object),delete W[X];delete L[G]}delete n[T]}}function E(T){if(n[T.id]===void 0)return;let L=n[T.id];for(let G in L){let W=L[G];for(let X in W)u(W[X].object),delete W[X];delete L[G]}delete n[T.id]}function I(T){for(let L in n){let G=n[L];if(G[T.id]===void 0)continue;let W=G[T.id];for(let X in W)u(W[X].object),delete W[X];delete G[T.id]}}function N(){w(),o=!0,r!==s&&(r=s,h(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function Jm(i,e,t){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),t.update(u,n,1)}function o(h,u,d){d!==0&&(i.drawArraysInstanced(n,h,u,d),t.update(u,n,d))}function a(h,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,d);let m=0;for(let v=0;v<d;v++)m+=u[v];t.update(m,n,1)}function l(h,u,d,f){if(d===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<h.length;v++)o(h[v],u[v],f[v]);else{m.multiDrawArraysInstancedWEBGL(n,h,0,u,0,f,0,d);let v=0;for(let x=0;x<d;x++)v+=u[x]*f[x];t.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function $m(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==un&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let N=I===Qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Kn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Cn&&!N)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",u=l(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),c=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=v>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:p,maxAttributes:c,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:S,vertexTextures:P,maxSamples:E}}function Km(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Zn,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,m){let v=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,c=i.get(d);if(!s||v===null||v.length===0||r&&!p)r?u(null):h();else{let y=r?0:n,b=y*4,S=c.clippingState||null;l.value=S,S=u(v,f,b,m);for(let P=0;P!==b;++P)S[P]=t[P];c.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,m,v){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,v!==!0||p===null){let c=m+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<c)&&(p=new Float32Array(c));for(let b=0,S=m;b!==x;++b,S+=4)o.copy(d[b]).applyMatrix4(y,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function Qm(i){let e=new WeakMap;function t(o,a){return a===na?o.mapping=ns:a===ia&&(o.mapping=is),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===na||a===ia)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new Do(l.height);return h.fromEquirectangularTexture(i,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function eg(i){let e=[],t=[],n=[],s=i,r=i-Vs+1+jh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Vs?l=jh[o-i+Vs-1]:o===0&&(l=0),n.push(l);let h=1/(a-2),u=-h,d=1+h,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,v=6,x=3,p=2,c=1,y=new Float32Array(x*v*m),b=new Float32Array(p*v*m),S=new Float32Array(c*v*m);for(let E=0;E<m;E++){let I=E%3*2/3-1,N=E>2?0:-1,w=[I,N,0,I+2/3,N,0,I+2/3,N+1,0,I,N,0,I+2/3,N+1,0,I,N+1,0];y.set(w,x*v*E),b.set(f,p*v*E);let T=[E,E,E,E,E,E];S.set(T,c*v*E)}let P=new Xt;P.setAttribute("position",new hn(y,x)),P.setAttribute("uv",new hn(b,p)),P.setAttribute("faceIndex",new hn(S,c)),e.push(P),s>Vs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function nu(i,e,t){let n=new wn(i,e,t);return n.texture.mapping=wr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function za(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function tg(i,e,t){let n=new Float32Array(ls),s=new z(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yc(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function iu(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yc(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function su(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function yc(){return`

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
	`}function ng(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,h=l===na||l===ia,u=l===ns||l===is;if(h||u){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Va(i)),d=h?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let m=a.image;return h&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new Va(i)),d=h?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,h=6;for(let u=0;u<h;u++)a[u]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ig(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&$i("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function sg(i,e,t,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let v in f.attributes)e.remove(f.attributes[v]);f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(d){let f=d.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER)}function h(d){let f=[],m=d.index,v=d.attributes.position,x=0;if(m!==null){let y=m.array;x=m.version;for(let b=0,S=y.length;b<S;b+=3){let P=y[b+0],E=y[b+1],I=y[b+2];f.push(P,E,E,I,I,P)}}else if(v!==void 0){let y=v.array;x=v.version;for(let b=0,S=y.length/3-1;b<S;b+=3){let P=b+0,E=b+1,I=b+2;f.push(P,E,E,I,I,P)}}else return;let p=new(ec(f)?mr:pr)(f,1);p.version=x;let c=r.get(d);c&&e.remove(c),r.set(d,p)}function u(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&h(d)}else h(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function rg(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*o),t.update(m,n,1)}function h(f,m,v){v!==0&&(i.drawElementsInstanced(n,m,r,f*o,v),t.update(m,n,v))}function u(f,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,v);let p=0;for(let c=0;c<v;c++)p+=m[c];t.update(p,n,1)}function d(f,m,v,x){if(v===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let c=0;c<f.length;c++)h(f[c]/o,m[c],x[c]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,x,0,v);let c=0;for(let y=0;y<v;y++)c+=m[y]*x[y];t.update(c,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function og(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ag(i,e,t){let n=new WeakMap,s=new bt;function r(o,a,l){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==d){let w=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],c=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;m===!0&&(b=1),v===!0&&(b=2),x===!0&&(b=3);let S=a.attributes.position.count*b,P=1;S>e.maxTextureSize&&(P=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let E=new Float32Array(S*P*4*d),I=new cr(E,S,P,d);I.type=Cn,I.needsUpdate=!0;let N=b*4;for(let T=0;T<d;T++){let L=p[T],G=c[T],W=y[T],X=S*P*4*T;for(let K=0;K<L.count;K++){let H=K*N;m===!0&&(s.fromBufferAttribute(L,K),E[X+H+0]=s.x,E[X+H+1]=s.y,E[X+H+2]=s.z,E[X+H+3]=0),v===!0&&(s.fromBufferAttribute(G,K),E[X+H+4]=s.x,E[X+H+5]=s.y,E[X+H+6]=s.z,E[X+H+7]=0),x===!0&&(s.fromBufferAttribute(W,K),E[X+H+8]=s.x,E[X+H+9]=s.y,E[X+H+10]=s.z,E[X+H+11]=W.itemSize===4?s.w:1)}}f={count:d,texture:I,size:new ut(S,P)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let x=0;x<h.length;x++)m+=h[x];let v=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function lg(i,e,t,n){let s=new WeakMap;function r(l){let h=n.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}function Gs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ou[s];if(r===void 0&&(r=new Float32Array(s),ou[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wa(i,e){let t=au[e];t===void 0&&(t=new Int32Array(e),au[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function fg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;hu.set(n),i.uniformMatrix2fv(this.addr,!1,hu),Zt(t,n)}}function pg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;cu.set(n),i.uniformMatrix3fv(this.addr,!1,cu),Zt(t,n)}}function mg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;lu.set(n),i.uniformMatrix4fv(this.addr,!1,lu),Zt(t,n)}}function gg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function yg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function wg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ru.compareFunction=Pr,r=ru):r=bu,t.setTexture2D(e||r,s)}function Tg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Tu,s)}function Eg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Eu,s)}function Ag(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||wu,s)}function Cg(i){switch(i){case 5126:return cg;case 35664:return hg;case 35665:return ug;case 35666:return dg;case 35674:return fg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return xg;case 35668:case 35672:return vg;case 35669:case 35673:return _g;case 5125:return yg;case 36294:return Mg;case 36295:return Sg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Ag}}function Rg(i,e){i.uniform1fv(this.addr,e)}function Ig(i,e){let t=Gs(e,this.size,2);i.uniform2fv(this.addr,t)}function Pg(i,e){let t=Gs(e,this.size,3);i.uniform3fv(this.addr,t)}function Lg(i,e){let t=Gs(e,this.size,4);i.uniform4fv(this.addr,t)}function Dg(i,e){let t=Gs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ug(i,e){let t=Gs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ng(i,e){let t=Gs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Fg(i,e){i.uniform1iv(this.addr,e)}function Og(i,e){i.uniform2iv(this.addr,e)}function Bg(i,e){i.uniform3iv(this.addr,e)}function zg(i,e){i.uniform4iv(this.addr,e)}function kg(i,e){i.uniform1uiv(this.addr,e)}function Vg(i,e){i.uniform2uiv(this.addr,e)}function Hg(i,e){i.uniform3uiv(this.addr,e)}function Gg(i,e){i.uniform4uiv(this.addr,e)}function Wg(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||bu,r[o])}function Xg(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Tu,r[o])}function qg(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Eu,r[o])}function Yg(i,e,t){let n=this.cache,s=e.length,r=Wa(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||wu,r[o])}function Zg(i){switch(i){case 5126:return Rg;case 35664:return Ig;case 35665:return Pg;case 35666:return Lg;case 35674:return Dg;case 35675:return Ug;case 35676:return Ng;case 5124:case 35670:return Fg;case 35667:case 35671:return Og;case 35668:case 35672:return Bg;case 35669:case 35673:return zg;case 5125:return kg;case 36294:return Vg;case 36295:return Hg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}function uu(i,e){i.seq.push(e),i.map[e.id]=e}function Jg(i,e,t){let n=i.name,s=n.length;for(uc.lastIndex=0;;){let r=uc.exec(n),o=uc.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){uu(t,h===void 0?new dc(a,i,e):new fc(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new pc(a),uu(t,d)),t=d}}}function du(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function Qg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function jg(i){mt._getMatrix(fu,mt.workingColorSpace,i);let e=`mat3( ${fu.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case or:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function pu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Qg(i.getShaderSource(e),a)}else return r}function e0(i,e){let t=jg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function t0(i,e){let t;switch(e){case Rh:t="Linear";break;case Ih:t="Reinhard";break;case Ph:t="Cineon";break;case Lh:t="ACESFilmic";break;case Uh:t="AgX";break;case Nh:t="Neutral";break;case Dh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function n0(){mt.getLuminanceCoefficients(ka);let i=ka.x.toFixed(4),e=ka.y.toFixed(4),t=ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function s0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function r0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ur(i){return i!==""}function mu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function mc(i){return i.replace(o0,l0)}function l0(i,e){let t=at[e];if(t===void 0){let n=a0.get(e);if(n!==void 0)t=at[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return mc(t)}function xu(i){return i.replace(c0,h0)}function h0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vu(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function u0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Vl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===hh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$n&&(e="SHADOWMAP_TYPE_VSM"),e}function d0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ns:case is:e="ENVMAP_TYPE_CUBE";break;case wr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function f0(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===is&&(e="ENVMAP_MODE_REFRACTION"),e}function p0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xl:e="ENVMAP_BLENDING_MULTIPLY";break;case Ah:e="ENVMAP_BLENDING_MIX";break;case Ch:e="ENVMAP_BLENDING_ADD";break}return e}function m0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function g0(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=u0(t),h=d0(t),u=f0(t),d=p0(t),f=m0(t),m=i0(t),v=s0(r),x=s.createProgram(),p,c,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ur).join(`
`),p.length>0&&(p+=`
`),c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ur).join(`
`),c.length>0&&(c+=`
`)):(p=[vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),c=[vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?at.tonemapping_pars_fragment:"",t.toneMapping!==mi?t0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,e0("linearToOutputTexel",t.outputColorSpace),n0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ur).join(`
`)),o=mc(o),o=mu(o,t),o=gu(o,t),a=mc(a),a=mu(a,t),a=gu(a,t),o=xu(o),a=xu(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,c=["#define varying in",t.glslVersion===zs?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);let b=y+p+o,S=y+c+a,P=du(s,s.VERTEX_SHADER,b),E=du(s,s.FRAGMENT_SHADER,S);s.attachShader(x,P),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(L){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(x)||"",W=s.getShaderInfoLog(P)||"",X=s.getShaderInfoLog(E)||"",K=G.trim(),H=W.trim(),de=X.trim(),$=!0,le=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,P,E);else{let ve=pu(s,P,"vertex"),Se=pu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+K+`
`+ve+`
`+Se)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(H===""||de==="")&&(le=!1);le&&(L.diagnostics={runnable:$,programLog:K,vertexShader:{log:H,prefix:p},fragmentShader:{log:de,prefix:c}})}s.deleteShader(P),s.deleteShader(E),N=new Hs(s,x),w=r0(s,x)}let N;this.getUniforms=function(){return N===void 0&&I(this),N};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(x,$g)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=E,this}function v0(i,e,t,n,s,r,o){let a=new ur,l=new gc,h=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return h.add(w),w===0?"uv":`uv${w}`}function p(w,T,L,G,W){let X=G.fog,K=W.geometry,H=w.isMeshStandardMaterial?G.environment:null,de=(w.isMeshStandardMaterial?t:e).get(w.envMap||H),$=de&&de.mapping===wr?de.image.height:null,le=v[w.type];w.precision!==null&&(m=s.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));let ve=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Se=ve!==void 0?ve.length:0,We=0;K.morphAttributes.position!==void 0&&(We=1),K.morphAttributes.normal!==void 0&&(We=2),K.morphAttributes.color!==void 0&&(We=3);let et,ft,J,se;if(le){let ot=jn[le];et=ot.vertexShader,ft=ot.fragmentShader}else et=w.vertexShader,ft=w.fragmentShader,l.update(w),J=l.getVertexShaderID(w),se=l.getFragmentShaderID(w);let re=i.getRenderTarget(),Ue=i.state.buffers.depth.getReversed(),Ae=W.isInstancedMesh===!0,ze=W.isBatchedMesh===!0,gt=!!w.map,st=!!w.matcap,U=!!de,Ye=!!w.aoMap,_e=!!w.lightMap,tt=!!w.bumpMap,Me=!!w.normalMap,Le=!!w.displacementMap,be=!!w.emissiveMap,Ne=!!w.metalnessMap,lt=!!w.roughnessMap,nt=w.anisotropy>0,C=w.clearcoat>0,M=w.dispersion>0,k=w.iridescence>0,Y=w.sheen>0,ne=w.transmission>0,q=nt&&!!w.anisotropyMap,Te=C&&!!w.clearcoatMap,ce=C&&!!w.clearcoatNormalMap,Q=C&&!!w.clearcoatRoughnessMap,Re=k&&!!w.iridescenceMap,oe=k&&!!w.iridescenceThicknessMap,me=Y&&!!w.sheenColorMap,Oe=Y&&!!w.sheenRoughnessMap,Ie=!!w.specularMap,ge=!!w.specularColorMap,Ze=!!w.specularIntensityMap,O=ne&&!!w.transmissionMap,ue=ne&&!!w.thicknessMap,pe=!!w.gradientMap,we=!!w.alphaMap,ie=w.alphaTest>0,j=!!w.alphaHash,Ee=!!w.extensions,Xe=mi;w.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Xe=i.toneMapping);let ht={shaderID:le,shaderType:w.type,shaderName:w.name,vertexShader:et,fragmentShader:ft,defines:w.defines,customVertexShaderID:J,customFragmentShaderID:se,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:ze,batchingColor:ze&&W._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&W.instanceColor!==null,instancingMorph:Ae&&W.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:ui,alphaToCoverage:!!w.alphaToCoverage,map:gt,matcap:st,envMap:U,envMapMode:U&&de.mapping,envMapCubeUVHeight:$,aoMap:Ye,lightMap:_e,bumpMap:tt,normalMap:Me,displacementMap:f&&Le,emissiveMap:be,normalMapObjectSpace:Me&&w.normalMapType===kh,normalMapTangentSpace:Me&&w.normalMapType===zh,metalnessMap:Ne,roughnessMap:lt,anisotropy:nt,anisotropyMap:q,clearcoat:C,clearcoatMap:Te,clearcoatNormalMap:ce,clearcoatRoughnessMap:Q,dispersion:M,iridescence:k,iridescenceMap:Re,iridescenceThicknessMap:oe,sheen:Y,sheenColorMap:me,sheenRoughnessMap:Oe,specularMap:Ie,specularColorMap:ge,specularIntensityMap:Ze,transmission:ne,transmissionMap:O,thicknessMap:ue,gradientMap:pe,opaque:w.transparent===!1&&w.blending===Ji&&w.alphaToCoverage===!1,alphaMap:we,alphaTest:ie,alphaHash:j,combine:w.combine,mapUv:gt&&x(w.map.channel),aoMapUv:Ye&&x(w.aoMap.channel),lightMapUv:_e&&x(w.lightMap.channel),bumpMapUv:tt&&x(w.bumpMap.channel),normalMapUv:Me&&x(w.normalMap.channel),displacementMapUv:Le&&x(w.displacementMap.channel),emissiveMapUv:be&&x(w.emissiveMap.channel),metalnessMapUv:Ne&&x(w.metalnessMap.channel),roughnessMapUv:lt&&x(w.roughnessMap.channel),anisotropyMapUv:q&&x(w.anisotropyMap.channel),clearcoatMapUv:Te&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ce&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:me&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&x(w.sheenRoughnessMap.channel),specularMapUv:Ie&&x(w.specularMap.channel),specularColorMapUv:ge&&x(w.specularColorMap.channel),specularIntensityMapUv:Ze&&x(w.specularIntensityMap.channel),transmissionMapUv:O&&x(w.transmissionMap.channel),thicknessMapUv:ue&&x(w.thicknessMap.channel),alphaMapUv:we&&x(w.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Me||nt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!K.attributes.uv&&(gt||we),fog:!!X,useFog:w.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ue,skinning:W.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:We,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:gt&&w.map.isVideoTexture===!0&&mt.getTransfer(w.map.colorSpace)===Mt,decodeVideoTextureEmissive:be&&w.emissiveMap.isVideoTexture===!0&&mt.getTransfer(w.emissiveMap.colorSpace)===Mt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Qt,flipSided:w.side===tn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ee&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&w.extensions.multiDraw===!0||ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ht.vertexUv1s=h.has(1),ht.vertexUv2s=h.has(2),ht.vertexUv3s=h.has(3),h.clear(),ht}function c(w){let T=[];if(w.shaderID?T.push(w.shaderID):(T.push(w.customVertexShaderID),T.push(w.customFragmentShaderID)),w.defines!==void 0)for(let L in w.defines)T.push(L),T.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(y(T,w),b(T,w),T.push(i.outputColorSpace)),T.push(w.customProgramCacheKey),T.join()}function y(w,T){w.push(T.precision),w.push(T.outputColorSpace),w.push(T.envMapMode),w.push(T.envMapCubeUVHeight),w.push(T.mapUv),w.push(T.alphaMapUv),w.push(T.lightMapUv),w.push(T.aoMapUv),w.push(T.bumpMapUv),w.push(T.normalMapUv),w.push(T.displacementMapUv),w.push(T.emissiveMapUv),w.push(T.metalnessMapUv),w.push(T.roughnessMapUv),w.push(T.anisotropyMapUv),w.push(T.clearcoatMapUv),w.push(T.clearcoatNormalMapUv),w.push(T.clearcoatRoughnessMapUv),w.push(T.iridescenceMapUv),w.push(T.iridescenceThicknessMapUv),w.push(T.sheenColorMapUv),w.push(T.sheenRoughnessMapUv),w.push(T.specularMapUv),w.push(T.specularColorMapUv),w.push(T.specularIntensityMapUv),w.push(T.transmissionMapUv),w.push(T.thicknessMapUv),w.push(T.combine),w.push(T.fogExp2),w.push(T.sizeAttenuation),w.push(T.morphTargetsCount),w.push(T.morphAttributeCount),w.push(T.numDirLights),w.push(T.numPointLights),w.push(T.numSpotLights),w.push(T.numSpotLightMaps),w.push(T.numHemiLights),w.push(T.numRectAreaLights),w.push(T.numDirLightShadows),w.push(T.numPointLightShadows),w.push(T.numSpotLightShadows),w.push(T.numSpotLightShadowsWithMaps),w.push(T.numLightProbes),w.push(T.shadowMapType),w.push(T.toneMapping),w.push(T.numClippingPlanes),w.push(T.numClipIntersection),w.push(T.depthPacking)}function b(w,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),w.push(a.mask)}function S(w){let T=v[w.type],L;if(T){let G=jn[T];L=Kh.clone(G.uniforms)}else L=w.uniforms;return L}function P(w,T){let L;for(let G=0,W=u.length;G<W;G++){let X=u[G];if(X.cacheKey===T){L=X,++L.usedTimes;break}}return L===void 0&&(L=new g0(i,T,w,r),u.push(L)),L}function E(w){if(--w.usedTimes===0){let T=u.indexOf(w);u[T]=u[u.length-1],u.pop(),w.destroy()}}function I(w){l.remove(w)}function N(){l.dispose()}return{getParameters:p,getProgramCacheKey:c,getUniforms:S,acquireProgram:P,releaseProgram:E,releaseShaderCache:I,programs:u,dispose:N}}function _0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function y0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function _u(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,f,m,v,x,p){let c=i[e];return c===void 0?(c={id:d.id,object:d,geometry:f,material:m,groupOrder:v,renderOrder:d.renderOrder,z:x,group:p},i[e]=c):(c.id=d.id,c.object=d,c.geometry=f,c.material=m,c.groupOrder=v,c.renderOrder=d.renderOrder,c.z=x,c.group=p),e++,c}function a(d,f,m,v,x,p){let c=o(d,f,m,v,x,p);m.transmission>0?n.push(c):m.transparent===!0?s.push(c):t.push(c)}function l(d,f,m,v,x,p){let c=o(d,f,m,v,x,p);m.transmission>0?n.unshift(c):m.transparent===!0?s.unshift(c):t.unshift(c)}function h(d,f){t.length>1&&t.sort(d||y0),n.length>1&&n.sort(f||_u),s.length>1&&s.sort(f||_u)}function u(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:h}}function M0(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new yu,i.set(n,[o])):s>=r.length?(o=new yu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function S0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new xt};break;case"SpotLight":t={position:new z,direction:new z,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":t={color:new xt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function b0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function T0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function E0(i){let e=new S0,t=b0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new z);let s=new z,r=new St,o=new St;function a(h){let u=0,d=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let m=0,v=0,x=0,p=0,c=0,y=0,b=0,S=0,P=0,E=0,I=0;h.sort(T0);for(let w=0,T=h.length;w<T;w++){let L=h[w],G=L.color,W=L.intensity,X=L.distance,K=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=G.r*W,d+=G.g*W,f+=G.b*W;else if(L.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(L.sh.coefficients[H],W);I++}else if(L.isDirectionalLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let de=L.shadow,$=t.get(L);$.shadowIntensity=de.intensity,$.shadowBias=de.bias,$.shadowNormalBias=de.normalBias,$.shadowRadius=de.radius,$.shadowMapSize=de.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=K,n.directionalShadowMatrix[m]=L.shadow.matrix,y++}n.directional[m]=H,m++}else if(L.isSpotLight){let H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(G).multiplyScalar(W),H.distance=X,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,n.spot[x]=H;let de=L.shadow;if(L.map&&(n.spotLightMap[P]=L.map,P++,de.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[x]=de.matrix,L.castShadow){let $=t.get(L);$.shadowIntensity=de.intensity,$.shadowBias=de.bias,$.shadowNormalBias=de.normalBias,$.shadowRadius=de.radius,$.shadowMapSize=de.mapSize,n.spotShadow[x]=$,n.spotShadowMap[x]=K,S++}x++}else if(L.isRectAreaLight){let H=e.get(L);H.color.copy(G).multiplyScalar(W),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),n.rectArea[p]=H,p++}else if(L.isPointLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){let de=L.shadow,$=t.get(L);$.shadowIntensity=de.intensity,$.shadowBias=de.bias,$.shadowNormalBias=de.normalBias,$.shadowRadius=de.radius,$.shadowMapSize=de.mapSize,$.shadowCameraNear=de.camera.near,$.shadowCameraFar=de.camera.far,n.pointShadow[v]=$,n.pointShadowMap[v]=K,n.pointShadowMatrix[v]=L.shadow.matrix,b++}n.point[v]=H,v++}else if(L.isHemisphereLight){let H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(W),H.groundColor.copy(L.groundColor).multiplyScalar(W),n.hemi[c]=H,c++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let N=n.hash;(N.directionalLength!==m||N.pointLength!==v||N.spotLength!==x||N.rectAreaLength!==p||N.hemiLength!==c||N.numDirectionalShadows!==y||N.numPointShadows!==b||N.numSpotShadows!==S||N.numSpotMaps!==P||N.numLightProbes!==I)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=p,n.point.length=v,n.hemi.length=c,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=S+P-E,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=I,N.directionalLength=m,N.pointLength=v,N.spotLength=x,N.rectAreaLength=p,N.hemiLength=c,N.numDirectionalShadows=y,N.numPointShadows=b,N.numSpotShadows=S,N.numSpotMaps=P,N.numLightProbes=I,n.version=w0++)}function l(h,u){let d=0,f=0,m=0,v=0,x=0,p=u.matrixWorldInverse;for(let c=0,y=h.length;c<y;c++){let b=h[c];if(b.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),d++}else if(b.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),m++}else if(b.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let S=n.hemi[x];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function Mu(i){let e=new E0(i),t=[],n=[];function s(u){h.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function A0(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Mu(i),e.set(s,[a])):r>=o.length?(a=new Mu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function I0(i,e,t){let n=new es,s=new ut,r=new ut,o=new bt,a=new No({depthPacking:Bh}),l=new Fo,h={},u=t.maxTextureSize,d={[ci]:tn,[tn]:ci,[Qt]:Qt},f=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:C0,fragmentShader:R0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let v=new Xt;v.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new qt(v,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vl;let c=this.type;this.render=function(E,I,N){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let w=i.getRenderTarget(),T=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),G=i.state;G.setBlending(pi),G.buffers.depth.getReversed()?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let W=c!==$n&&this.type===$n,X=c===$n&&this.type!==$n;for(let K=0,H=E.length;K<H;K++){let de=E[K],$=de.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",de,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let le=$.getFrameExtents();if(s.multiply(le),r.copy($.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/le.x),s.x=r.x*le.x,$.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/le.y),s.y=r.y*le.y,$.mapSize.y=r.y)),$.map===null||W===!0||X===!0){let Se=this.type!==$n?{minFilter:_n,magFilter:_n}:{};$.map!==null&&$.map.dispose(),$.map=new wn(s.x,s.y,Se),$.map.texture.name=de.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let ve=$.getViewportCount();for(let Se=0;Se<ve;Se++){let We=$.getViewport(Se);o.set(r.x*We.x,r.y*We.y,r.x*We.z,r.y*We.w),G.viewport(o),$.updateMatrices(de,Se),n=$.getFrustum(),S(I,N,$.camera,de,this.type)}$.isPointLightShadow!==!0&&this.type===$n&&y($,N),$.needsUpdate=!1}c=this.type,p.needsUpdate=!1,i.setRenderTarget(w,T,L)};function y(E,I){let N=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new wn(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(I,null,N,f,x,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(I,null,N,m,x,null)}function b(E,I,N,w){let T=null,L=N.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)T=L;else if(T=N.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let G=T.uuid,W=I.uuid,X=h[G];X===void 0&&(X={},h[G]=X);let K=X[W];K===void 0&&(K=T.clone(),X[W]=K,I.addEventListener("dispose",P)),T=K}if(T.visible=I.visible,T.wireframe=I.wireframe,w===$n?T.side=I.shadowSide!==null?I.shadowSide:I.side:T.side=I.shadowSide!==null?I.shadowSide:d[I.side],T.alphaMap=I.alphaMap,T.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,T.map=I.map,T.clipShadows=I.clipShadows,T.clippingPlanes=I.clippingPlanes,T.clipIntersection=I.clipIntersection,T.displacementMap=I.displacementMap,T.displacementScale=I.displacementScale,T.displacementBias=I.displacementBias,T.wireframeLinewidth=I.wireframeLinewidth,T.linewidth=I.linewidth,N.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let G=i.properties.get(T);G.light=N}return T}function S(E,I,N,w,T){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&T===$n)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,E.matrixWorld);let W=e.update(E),X=E.material;if(Array.isArray(X)){let K=W.groups;for(let H=0,de=K.length;H<de;H++){let $=K[H],le=X[$.materialIndex];if(le&&le.visible){let ve=b(E,le,w,T);E.onBeforeShadow(i,E,I,N,W,ve,$),i.renderBufferDirect(N,null,W,ve,E,$),E.onAfterShadow(i,E,I,N,W,ve,$)}}}else if(X.visible){let K=b(E,X,w,T);E.onBeforeShadow(i,E,I,N,W,K,null),i.renderBufferDirect(N,null,W,K,E,null),E.onAfterShadow(i,E,I,N,W,K,null)}}let G=E.children;for(let W=0,X=G.length;W<X;W++)S(G[W],I,N,w,T)}function P(E){E.target.removeEventListener("dispose",P);for(let N in h){let w=h[N],T=E.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}function L0(i,e){function t(){let O=!1,ue=new bt,pe=null,we=new bt(0,0,0,0);return{setMask:function(ie){pe!==ie&&!O&&(i.colorMask(ie,ie,ie,ie),pe=ie)},setLocked:function(ie){O=ie},setClear:function(ie,j,Ee,Xe,ht){ht===!0&&(ie*=Xe,j*=Xe,Ee*=Xe),ue.set(ie,j,Ee,Xe),we.equals(ue)===!1&&(i.clearColor(ie,j,Ee,Xe),we.copy(ue))},reset:function(){O=!1,pe=null,we.set(-1,0,0,0)}}}function n(){let O=!1,ue=!1,pe=null,we=null,ie=null;return{setReversed:function(j){if(ue!==j){let Ee=e.get("EXT_clip_control");j?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),ue=j;let Xe=ie;ie=null,this.setClear(Xe)}},getReversed:function(){return ue},setTest:function(j){j?re(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(j){pe!==j&&!O&&(i.depthMask(j),pe=j)},setFunc:function(j){if(ue&&(j=P0[j]),we!==j){switch(j){case Jo:i.depthFunc(i.NEVER);break;case $o:i.depthFunc(i.ALWAYS);break;case Ko:i.depthFunc(i.LESS);break;case hi:i.depthFunc(i.LEQUAL);break;case Qo:i.depthFunc(i.EQUAL);break;case jo:i.depthFunc(i.GEQUAL);break;case ea:i.depthFunc(i.GREATER);break;case ta:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=j}},setLocked:function(j){O=j},setClear:function(j){ie!==j&&(ue&&(j=1-j),i.clearDepth(j),ie=j)},reset:function(){O=!1,pe=null,we=null,ie=null,ue=!1}}}function s(){let O=!1,ue=null,pe=null,we=null,ie=null,j=null,Ee=null,Xe=null,ht=null;return{setTest:function(ot){O||(ot?re(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(ot){ue!==ot&&!O&&(i.stencilMask(ot),ue=ot)},setFunc:function(ot,Gt,Ft){(pe!==ot||we!==Gt||ie!==Ft)&&(i.stencilFunc(ot,Gt,Ft),pe=ot,we=Gt,ie=Ft)},setOp:function(ot,Gt,Ft){(j!==ot||Ee!==Gt||Xe!==Ft)&&(i.stencilOp(ot,Gt,Ft),j=ot,Ee=Gt,Xe=Ft)},setLocked:function(ot){O=ot},setClear:function(ot){ht!==ot&&(i.clearStencil(ot),ht=ot)},reset:function(){O=!1,ue=null,pe=null,we=null,ie=null,j=null,Ee=null,Xe=null,ht=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,h=new WeakMap,u={},d={},f=new WeakMap,m=[],v=null,x=!1,p=null,c=null,y=null,b=null,S=null,P=null,E=null,I=new xt(0,0,0),N=0,w=!1,T=null,L=null,G=null,W=null,X=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,de=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec($)[1]),H=de>=1):$.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),H=de>=2);let le=null,ve={},Se=i.getParameter(i.SCISSOR_BOX),We=i.getParameter(i.VIEWPORT),et=new bt().fromArray(Se),ft=new bt().fromArray(We);function J(O,ue,pe,we){let ie=new Uint8Array(4),j=i.createTexture();i.bindTexture(O,j),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<pe;Ee++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(ue+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return j}let se={};se[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),se[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),se[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(i.DEPTH_TEST),o.setFunc(hi),tt(!1),Me(kl),re(i.CULL_FACE),Ye(pi);function re(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Ue(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function Ae(O,ue){return d[O]!==ue?(i.bindFramebuffer(O,ue),d[O]=ue,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ue),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function ze(O,ue){let pe=m,we=!1;if(O){pe=f.get(ue),pe===void 0&&(pe=[],f.set(ue,pe));let ie=O.textures;if(pe.length!==ie.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let j=0,Ee=ie.length;j<Ee;j++)pe[j]=i.COLOR_ATTACHMENT0+j;pe.length=ie.length,we=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,we=!0);we&&i.drawBuffers(pe)}function gt(O){return v!==O?(i.useProgram(O),v=O,!0):!1}let st={[Li]:i.FUNC_ADD,[uh]:i.FUNC_SUBTRACT,[dh]:i.FUNC_REVERSE_SUBTRACT};st[fh]=i.MIN,st[ph]=i.MAX;let U={[mh]:i.ZERO,[Zo]:i.ONE,[gh]:i.SRC_COLOR,[To]:i.SRC_ALPHA,[Sh]:i.SRC_ALPHA_SATURATE,[yh]:i.DST_COLOR,[vh]:i.DST_ALPHA,[xh]:i.ONE_MINUS_SRC_COLOR,[As]:i.ONE_MINUS_SRC_ALPHA,[Mh]:i.ONE_MINUS_DST_COLOR,[_h]:i.ONE_MINUS_DST_ALPHA,[bh]:i.CONSTANT_COLOR,[wh]:i.ONE_MINUS_CONSTANT_COLOR,[Th]:i.CONSTANT_ALPHA,[Eh]:i.ONE_MINUS_CONSTANT_ALPHA};function Ye(O,ue,pe,we,ie,j,Ee,Xe,ht,ot){if(O===pi){x===!0&&(Ue(i.BLEND),x=!1);return}if(x===!1&&(re(i.BLEND),x=!0),O!==Yo){if(O!==p||ot!==w){if((c!==Li||S!==Li)&&(i.blendEquation(i.FUNC_ADD),c=Li,S=Li),ot)switch(O){case Ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hl:i.blendFunc(i.ONE,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,b=null,P=null,E=null,I.set(0,0,0),N=0,p=O,w=ot}return}ie=ie||ue,j=j||pe,Ee=Ee||we,(ue!==c||ie!==S)&&(i.blendEquationSeparate(st[ue],st[ie]),c=ue,S=ie),(pe!==y||we!==b||j!==P||Ee!==E)&&(i.blendFuncSeparate(U[pe],U[we],U[j],U[Ee]),y=pe,b=we,P=j,E=Ee),(Xe.equals(I)===!1||ht!==N)&&(i.blendColor(Xe.r,Xe.g,Xe.b,ht),I.copy(Xe),N=ht),p=O,w=!1}function _e(O,ue){O.side===Qt?Ue(i.CULL_FACE):re(i.CULL_FACE);let pe=O.side===tn;ue&&(pe=!pe),tt(pe),O.blending===Ji&&O.transparent===!1?Ye(pi):Ye(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let we=O.stencilWrite;a.setTest(we),we&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),be(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(O){T!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),T=O)}function Me(O){O!==lh?(re(i.CULL_FACE),O!==L&&(O===kl?i.cullFace(i.BACK):O===ch?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),L=O}function Le(O){O!==G&&(H&&i.lineWidth(O),G=O)}function be(O,ue,pe){O?(re(i.POLYGON_OFFSET_FILL),(W!==ue||X!==pe)&&(i.polygonOffset(ue,pe),W=ue,X=pe)):Ue(i.POLYGON_OFFSET_FILL)}function Ne(O){O?re(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function lt(O){O===void 0&&(O=i.TEXTURE0+K-1),le!==O&&(i.activeTexture(O),le=O)}function nt(O,ue,pe){pe===void 0&&(le===null?pe=i.TEXTURE0+K-1:pe=le);let we=ve[pe];we===void 0&&(we={type:void 0,texture:void 0},ve[pe]=we),(we.type!==O||we.texture!==ue)&&(le!==pe&&(i.activeTexture(pe),le=pe),i.bindTexture(O,ue||se[O]),we.type=O,we.texture=ue)}function C(){let O=ve[le];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Y(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ne(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ce(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Re(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function me(O){et.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),et.copy(O))}function Oe(O){ft.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),ft.copy(O))}function Ie(O,ue){let pe=h.get(ue);pe===void 0&&(pe=new WeakMap,h.set(ue,pe));let we=pe.get(O);we===void 0&&(we=i.getUniformBlockIndex(ue,O.name),pe.set(O,we))}function ge(O,ue){let we=h.get(ue).get(O);l.get(ue)!==we&&(i.uniformBlockBinding(ue,we,O.__bindingPointIndex),l.set(ue,we))}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},le=null,ve={},d={},f=new WeakMap,m=[],v=null,x=!1,p=null,c=null,y=null,b=null,S=null,P=null,E=null,I=new xt(0,0,0),N=0,w=!1,T=null,L=null,G=null,W=null,X=null,et.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:Ue,bindFramebuffer:Ae,drawBuffers:ze,useProgram:gt,setBlending:Ye,setMaterial:_e,setFlipSided:tt,setCullFace:Me,setLineWidth:Le,setPolygonOffset:be,setScissorTest:Ne,activeTexture:lt,bindTexture:nt,unbindTexture:C,compressedTexImage2D:M,compressedTexImage3D:k,texImage2D:Re,texImage3D:oe,updateUBOMapping:Ie,uniformBlockBinding:ge,texStorage2D:ce,texStorage3D:Q,texSubImage2D:Y,texSubImage3D:ne,compressedTexSubImage2D:q,compressedTexSubImage3D:Te,scissor:me,viewport:Oe,reset:Ze}}function D0(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ut,u=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,M){return m?new OffscreenCanvas(C,M):lr("canvas")}function x(C,M,k){let Y=1,ne=nt(C);if((ne.width>k||ne.height>k)&&(Y=k/Math.max(ne.width,ne.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let q=Math.floor(Y*ne.width),Te=Math.floor(Y*ne.height);d===void 0&&(d=v(q,Te));let ce=M?v(q,Te):d;return ce.width=q,ce.height=Te,ce.getContext("2d").drawImage(C,0,0,q,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+q+"x"+Te+")."),ce}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function p(C){return C.generateMipmaps}function c(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,M,k,Y,ne=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let q=M;if(M===i.RED&&(k===i.FLOAT&&(q=i.R32F),k===i.HALF_FLOAT&&(q=i.R16F),k===i.UNSIGNED_BYTE&&(q=i.R8)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.R8UI),k===i.UNSIGNED_SHORT&&(q=i.R16UI),k===i.UNSIGNED_INT&&(q=i.R32UI),k===i.BYTE&&(q=i.R8I),k===i.SHORT&&(q=i.R16I),k===i.INT&&(q=i.R32I)),M===i.RG&&(k===i.FLOAT&&(q=i.RG32F),k===i.HALF_FLOAT&&(q=i.RG16F),k===i.UNSIGNED_BYTE&&(q=i.RG8)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RG8UI),k===i.UNSIGNED_SHORT&&(q=i.RG16UI),k===i.UNSIGNED_INT&&(q=i.RG32UI),k===i.BYTE&&(q=i.RG8I),k===i.SHORT&&(q=i.RG16I),k===i.INT&&(q=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RGB8UI),k===i.UNSIGNED_SHORT&&(q=i.RGB16UI),k===i.UNSIGNED_INT&&(q=i.RGB32UI),k===i.BYTE&&(q=i.RGB8I),k===i.SHORT&&(q=i.RGB16I),k===i.INT&&(q=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),k===i.UNSIGNED_INT&&(q=i.RGBA32UI),k===i.BYTE&&(q=i.RGBA8I),k===i.SHORT&&(q=i.RGBA16I),k===i.INT&&(q=i.RGBA32I)),M===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),M===i.RGBA){let Te=ne?or:mt.getTransfer(Y);k===i.FLOAT&&(q=i.RGBA32F),k===i.HALF_FLOAT&&(q=i.RGBA16F),k===i.UNSIGNED_BYTE&&(q=Te===Mt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function S(C,M){let k;return C?M===null||M===Gn||M===Os?k=i.DEPTH24_STENCIL8:M===Cn?k=i.DEPTH32F_STENCIL8:M===Fs&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Gn||M===Os?k=i.DEPTH_COMPONENT24:M===Cn?k=i.DEPTH_COMPONENT32F:M===Fs&&(k=i.DEPTH_COMPONENT16),k}function P(C,M){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==_n&&C.minFilter!==Kt?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function E(C){let M=C.target;M.removeEventListener("dispose",E),N(M),M.isVideoTexture&&u.delete(M)}function I(C){let M=C.target;M.removeEventListener("dispose",I),T(M)}function N(C){let M=n.get(C);if(M.__webglInit===void 0)return;let k=C.source,Y=f.get(k);if(Y){let ne=Y[M.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&w(C),Object.keys(Y).length===0&&f.delete(k)}n.remove(C)}function w(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let k=C.source,Y=f.get(k);delete Y[M.__cacheKey],o.memory.textures--}function T(C){let M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let ne=0;ne<M.__webglFramebuffer[Y].length;ne++)i.deleteFramebuffer(M.__webglFramebuffer[Y][ne]);else i.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)i.deleteFramebuffer(M.__webglFramebuffer[Y]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let k=C.textures;for(let Y=0,ne=k.length;Y<ne;Y++){let q=n.get(k[Y]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(k[Y])}n.remove(C)}let L=0;function G(){L=0}function W(){let C=L;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function X(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function K(C,M){let k=n.get(C);if(C.isVideoTexture&&Ne(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let Y=C.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(k,C,M);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function H(C,M){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){se(k,C,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function de(C,M){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){se(k,C,M);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function $(C,M){let k=n.get(C);if(C.version>0&&k.__version!==C.version){re(k,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}let le={[Di]:i.REPEAT,[Pi]:i.CLAMP_TO_EDGE,[Eo]:i.MIRRORED_REPEAT},ve={[_n]:i.NEAREST,[Fh]:i.NEAREST_MIPMAP_NEAREST,[Tr]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[sa]:i.LINEAR_MIPMAP_NEAREST,[An]:i.LINEAR_MIPMAP_LINEAR},Se={[Vh]:i.NEVER,[Yh]:i.ALWAYS,[Hh]:i.LESS,[Pr]:i.LEQUAL,[Gh]:i.EQUAL,[qh]:i.GEQUAL,[Wh]:i.GREATER,[Xh]:i.NOTEQUAL};function We(C,M){if(M.type===Cn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Kt||M.magFilter===sa||M.magFilter===Tr||M.magFilter===An||M.minFilter===Kt||M.minFilter===sa||M.minFilter===Tr||M.minFilter===An)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,le[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,le[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,le[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ve[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ve[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Se[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===_n||M.minFilter!==Tr&&M.minFilter!==An||M.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function et(C,M){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",E));let Y=M.source,ne=f.get(Y);ne===void 0&&(ne={},f.set(Y,ne));let q=X(M);if(q!==C.__cacheKey){ne[q]===void 0&&(ne[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ne[q].usedTimes++;let Te=ne[C.__cacheKey];Te!==void 0&&(ne[C.__cacheKey].usedTimes--,Te.usedTimes===0&&w(M)),C.__cacheKey=q,C.__webglTexture=ne[q].texture}return k}function ft(C,M,k){return Math.floor(Math.floor(C/k)/M)}function J(C,M,k,Y){let q=C.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,k,Y,M.data);else{q.sort((oe,me)=>oe.start-me.start);let Te=0;for(let oe=1;oe<q.length;oe++){let me=q[Te],Oe=q[oe],Ie=me.start+me.count,ge=ft(Oe.start,M.width,4),Ze=ft(me.start,M.width,4);Oe.start<=Ie+1&&ge===Ze&&ft(Oe.start+Oe.count-1,M.width,4)===ge?me.count=Math.max(me.count,Oe.start+Oe.count-me.start):(++Te,q[Te]=Oe)}q.length=Te+1;let ce=i.getParameter(i.UNPACK_ROW_LENGTH),Q=i.getParameter(i.UNPACK_SKIP_PIXELS),Re=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let oe=0,me=q.length;oe<me;oe++){let Oe=q[oe],Ie=Math.floor(Oe.start/4),ge=Math.ceil(Oe.count/4),Ze=Ie%M.width,O=Math.floor(Ie/M.width),ue=ge,pe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ze),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,Ze,O,ue,pe,k,Y,M.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ce),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),i.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function se(C,M,k){let Y=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=i.TEXTURE_3D);let ne=et(C,M),q=M.source;t.bindTexture(Y,C.__webglTexture,i.TEXTURE0+k);let Te=n.get(q);if(q.version!==Te.__version||ne===!0){t.activeTexture(i.TEXTURE0+k);let ce=mt.getPrimaries(mt.workingColorSpace),Q=M.colorSpace===Wn?null:mt.getPrimaries(M.colorSpace),Re=M.colorSpace===Wn||ce===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let oe=x(M.image,!1,s.maxTextureSize);oe=lt(M,oe);let me=r.convert(M.format,M.colorSpace),Oe=r.convert(M.type),Ie=b(M.internalFormat,me,Oe,M.colorSpace,M.isVideoTexture);We(Y,M);let ge,Ze=M.mipmaps,O=M.isVideoTexture!==!0,ue=Te.__version===void 0||ne===!0,pe=q.dataReady,we=P(M,oe);if(M.isDepthTexture)Ie=S(M.format===Bs,M.type),ue&&(O?t.texStorage2D(i.TEXTURE_2D,1,Ie,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Ie,oe.width,oe.height,0,me,Oe,null));else if(M.isDataTexture)if(Ze.length>0){O&&ue&&t.texStorage2D(i.TEXTURE_2D,we,Ie,Ze[0].width,Ze[0].height);for(let ie=0,j=Ze.length;ie<j;ie++)ge=Ze[ie],O?pe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ge.width,ge.height,me,Oe,ge.data):t.texImage2D(i.TEXTURE_2D,ie,Ie,ge.width,ge.height,0,me,Oe,ge.data);M.generateMipmaps=!1}else O?(ue&&t.texStorage2D(i.TEXTURE_2D,we,Ie,oe.width,oe.height),pe&&J(M,oe,me,Oe)):t.texImage2D(i.TEXTURE_2D,0,Ie,oe.width,oe.height,0,me,Oe,oe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){O&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Ie,Ze[0].width,Ze[0].height,oe.depth);for(let ie=0,j=Ze.length;ie<j;ie++)if(ge=Ze[ie],M.format!==un)if(me!==null)if(O){if(pe)if(M.layerUpdates.size>0){let Ee=sc(ge.width,ge.height,M.format,M.type);for(let Xe of M.layerUpdates){let ht=ge.data.subarray(Xe*Ee/ge.data.BYTES_PER_ELEMENT,(Xe+1)*Ee/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,Xe,ge.width,ge.height,1,me,ht)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,ge.width,ge.height,oe.depth,me,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,Ie,ge.width,ge.height,oe.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,ge.width,ge.height,oe.depth,me,Oe,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,Ie,ge.width,ge.height,oe.depth,0,me,Oe,ge.data)}else{O&&ue&&t.texStorage2D(i.TEXTURE_2D,we,Ie,Ze[0].width,Ze[0].height);for(let ie=0,j=Ze.length;ie<j;ie++)ge=Ze[ie],M.format!==un?me!==null?O?pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,ge.width,ge.height,me,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,Ie,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?pe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ge.width,ge.height,me,Oe,ge.data):t.texImage2D(i.TEXTURE_2D,ie,Ie,ge.width,ge.height,0,me,Oe,ge.data)}else if(M.isDataArrayTexture)if(O){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Ie,oe.width,oe.height,oe.depth),pe)if(M.layerUpdates.size>0){let ie=sc(oe.width,oe.height,M.format,M.type);for(let j of M.layerUpdates){let Ee=oe.data.subarray(j*ie/oe.data.BYTES_PER_ELEMENT,(j+1)*ie/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,oe.width,oe.height,1,me,Oe,Ee)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,me,Oe,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,oe.width,oe.height,oe.depth,0,me,Oe,oe.data);else if(M.isData3DTexture)O?(ue&&t.texStorage3D(i.TEXTURE_3D,we,Ie,oe.width,oe.height,oe.depth),pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,me,Oe,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,oe.width,oe.height,oe.depth,0,me,Oe,oe.data);else if(M.isFramebufferTexture){if(ue)if(O)t.texStorage2D(i.TEXTURE_2D,we,Ie,oe.width,oe.height);else{let ie=oe.width,j=oe.height;for(let Ee=0;Ee<we;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,Ie,ie,j,0,me,Oe,null),ie>>=1,j>>=1}}else if(Ze.length>0){if(O&&ue){let ie=nt(Ze[0]);t.texStorage2D(i.TEXTURE_2D,we,Ie,ie.width,ie.height)}for(let ie=0,j=Ze.length;ie<j;ie++)ge=Ze[ie],O?pe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,me,Oe,ge):t.texImage2D(i.TEXTURE_2D,ie,Ie,me,Oe,ge);M.generateMipmaps=!1}else if(O){if(ue){let ie=nt(oe);t.texStorage2D(i.TEXTURE_2D,we,Ie,ie.width,ie.height)}pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Oe,oe)}else t.texImage2D(i.TEXTURE_2D,0,Ie,me,Oe,oe);p(M)&&c(Y),Te.__version=q.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function re(C,M,k){if(M.image.length!==6)return;let Y=et(C,M),ne=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);let q=n.get(ne);if(ne.version!==q.__version||Y===!0){t.activeTexture(i.TEXTURE0+k);let Te=mt.getPrimaries(mt.workingColorSpace),ce=M.colorSpace===Wn?null:mt.getPrimaries(M.colorSpace),Q=M.colorSpace===Wn||Te===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let Re=M.isCompressedTexture||M.image[0].isCompressedTexture,oe=M.image[0]&&M.image[0].isDataTexture,me=[];for(let j=0;j<6;j++)!Re&&!oe?me[j]=x(M.image[j],!0,s.maxCubemapSize):me[j]=oe?M.image[j].image:M.image[j],me[j]=lt(M,me[j]);let Oe=me[0],Ie=r.convert(M.format,M.colorSpace),ge=r.convert(M.type),Ze=b(M.internalFormat,Ie,ge,M.colorSpace),O=M.isVideoTexture!==!0,ue=q.__version===void 0||Y===!0,pe=ne.dataReady,we=P(M,Oe);We(i.TEXTURE_CUBE_MAP,M);let ie;if(Re){O&&ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,Ze,Oe.width,Oe.height);for(let j=0;j<6;j++){ie=me[j].mipmaps;for(let Ee=0;Ee<ie.length;Ee++){let Xe=ie[Ee];M.format!==un?Ie!==null?O?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee,0,0,Xe.width,Xe.height,Ie,Xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee,Ze,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee,0,0,Xe.width,Xe.height,Ie,ge,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee,Ze,Xe.width,Xe.height,0,Ie,ge,Xe.data)}}}else{if(ie=M.mipmaps,O&&ue){ie.length>0&&we++;let j=nt(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,Ze,j.width,j.height)}for(let j=0;j<6;j++)if(oe){O?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,me[j].width,me[j].height,Ie,ge,me[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ze,me[j].width,me[j].height,0,Ie,ge,me[j].data);for(let Ee=0;Ee<ie.length;Ee++){let ht=ie[Ee].image[j].image;O?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee+1,0,0,ht.width,ht.height,Ie,ge,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee+1,Ze,ht.width,ht.height,0,Ie,ge,ht.data)}}else{O?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ie,ge,me[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ze,Ie,ge,me[j]);for(let Ee=0;Ee<ie.length;Ee++){let Xe=ie[Ee];O?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee+1,0,0,Ie,ge,Xe.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee+1,Ze,Ie,ge,Xe.image[j])}}}p(M)&&c(i.TEXTURE_CUBE_MAP),q.__version=ne.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Ue(C,M,k,Y,ne,q){let Te=r.convert(k.format,k.colorSpace),ce=r.convert(k.type),Q=b(k.internalFormat,Te,ce,k.colorSpace),Re=n.get(M),oe=n.get(k);if(oe.__renderTarget=M,!Re.__hasExternalTextures){let me=Math.max(1,M.width>>q),Oe=Math.max(1,M.height>>q);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,q,Q,me,Oe,M.depth,0,Te,ce,null):t.texImage2D(ne,q,Q,me,Oe,0,Te,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),be(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,ne,oe.__webglTexture,0,Le(M)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,ne,oe.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(C,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let Y=M.depthTexture,ne=Y&&Y.isDepthTexture?Y.type:null,q=S(M.stencilBuffer,ne),Te=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=Le(M);be(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,q,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,q,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,C)}else{let Y=M.textures;for(let ne=0;ne<Y.length;ne++){let q=Y[ne],Te=r.convert(q.format,q.colorSpace),ce=r.convert(q.type),Q=b(q.internalFormat,Te,ce,q.colorSpace),Re=Le(M);k&&be(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,Q,M.width,M.height):be(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,Q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Q,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(M.depthTexture);Y.__renderTarget=M,(!Y.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),K(M.depthTexture,0);let ne=Y.__webglTexture,q=Le(M);if(M.depthTexture.format===Cs)be(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(M.depthTexture.format===Bs)be(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function gt(C){let M=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let Y=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){let ne=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",ne)};Y.addEventListener("dispose",ne),M.__depthDisposeCallback=ne}M.__boundDepthTexture=Y}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let Y=C.texture.mipmaps;Y&&Y.length>0?ze(M.__webglFramebuffer[0],C):ze(M.__webglFramebuffer,C)}else if(k){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=i.createRenderbuffer(),Ae(M.__webglDepthbuffer[Y],C,!1);else{let ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,q)}}else{let Y=C.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ae(M.__webglDepthbuffer,C,!1);else{let ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function st(C,M,k){let Y=n.get(C);M!==void 0&&Ue(Y.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&gt(C)}function U(C){let M=C.texture,k=n.get(C),Y=n.get(M);C.addEventListener("dispose",I);let ne=C.textures,q=C.isWebGLCubeRenderTarget===!0,Te=ne.length>1;if(Te||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=M.version,o.memory.textures++),q){k.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[ce]=[];for(let Q=0;Q<M.mipmaps.length;Q++)k.__webglFramebuffer[ce][Q]=i.createFramebuffer()}else k.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let ce=0;ce<M.mipmaps.length;ce++)k.__webglFramebuffer[ce]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Te)for(let ce=0,Q=ne.length;ce<Q;ce++){let Re=n.get(ne[ce]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&be(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ce=0;ce<ne.length;ce++){let Q=ne[ce];k.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ce]);let Re=r.convert(Q.format,Q.colorSpace),oe=r.convert(Q.type),me=b(Q.internalFormat,Re,oe,Q.colorSpace,C.isXRRenderTarget===!0),Oe=Le(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,me,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,k.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Ae(k.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),We(i.TEXTURE_CUBE_MAP,M);for(let ce=0;ce<6;ce++)if(M.mipmaps&&M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Ue(k.__webglFramebuffer[ce][Q],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Q);else Ue(k.__webglFramebuffer[ce],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);p(M)&&c(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let ce=0,Q=ne.length;ce<Q;ce++){let Re=ne[ce],oe=n.get(Re),me=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(me=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,oe.__webglTexture),We(me,Re),Ue(k.__webglFramebuffer,C,Re,i.COLOR_ATTACHMENT0+ce,me,0),p(Re)&&c(me)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ce=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,Y.__webglTexture),We(ce,M),M.mipmaps&&M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Ue(k.__webglFramebuffer[Q],C,M,i.COLOR_ATTACHMENT0,ce,Q);else Ue(k.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,ce,0);p(M)&&c(ce),t.unbindTexture()}C.depthBuffer&&gt(C)}function Ye(C){let M=C.textures;for(let k=0,Y=M.length;k<Y;k++){let ne=M[k];if(p(ne)){let q=y(C),Te=n.get(ne).__webglTexture;t.bindTexture(q,Te),c(q),t.unbindTexture()}}}let _e=[],tt=[];function Me(C){if(C.samples>0){if(be(C)===!1){let M=C.textures,k=C.width,Y=C.height,ne=i.COLOR_BUFFER_BIT,q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(C),ce=M.length>1;if(ce)for(let Re=0;Re<M.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let Q=C.texture.mipmaps;Q&&Q.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Re=0;Re<M.length;Re++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Re]);let oe=n.get(M[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,k,Y,0,0,k,Y,ne,i.NEAREST),l===!0&&(_e.length=0,tt.length=0,_e.push(i.COLOR_ATTACHMENT0+Re),C.depthBuffer&&C.resolveDepthBuffer===!1&&(_e.push(q),tt.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,tt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let Re=0;Re<M.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Re]);let oe=n.get(M[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Le(C){return Math.min(s.maxSamples,C.samples)}function be(C){let M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ne(C){let M=o.render.frame;u.get(C)!==M&&(u.set(C,M),C.update())}function lt(C,M){let k=C.colorSpace,Y=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==ui&&k!==Wn&&(mt.getTransfer(k)===Mt?(Y!==un||ne!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),M}function nt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=W,this.resetTextureUnits=G,this.setTexture2D=K,this.setTexture2DArray=H,this.setTexture3D=de,this.setTextureCube=$,this.rebindTextures=st,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=be}function U0(i,e){function t(n,s=Wn){let r,o=mt.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===oa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===aa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yl)return i.BYTE;if(n===Zl)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===ra)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Qn)return i.HALF_FLOAT;if(n===$l)return i.ALPHA;if(n===Kl)return i.RGB;if(n===un)return i.RGBA;if(n===Cs)return i.DEPTH_COMPONENT;if(n===Bs)return i.DEPTH_STENCIL;if(n===la)return i.RED;if(n===ca)return i.RED_INTEGER;if(n===Ql)return i.RG;if(n===ha)return i.RG_INTEGER;if(n===ua)return i.RGBA_INTEGER;if(n===Er||n===Ar||n===Cr||n===Rr)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===da||n===fa||n===pa||n===ma)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ga||n===xa||n===va)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ga||n===xa)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===va)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_a||n===ya||n===Ma||n===Sa||n===ba||n===wa||n===Ta||n===Ea||n===Aa||n===Ca||n===Ra||n===Ia||n===Pa||n===La)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_a)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ya)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ma)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sa)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ba)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wa)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ta)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ea)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Aa)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ca)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ra)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ia)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pa)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===La)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ir||n===Da||n===Ua)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ir)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Da)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ua)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jl||n===Na||n===Fa||n===Oa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ir)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function B0(i,e){function t(p,c){p.matrixAutoUpdate===!0&&p.updateMatrix(),c.value.copy(p.matrix)}function n(p,c){c.color.getRGB(p.fogColor.value,tc(i)),c.isFog?(p.fogNear.value=c.near,p.fogFar.value=c.far):c.isFogExp2&&(p.fogDensity.value=c.density)}function s(p,c,y,b,S){c.isMeshBasicMaterial||c.isMeshLambertMaterial?r(p,c):c.isMeshToonMaterial?(r(p,c),d(p,c)):c.isMeshPhongMaterial?(r(p,c),u(p,c)):c.isMeshStandardMaterial?(r(p,c),f(p,c),c.isMeshPhysicalMaterial&&m(p,c,S)):c.isMeshMatcapMaterial?(r(p,c),v(p,c)):c.isMeshDepthMaterial?r(p,c):c.isMeshDistanceMaterial?(r(p,c),x(p,c)):c.isMeshNormalMaterial?r(p,c):c.isLineBasicMaterial?(o(p,c),c.isLineDashedMaterial&&a(p,c)):c.isPointsMaterial?l(p,c,y,b):c.isSpriteMaterial?h(p,c):c.isShadowMaterial?(p.color.value.copy(c.color),p.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function r(p,c){p.opacity.value=c.opacity,c.color&&p.diffuse.value.copy(c.color),c.emissive&&p.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(p.map.value=c.map,t(c.map,p.mapTransform)),c.alphaMap&&(p.alphaMap.value=c.alphaMap,t(c.alphaMap,p.alphaMapTransform)),c.bumpMap&&(p.bumpMap.value=c.bumpMap,t(c.bumpMap,p.bumpMapTransform),p.bumpScale.value=c.bumpScale,c.side===tn&&(p.bumpScale.value*=-1)),c.normalMap&&(p.normalMap.value=c.normalMap,t(c.normalMap,p.normalMapTransform),p.normalScale.value.copy(c.normalScale),c.side===tn&&p.normalScale.value.negate()),c.displacementMap&&(p.displacementMap.value=c.displacementMap,t(c.displacementMap,p.displacementMapTransform),p.displacementScale.value=c.displacementScale,p.displacementBias.value=c.displacementBias),c.emissiveMap&&(p.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,p.emissiveMapTransform)),c.specularMap&&(p.specularMap.value=c.specularMap,t(c.specularMap,p.specularMapTransform)),c.alphaTest>0&&(p.alphaTest.value=c.alphaTest);let y=e.get(c),b=y.envMap,S=y.envMapRotation;b&&(p.envMap.value=b,os.copy(S),os.x*=-1,os.y*=-1,os.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),p.envMapRotation.value.setFromMatrix4(O0.makeRotationFromEuler(os)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=c.reflectivity,p.ior.value=c.ior,p.refractionRatio.value=c.refractionRatio),c.lightMap&&(p.lightMap.value=c.lightMap,p.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,p.lightMapTransform)),c.aoMap&&(p.aoMap.value=c.aoMap,p.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,p.aoMapTransform))}function o(p,c){p.diffuse.value.copy(c.color),p.opacity.value=c.opacity,c.map&&(p.map.value=c.map,t(c.map,p.mapTransform))}function a(p,c){p.dashSize.value=c.dashSize,p.totalSize.value=c.dashSize+c.gapSize,p.scale.value=c.scale}function l(p,c,y,b){p.diffuse.value.copy(c.color),p.opacity.value=c.opacity,p.size.value=c.size*y,p.scale.value=b*.5,c.map&&(p.map.value=c.map,t(c.map,p.uvTransform)),c.alphaMap&&(p.alphaMap.value=c.alphaMap,t(c.alphaMap,p.alphaMapTransform)),c.alphaTest>0&&(p.alphaTest.value=c.alphaTest)}function h(p,c){p.diffuse.value.copy(c.color),p.opacity.value=c.opacity,p.rotation.value=c.rotation,c.map&&(p.map.value=c.map,t(c.map,p.mapTransform)),c.alphaMap&&(p.alphaMap.value=c.alphaMap,t(c.alphaMap,p.alphaMapTransform)),c.alphaTest>0&&(p.alphaTest.value=c.alphaTest)}function u(p,c){p.specular.value.copy(c.specular),p.shininess.value=Math.max(c.shininess,1e-4)}function d(p,c){c.gradientMap&&(p.gradientMap.value=c.gradientMap)}function f(p,c){p.metalness.value=c.metalness,c.metalnessMap&&(p.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,p.metalnessMapTransform)),p.roughness.value=c.roughness,c.roughnessMap&&(p.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,p.roughnessMapTransform)),c.envMap&&(p.envMapIntensity.value=c.envMapIntensity)}function m(p,c,y){p.ior.value=c.ior,c.sheen>0&&(p.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),p.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(p.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,p.sheenColorMapTransform)),c.sheenRoughnessMap&&(p.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,p.sheenRoughnessMapTransform))),c.clearcoat>0&&(p.clearcoat.value=c.clearcoat,p.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(p.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,p.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(p.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===tn&&p.clearcoatNormalScale.value.negate())),c.dispersion>0&&(p.dispersion.value=c.dispersion),c.iridescence>0&&(p.iridescence.value=c.iridescence,p.iridescenceIOR.value=c.iridescenceIOR,p.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(p.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,p.iridescenceMapTransform)),c.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),c.transmission>0&&(p.transmission.value=c.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),c.transmissionMap&&(p.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,p.transmissionMapTransform)),p.thickness.value=c.thickness,c.thicknessMap&&(p.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=c.attenuationDistance,p.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(p.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(p.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=c.specularIntensity,p.specularColor.value.copy(c.specularColor),c.specularColorMap&&(p.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,p.specularColorMapTransform)),c.specularIntensityMap&&(p.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,c){c.matcap&&(p.matcap.value=c.matcap)}function x(p,c){let y=e.get(c).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function z0(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let S=b.program;n.uniformBlockBinding(y,S)}function h(y,b){let S=s[y.id];S===void 0&&(v(y),S=u(y),s[y.id]=S,y.addEventListener("dispose",p));let P=b.program;n.updateUBOMapping(y,P);let E=e.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function u(y){let b=d();y.__bindingPointIndex=b;let S=i.createBuffer(),P=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,P,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,S),S}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let b=s[y.id],S=y.uniforms,P=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,I=S.length;E<I;E++){let N=Array.isArray(S[E])?S[E]:[S[E]];for(let w=0,T=N.length;w<T;w++){let L=N[w];if(m(L,E,w,P)===!0){let G=L.__offset,W=Array.isArray(L.value)?L.value:[L.value],X=0;for(let K=0;K<W.length;K++){let H=W[K],de=x(H);typeof H=="number"||typeof H=="boolean"?(L.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,G+X,L.__data)):H.isMatrix3?(L.__data[0]=H.elements[0],L.__data[1]=H.elements[1],L.__data[2]=H.elements[2],L.__data[3]=0,L.__data[4]=H.elements[3],L.__data[5]=H.elements[4],L.__data[6]=H.elements[5],L.__data[7]=0,L.__data[8]=H.elements[6],L.__data[9]=H.elements[7],L.__data[10]=H.elements[8],L.__data[11]=0):(H.toArray(L.__data,X),X+=de.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,b,S,P){let E=y.value,I=b+"_"+S;if(P[I]===void 0)return typeof E=="number"||typeof E=="boolean"?P[I]=E:P[I]=E.clone(),!0;{let N=P[I];if(typeof E=="number"||typeof E=="boolean"){if(N!==E)return P[I]=E,!0}else if(N.equals(E)===!1)return N.copy(E),!0}return!1}function v(y){let b=y.uniforms,S=0,P=16;for(let I=0,N=b.length;I<N;I++){let w=Array.isArray(b[I])?b[I]:[b[I]];for(let T=0,L=w.length;T<L;T++){let G=w[T],W=Array.isArray(G.value)?G.value:[G.value];for(let X=0,K=W.length;X<K;X++){let H=W[X],de=x(H),$=S%P,le=$%de.boundary,ve=$+le;S+=le,ve!==0&&P-ve<de.storage&&(S+=P-ve),G.__data=new Float32Array(de.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=S,S+=de.storage}}}let E=S%P;return E>0&&(S+=P-E),y.__size=S,y.__cache={},this}function x(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function p(y){let b=y.target;b.removeEventListener("dispose",p);let S=o.indexOf(b.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function c(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:h,dispose:c}}var ff,pf,mf,gf,xf,vf,_f,yf,Mf,Sf,bf,wf,Tf,Ef,Af,Cf,Rf,If,Pf,Lf,Df,Uf,Nf,Ff,Of,Bf,zf,kf,Vf,Hf,Gf,Wf,Xf,qf,Yf,Zf,Jf,$f,Kf,Qf,jf,ep,tp,np,ip,sp,rp,op,ap,lp,cp,hp,up,dp,fp,pp,mp,gp,xp,vp,_p,yp,Mp,Sp,bp,wp,Tp,Ep,Ap,Cp,Rp,Ip,Pp,Lp,Dp,Up,Np,Fp,Op,Bp,zp,kp,Vp,Hp,Gp,Wp,Xp,qp,Yp,Zp,Jp,$p,Kp,Qp,jp,em,tm,nm,im,sm,rm,om,am,lm,cm,hm,um,dm,fm,pm,mm,gm,xm,vm,_m,ym,Mm,Sm,bm,wm,Tm,Em,Am,Cm,Rm,Im,Pm,Lm,Dm,Um,Nm,Fm,Om,Bm,zm,km,Vm,Hm,Gm,Wm,Xm,at,ye,jn,Ba,rs,qm,Vs,jh,ls,oc,eu,ac,lc,cc,hc,as,ks,tu,jm,Va,bu,ru,wu,Tu,Eu,ou,au,lu,cu,hu,dc,fc,pc,uc,Hs,$g,Kg,fu,ka,o0,a0,c0,x0,gc,xc,w0,C0,R0,P0,Ha,N0,F0,vc,_c,os,O0,Ga,Xa=Yn(()=>{rc();rc();ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pf=`#ifdef USE_ALPHAHASH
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
#endif`,mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_f=`#ifdef USE_AOMAP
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
#endif`,yf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mf=`#ifdef USE_BATCHING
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
#endif`,Sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ef=`#ifdef USE_IRIDESCENCE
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
#endif`,Af=`#ifdef USE_BUMPMAP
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
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ff=`#define PI 3.141592653589793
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
} // validated`,Of=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bf=`vec3 transformedNormal = objectNormal;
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
#endif`,kf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xf=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ep=`#ifdef USE_GRADIENTMAP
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
}`,tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sp=`uniform bool receiveShadow;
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
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hp=`PhysicalMaterial material;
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
#endif`,up=`struct PhysicalMaterial {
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
}`,dp=`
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
#endif`,fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sp=`#if defined( USE_POINTS_UV )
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
#endif`,bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ep=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ap=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`#ifdef USE_MORPHTARGETS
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
#endif`,Rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Np=`#ifdef USE_NORMALMAP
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
#endif`,Fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bp=`#ifdef USE_CLEARCOATMAP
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
#endif`,kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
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
#endif`,Jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$p=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kp=`float getShadowMask() {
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
}`,Qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,om=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fm=`uniform sampler2D t2D;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`#include <common>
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
}`,_m=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSEDEPTHBUF
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ym=`#define DISTANCE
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
}`,Mm=`#define DISTANCE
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`uniform float scale;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,Am=`uniform vec3 diffuse;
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
}`,Cm=`#define LAMBERT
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
}`,Rm=`#define LAMBERT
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
}`,Im=`#define MATCAP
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
}`,Pm=`#define MATCAP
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
}`,Lm=`#define NORMAL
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
}`,Dm=`#define NORMAL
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
}`,Um=`#define PHONG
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
}`,Nm=`#define PHONG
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
}`,Fm=`#define STANDARD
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
}`,Om=`#define STANDARD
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
}`,Bm=`#define TOON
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
}`,km=`uniform float size;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Hm=`#include <common>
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
}`,Gm=`uniform vec3 color;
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
}`,Wm=`uniform float rotation;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:ff,alphahash_pars_fragment:pf,alphamap_fragment:mf,alphamap_pars_fragment:gf,alphatest_fragment:xf,alphatest_pars_fragment:vf,aomap_fragment:_f,aomap_pars_fragment:yf,batching_pars_vertex:Mf,batching_vertex:Sf,begin_vertex:bf,beginnormal_vertex:wf,bsdfs:Tf,iridescence_fragment:Ef,bumpmap_pars_fragment:Af,clipping_planes_fragment:Cf,clipping_planes_pars_fragment:Rf,clipping_planes_pars_vertex:If,clipping_planes_vertex:Pf,color_fragment:Lf,color_pars_fragment:Df,color_pars_vertex:Uf,color_vertex:Nf,common:Ff,cube_uv_reflection_fragment:Of,defaultnormal_vertex:Bf,displacementmap_pars_vertex:zf,displacementmap_vertex:kf,emissivemap_fragment:Vf,emissivemap_pars_fragment:Hf,colorspace_fragment:Gf,colorspace_pars_fragment:Wf,envmap_fragment:Xf,envmap_common_pars_fragment:qf,envmap_pars_fragment:Yf,envmap_pars_vertex:Zf,envmap_physical_pars_fragment:rp,envmap_vertex:Jf,fog_vertex:$f,fog_pars_vertex:Kf,fog_fragment:Qf,fog_pars_fragment:jf,gradientmap_pars_fragment:ep,lightmap_pars_fragment:tp,lights_lambert_fragment:np,lights_lambert_pars_fragment:ip,lights_pars_begin:sp,lights_toon_fragment:op,lights_toon_pars_fragment:ap,lights_phong_fragment:lp,lights_phong_pars_fragment:cp,lights_physical_fragment:hp,lights_physical_pars_fragment:up,lights_fragment_begin:dp,lights_fragment_maps:fp,lights_fragment_end:pp,logdepthbuf_fragment:mp,logdepthbuf_pars_fragment:gp,logdepthbuf_pars_vertex:xp,logdepthbuf_vertex:vp,map_fragment:_p,map_pars_fragment:yp,map_particle_fragment:Mp,map_particle_pars_fragment:Sp,metalnessmap_fragment:bp,metalnessmap_pars_fragment:wp,morphinstance_vertex:Tp,morphcolor_vertex:Ep,morphnormal_vertex:Ap,morphtarget_pars_vertex:Cp,morphtarget_vertex:Rp,normal_fragment_begin:Ip,normal_fragment_maps:Pp,normal_pars_fragment:Lp,normal_pars_vertex:Dp,normal_vertex:Up,normalmap_pars_fragment:Np,clearcoat_normal_fragment_begin:Fp,clearcoat_normal_fragment_maps:Op,clearcoat_pars_fragment:Bp,iridescence_pars_fragment:zp,opaque_fragment:kp,packing:Vp,premultiplied_alpha_fragment:Hp,project_vertex:Gp,dithering_fragment:Wp,dithering_pars_fragment:Xp,roughnessmap_fragment:qp,roughnessmap_pars_fragment:Yp,shadowmap_pars_fragment:Zp,shadowmap_pars_vertex:Jp,shadowmap_vertex:$p,shadowmask_pars_fragment:Kp,skinbase_vertex:Qp,skinning_pars_vertex:jp,skinning_vertex:em,skinnormal_vertex:tm,specularmap_fragment:nm,specularmap_pars_fragment:im,tonemapping_fragment:sm,tonemapping_pars_fragment:rm,transmission_fragment:om,transmission_pars_fragment:am,uv_pars_fragment:lm,uv_pars_vertex:cm,uv_vertex:hm,worldpos_vertex:um,background_vert:dm,background_frag:fm,backgroundCube_vert:pm,backgroundCube_frag:mm,cube_vert:gm,cube_frag:xm,depth_vert:vm,depth_frag:_m,distanceRGBA_vert:ym,distanceRGBA_frag:Mm,equirect_vert:Sm,equirect_frag:bm,linedashed_vert:wm,linedashed_frag:Tm,meshbasic_vert:Em,meshbasic_frag:Am,meshlambert_vert:Cm,meshlambert_frag:Rm,meshmatcap_vert:Im,meshmatcap_frag:Pm,meshnormal_vert:Lm,meshnormal_frag:Dm,meshphong_vert:Um,meshphong_frag:Nm,meshphysical_vert:Fm,meshphysical_frag:Om,meshtoon_vert:Bm,meshtoon_frag:zm,points_vert:km,points_frag:Vm,shadow_vert:Hm,shadow_frag:Gm,sprite_vert:Wm,sprite_frag:Xm},ye={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},jn={basic:{uniforms:dn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:dn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new xt(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:dn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:dn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:dn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new xt(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:dn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:dn([ye.points,ye.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:dn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:dn([ye.common,ye.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:dn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:dn([ye.sprite,ye.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:dn([ye.common,ye.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:dn([ye.lights,ye.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};jn.physical={uniforms:dn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};Ba={r:0,b:0,g:0},rs=new Un,qm=new St;Vs=4,jh=[.125,.215,.35,.446,.526,.582],ls=20,oc=new Us,eu=new xt,ac=null,lc=0,cc=0,hc=!1,as=(1+Math.sqrt(5))/2,ks=1/as,tu=[new z(-as,ks,0),new z(as,ks,0),new z(-ks,0,as),new z(ks,0,as),new z(0,as,-ks),new z(0,as,ks),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],jm=new z,Va=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=jm}=r;ac=this._renderer.getRenderTarget(),lc=this._renderer.getActiveCubeFace(),cc=this._renderer.getActiveMipmapLevel(),hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ac,lc,cc),this._renderer.xr.enabled=hc,e.scissorTest=!1,za(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ns||e.mapping===is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ac=this._renderer.getRenderTarget(),lc=this._renderer.getActiveCubeFace(),cc=this._renderer.getActiveMipmapLevel(),hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:Qn,format:un,colorSpace:ui,depthBuffer:!1},s=nu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eg(r)),this._blurMaterial=tg(r,e,t)}return s}_compileMaterial(e){let t=new qt(this._lodPlanes[0],e);this._renderer.compile(t,oc)}_sceneToCubeUV(e,t,n,s,r){let l=new cn(90,1,t,n),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,m=d.toneMapping;d.getClearColor(eu),d.toneMapping=mi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let x=new dr({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),p=new qt(new Is,x),c=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,c=!0):(x.color.copy(eu),c=!0);for(let b=0;b<6;b++){let S=b%3;S===0?(l.up.set(0,h[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):S===1?(l.up.set(0,0,h[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,h[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));let P=this._cubeSize;za(s,S*P,b>2?P:0,P,P),d.setRenderTarget(s),c&&d.render(p,l),d.render(e,l)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=m,d.autoClear=f,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ns||e.mapping===is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=su()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=iu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;za(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,oc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=tu[(s-r-1)%tu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new qt(this._lodPlanes[s],h),f=h.uniforms,m=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ls-1),x=r/v,p=isFinite(r)?1+Math.floor(u*x):ls;p>ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ls}`);let c=[],y=0;for(let I=0;I<ls;++I){let N=I/x,w=Math.exp(-N*N/2);c.push(w),I===0?y+=w:I<p&&(y+=2*w)}for(let I=0;I<c.length;I++)c[I]=c[I]/y;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=c,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=v,f.mipInt.value=b-n;let S=this._sizeLods[s],P=3*S*(s>b-Vs?s-b+Vs:0),E=4*(this._cubeSize-S);za(t,P,E,3*S,2*S),l.setRenderTarget(t),l.render(d,oc)}};bu=new en,ru=new Fi(1,1),wu=new cr,Tu=new Po,Eu=new gr,ou=[],au=[],lu=new Float32Array(16),cu=new Float32Array(9),hu=new Float32Array(4);dc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cg(t.type)}},fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zg(t.type)}},pc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},uc=/(\w+)(\])?(\[|\.)?/g;Hs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Jg(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};$g=37297,Kg=0;fu=new rt;ka=new z;o0=/^[ \t]*#include +<([\w\d./]+)>/gm;a0=new Map;c0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;x0=0,gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xc(e),t.set(e,n)),n}},xc=class{constructor(e){this.id=x0++,this.code=e,this.usedTimes=0}};w0=0;C0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R0=`uniform sampler2D shadow_pass;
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
}`;P0={[Jo]:$o,[Ko]:ea,[Qo]:ta,[hi]:jo,[$o]:Jo,[ea]:Ko,[ta]:Qo,[jo]:hi};Ha=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}},N0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F0=`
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

}`,vc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nn({vertexShader:N0,fragmentShader:F0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qt(new Mr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_c=class extends di{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,u=null,d=null,f=null,m=null,v=null,x=new vc,p={},c=t.getContextAttributes(),y=null,b=null,S=[],P=[],E=new ut,I=null,N=new cn;N.viewport=new bt;let w=new cn;w.viewport=new bt;let T=[N,w],L=new qo,G=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let se=S[J];return se===void 0&&(se=new Ps,S[J]=se),se.getTargetRaySpace()},this.getControllerGrip=function(J){let se=S[J];return se===void 0&&(se=new Ps,S[J]=se),se.getGripSpace()},this.getHand=function(J){let se=S[J];return se===void 0&&(se=new Ps,S[J]=se),se.getHandSpace()};function X(J){let se=P.indexOf(J.inputSource);if(se===-1)return;let re=S[se];re!==void 0&&(re.update(J.inputSource,J.frame,h||o),re.dispatchEvent({type:J.type,data:J.inputSource}))}function K(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",H);for(let J=0;J<S.length;J++){let se=P[J];se!==null&&(P[J]=null,S[J].disconnect(se))}G=null,W=null,x.reset();for(let J in p)delete p[J];e.setRenderTarget(y),m=null,f=null,d=null,s=null,b=null,ft.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(J){h=J},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",K),s.addEventListener("inputsourceschange",H),c.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(E),typeof XRWebGLBinding<"u"&&(d=new XRWebGLBinding(s,t)),d!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,Ue=null,Ae=null;c.depth&&(Ae=c.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=c.stencil?Bs:Cs,Ue=c.stencil?Os:Gn);let ze={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};f=d.createProjectionLayer(ze),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new wn(f.textureWidth,f.textureHeight,{format:un,type:Kn,depthTexture:new Fi(f.textureWidth,f.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:c.stencil,colorSpace:e.outputColorSpace,samples:c.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let re={antialias:c.antialias,alpha:!0,depth:c.depth,stencil:c.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new wn(m.framebufferWidth,m.framebufferHeight,{format:un,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:c.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),ft.setContext(s),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(J){for(let se=0;se<J.removed.length;se++){let re=J.removed[se],Ue=P.indexOf(re);Ue>=0&&(P[Ue]=null,S[Ue].disconnect(re))}for(let se=0;se<J.added.length;se++){let re=J.added[se],Ue=P.indexOf(re);if(Ue===-1){for(let ze=0;ze<S.length;ze++)if(ze>=P.length){P.push(re),Ue=ze;break}else if(P[ze]===null){P[ze]=re,Ue=ze;break}if(Ue===-1)break}let Ae=S[Ue];Ae&&Ae.connect(re)}}let de=new z,$=new z;function le(J,se,re){de.setFromMatrixPosition(se.matrixWorld),$.setFromMatrixPosition(re.matrixWorld);let Ue=de.distanceTo($),Ae=se.projectionMatrix.elements,ze=re.projectionMatrix.elements,gt=Ae[14]/(Ae[10]-1),st=Ae[14]/(Ae[10]+1),U=(Ae[9]+1)/Ae[5],Ye=(Ae[9]-1)/Ae[5],_e=(Ae[8]-1)/Ae[0],tt=(ze[8]+1)/ze[0],Me=gt*_e,Le=gt*tt,be=Ue/(-_e+tt),Ne=be*-_e;if(se.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ne),J.translateZ(be),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ae[10]===-1)J.projectionMatrix.copy(se.projectionMatrix),J.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let lt=gt+be,nt=st+be,C=Me-Ne,M=Le+(Ue-Ne),k=U*st/nt*lt,Y=Ye*st/nt*lt;J.projectionMatrix.makePerspective(C,M,k,Y,lt,nt),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ve(J,se){se===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(se.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let se=J.near,re=J.far;x.texture!==null&&(x.depthNear>0&&(se=x.depthNear),x.depthFar>0&&(re=x.depthFar)),L.near=w.near=N.near=se,L.far=w.far=N.far=re,(G!==L.near||W!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),G=L.near,W=L.far),L.layers.mask=J.layers.mask|6,N.layers.mask=L.layers.mask&3,w.layers.mask=L.layers.mask&5;let Ue=J.parent,Ae=L.cameras;ve(L,Ue);for(let ze=0;ze<Ae.length;ze++)ve(Ae[ze],Ue);Ae.length===2?le(L,N,w):L.projectionMatrix.copy(N.projectionMatrix),Se(J,L,Ue)};function Se(J,se,re){re===null?J.matrix.copy(se.matrixWorld):(J.matrix.copy(re.matrixWorld),J.matrix.invert(),J.matrix.multiply(se.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(se.projectionMatrix),J.projectionMatrixInverse.copy(se.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Co*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(L)},this.getCameraTexture=function(J){return p[J]};let We=null;function et(J,se){if(u=se.getViewerPose(h||o),v=se,u!==null){let re=u.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let Ue=!1;re.length!==L.cameras.length&&(L.cameras.length=0,Ue=!0);for(let st=0;st<re.length;st++){let U=re[st],Ye=null;if(m!==null)Ye=m.getViewport(U);else{let tt=d.getViewSubImage(f,U);Ye=tt.viewport,st===0&&(e.setRenderTargetTextures(b,tt.colorTexture,tt.depthStencilTexture),e.setRenderTarget(b))}let _e=T[st];_e===void 0&&(_e=new cn,_e.layers.enable(st),_e.viewport=new bt,T[st]=_e),_e.matrix.fromArray(U.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(U.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),st===0&&(L.matrix.copy(_e.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ue===!0&&L.cameras.push(_e)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){let st=d.getDepthInformation(re[0]);st&&st.isValid&&st.texture&&x.init(st,s.renderState)}if(Ae&&Ae.includes("camera-access")&&(e.state.unbindTexture(),d))for(let st=0;st<re.length;st++){let U=re[st].camera;if(U){let Ye=p[U];Ye||(Ye=new Ha,p[U]=Ye);let _e=d.getCameraImage(U);Ye.sourceTexture=_e}}}for(let re=0;re<S.length;re++){let Ue=P[re],Ae=S[re];Ue!==null&&Ae!==void 0&&Ae.update(Ue,se,h||o)}We&&We(J,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),v=null}let ft=new Su;ft.setAnimationLoop(et),this.setAnimationLoop=function(J){We=J},this.dispose=function(){}}},os=new Un,O0=new St;Ga=class{constructor(e={}){let{canvas:t=Zh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let v=new Uint32Array(4),x=new Int32Array(4),p=null,c=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,P=!1;this._outputColorSpace=gn;let E=0,I=0,N=null,w=-1,T=null,L=new bt,G=new bt,W=null,X=new xt(0),K=0,H=t.width,de=t.height,$=1,le=null,ve=null,Se=new bt(0,0,H,de),We=new bt(0,0,H,de),et=!1,ft=new es,J=!1,se=!1,re=new St,Ue=new z,Ae=new bt,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function st(){return N===null?$:1}let U=n;function Ye(g,A){return t.getContext(g,A)}try{let g={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"179"}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",ie,!1),U===null){let A="webgl2";if(U=Ye(A,g),U===null)throw Ye(A)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(g){throw console.error("THREE.WebGLRenderer: "+g.message),g}let _e,tt,Me,Le,be,Ne,lt,nt,C,M,k,Y,ne,q,Te,ce,Q,Re,oe,me,Oe,Ie,ge,Ze;function O(){_e=new ig(U),_e.init(),Ie=new U0(U,_e),tt=new $m(U,_e,e,Ie),Me=new L0(U,_e),tt.reversedDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),Le=new og(U),be=new _0,Ne=new D0(U,_e,Me,be,tt,Ie,Le),lt=new Qm(S),nt=new ng(S),C=new df(U),ge=new Zm(U,C),M=new sg(U,C,Le,ge),k=new lg(U,M,C,Le),oe=new ag(U,tt,Ne),ce=new Km(be),Y=new v0(S,lt,nt,_e,tt,ge,ce),ne=new B0(S,be),q=new M0,Te=new A0(_e),Re=new Ym(S,lt,nt,Me,k,m,l),Q=new I0(S,k,tt),Ze=new z0(U,Le,tt,Me),me=new Jm(U,_e,Le),Oe=new rg(U,_e,Le),Le.programs=Y.programs,S.capabilities=tt,S.extensions=_e,S.properties=be,S.renderLists=q,S.shadowMap=Q,S.state=Me,S.info=Le}O();let ue=new _c(S,U);this.xr=ue,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let g=_e.get("WEBGL_lose_context");g&&g.loseContext()},this.forceContextRestore=function(){let g=_e.get("WEBGL_lose_context");g&&g.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(g){g!==void 0&&($=g,this.setSize(H,de,!1))},this.getSize=function(g){return g.set(H,de)},this.setSize=function(g,A,D=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=g,de=A,t.width=Math.floor(g*$),t.height=Math.floor(A*$),D===!0&&(t.style.width=g+"px",t.style.height=A+"px"),this.setViewport(0,0,g,A)},this.getDrawingBufferSize=function(g){return g.set(H*$,de*$).floor()},this.setDrawingBufferSize=function(g,A,D){H=g,de=A,$=D,t.width=Math.floor(g*D),t.height=Math.floor(A*D),this.setViewport(0,0,g,A)},this.getCurrentViewport=function(g){return g.copy(L)},this.getViewport=function(g){return g.copy(Se)},this.setViewport=function(g,A,D,F){g.isVector4?Se.set(g.x,g.y,g.z,g.w):Se.set(g,A,D,F),Me.viewport(L.copy(Se).multiplyScalar($).round())},this.getScissor=function(g){return g.copy(We)},this.setScissor=function(g,A,D,F){g.isVector4?We.set(g.x,g.y,g.z,g.w):We.set(g,A,D,F),Me.scissor(G.copy(We).multiplyScalar($).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(g){Me.setScissorTest(et=g)},this.setOpaqueSort=function(g){le=g},this.setTransparentSort=function(g){ve=g},this.getClearColor=function(g){return g.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(g=!0,A=!0,D=!0){let F=0;if(g){let R=!1;if(N!==null){let V=N.texture.format;R=V===ua||V===ha||V===ca}if(R){let V=N.texture.type,te=V===Kn||V===Gn||V===Fs||V===Os||V===oa||V===aa,he=Re.getClearColor(),Z=Re.getClearAlpha(),ee=he.r,fe=he.g,xe=he.b;te?(v[0]=ee,v[1]=fe,v[2]=xe,v[3]=Z,U.clearBufferuiv(U.COLOR,0,v)):(x[0]=ee,x[1]=fe,x[2]=xe,x[3]=Z,U.clearBufferiv(U.COLOR,0,x))}else F|=U.COLOR_BUFFER_BIT}A&&(F|=U.DEPTH_BUFFER_BIT),D&&(F|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),Re.dispose(),q.dispose(),Te.dispose(),be.dispose(),lt.dispose(),nt.dispose(),k.dispose(),ge.dispose(),Ze.dispose(),Y.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Ft),ue.removeEventListener("sessionend",Si),ae.stop()};function pe(g){g.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let g=Le.autoReset,A=Q.enabled,D=Q.autoUpdate,F=Q.needsUpdate,R=Q.type;O(),Le.autoReset=g,Q.enabled=A,Q.autoUpdate=D,Q.needsUpdate=F,Q.type=R}function ie(g){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",g.statusMessage)}function j(g){let A=g.target;A.removeEventListener("dispose",j),Ee(A)}function Ee(g){Xe(g),be.remove(g)}function Xe(g){let A=be.get(g).programs;A!==void 0&&(A.forEach(function(D){Y.releaseProgram(D)}),g.isShaderMaterial&&Y.releaseShaderCache(g))}this.renderBufferDirect=function(g,A,D,F,R,V){A===null&&(A=ze);let te=R.isMesh&&R.matrixWorld.determinant()<0,he=zt(g,A,D,F,R);Me.setMaterial(F,te);let Z=D.index,ee=1;if(F.wireframe===!0){if(Z=M.getWireframeAttribute(D),Z===void 0)return;ee=2}let fe=D.drawRange,xe=D.attributes.position,Pe=fe.start*ee,Ge=(fe.start+fe.count)*ee;V!==null&&(Pe=Math.max(Pe,V.start*ee),Ge=Math.min(Ge,(V.start+V.count)*ee)),Z!==null?(Pe=Math.max(Pe,0),Ge=Math.min(Ge,Z.count)):xe!=null&&(Pe=Math.max(Pe,0),Ge=Math.min(Ge,xe.count));let Je=Ge-Pe;if(Je<0||Je===1/0)return;ge.setup(R,F,he,D,Z);let Qe,ct=me;if(Z!==null&&(Qe=C.get(Z),ct=Oe,ct.setIndex(Qe)),R.isMesh)F.wireframe===!0?(Me.setLineWidth(F.wireframeLinewidth*st()),ct.setMode(U.LINES)):ct.setMode(U.TRIANGLES);else if(R.isLine){let De=F.linewidth;De===void 0&&(De=1),Me.setLineWidth(De*st()),R.isLineSegments?ct.setMode(U.LINES):R.isLineLoop?ct.setMode(U.LINE_LOOP):ct.setMode(U.LINE_STRIP)}else R.isPoints?ct.setMode(U.POINTS):R.isSprite&&ct.setMode(U.TRIANGLES);if(R.isBatchedMesh)if(R._multiDrawInstances!==null)$i("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount,R._multiDrawInstances);else if(_e.get("WEBGL_multi_draw"))ct.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{let De=R._multiDrawStarts,Fe=R._multiDrawCounts,je=R._multiDrawCount,kt=Z?C.get(Z).bytesPerElement:1,Mn=be.get(F).currentProgram.getUniforms();for(let Et=0;Et<je;Et++)Mn.setValue(U,"_gl_DrawID",Et),ct.render(De[Et]/kt,Fe[Et])}else if(R.isInstancedMesh)ct.renderInstances(Pe,Je,R.count);else if(D.isInstancedBufferGeometry){let De=D._maxInstanceCount!==void 0?D._maxInstanceCount:1/0,Fe=Math.min(D.instanceCount,De);ct.renderInstances(Pe,Je,Fe)}else ct.render(Pe,Je)};function ht(g,A,D){g.transparent===!0&&g.side===Qt&&g.forceSinglePass===!1?(g.side=tn,g.needsUpdate=!0,Ke(g,A,D),g.side=ci,g.needsUpdate=!0,Ke(g,A,D),g.side=Qt):Ke(g,A,D)}this.compile=function(g,A,D=null){D===null&&(D=g),c=Te.get(D),c.init(A),b.push(c),D.traverseVisible(function(R){R.isLight&&R.layers.test(A.layers)&&(c.pushLight(R),R.castShadow&&c.pushShadow(R))}),g!==D&&g.traverseVisible(function(R){R.isLight&&R.layers.test(A.layers)&&(c.pushLight(R),R.castShadow&&c.pushShadow(R))}),c.setupLights();let F=new Set;return g.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;let V=R.material;if(V)if(Array.isArray(V))for(let te=0;te<V.length;te++){let he=V[te];ht(he,D,R),F.add(he)}else ht(V,D,R),F.add(V)}),c=b.pop(),F},this.compileAsync=function(g,A,D=null){let F=this.compile(g,A,D);return new Promise(R=>{function V(){if(F.forEach(function(te){be.get(te).currentProgram.isReady()&&F.delete(te)}),F.size===0){R(g);return}setTimeout(V,10)}_e.get("KHR_parallel_shader_compile")!==null?V():setTimeout(V,10)})};let ot=null;function Gt(g){ot&&ot(g)}function Ft(){ae.stop()}function Si(){ae.start()}let ae=new Su;ae.setAnimationLoop(Gt),typeof self<"u"&&ae.setContext(self),this.setAnimationLoop=function(g){ot=g,ue.setAnimationLoop(g),g===null?ae.stop():ae.start()},ue.addEventListener("sessionstart",Ft),ue.addEventListener("sessionend",Si),this.render=function(g,A){if(A!==void 0&&A.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(A),A=ue.getCamera()),g.isScene===!0&&g.onBeforeRender(S,g,A,N),c=Te.get(g,b.length),c.init(A),b.push(c),re.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),ft.setFromProjectionMatrix(re,Vn,A.reversedDepth),se=this.localClippingEnabled,J=ce.init(this.clippingPlanes,se),p=q.get(g,y.length),p.init(),y.push(p),ue.enabled===!0&&ue.isPresenting===!0){let V=S.xr.getDepthSensingMesh();V!==null&&Ce(V,A,-1/0,S.sortObjects)}Ce(g,A,0,S.sortObjects),p.finish(),S.sortObjects===!0&&p.sort(le,ve),gt=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,gt&&Re.addToRenderList(p,g),this.info.render.frame++,J===!0&&ce.beginShadows();let D=c.state.shadowsArray;Q.render(D,g,A),J===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let F=p.opaque,R=p.transmissive;if(c.setupLights(),A.isArrayCamera){let V=A.cameras;if(R.length>0)for(let te=0,he=V.length;te<he;te++){let Z=V[te];Ve(F,R,g,Z)}gt&&Re.render(g);for(let te=0,he=V.length;te<he;te++){let Z=V[te];Be(p,g,Z,Z.viewport)}}else R.length>0&&Ve(F,R,g,A),gt&&Re.render(g),Be(p,g,A);N!==null&&I===0&&(Ne.updateMultisampleRenderTarget(N),Ne.updateRenderTargetMipmap(N)),g.isScene===!0&&g.onAfterRender(S,g,A),ge.resetDefaultState(),w=-1,T=null,b.pop(),b.length>0?(c=b[b.length-1],J===!0&&ce.setGlobalState(S.clippingPlanes,c.state.camera)):c=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Ce(g,A,D,F){if(g.visible===!1)return;if(g.layers.test(A.layers)){if(g.isGroup)D=g.renderOrder;else if(g.isLOD)g.autoUpdate===!0&&g.update(A);else if(g.isLight)c.pushLight(g),g.castShadow&&c.pushShadow(g);else if(g.isSprite){if(!g.frustumCulled||ft.intersectsSprite(g)){F&&Ae.setFromMatrixPosition(g.matrixWorld).applyMatrix4(re);let te=k.update(g),he=g.material;he.visible&&p.push(g,te,he,D,Ae.z,null)}}else if((g.isMesh||g.isLine||g.isPoints)&&(!g.frustumCulled||ft.intersectsObject(g))){let te=k.update(g),he=g.material;if(F&&(g.boundingSphere!==void 0?(g.boundingSphere===null&&g.computeBoundingSphere(),Ae.copy(g.boundingSphere.center)):(te.boundingSphere===null&&te.computeBoundingSphere(),Ae.copy(te.boundingSphere.center)),Ae.applyMatrix4(g.matrixWorld).applyMatrix4(re)),Array.isArray(he)){let Z=te.groups;for(let ee=0,fe=Z.length;ee<fe;ee++){let xe=Z[ee],Pe=he[xe.materialIndex];Pe&&Pe.visible&&p.push(g,te,Pe,D,Ae.z,xe)}}else he.visible&&p.push(g,te,he,D,Ae.z,null)}}let V=g.children;for(let te=0,he=V.length;te<he;te++)Ce(V[te],A,D,F)}function Be(g,A,D,F){let R=g.opaque,V=g.transmissive,te=g.transparent;c.setupLightsView(D),J===!0&&ce.setGlobalState(S.clippingPlanes,D),F&&Me.viewport(L.copy(F)),R.length>0&&$e(R,A,D),V.length>0&&$e(V,A,D),te.length>0&&$e(te,A,D),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Ve(g,A,D,F){if((D.isScene===!0?D.overrideMaterial:null)!==null)return;c.state.transmissionRenderTarget[F.id]===void 0&&(c.state.transmissionRenderTarget[F.id]=new wn(1,1,{generateMipmaps:!0,type:_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float")?Qn:Kn,minFilter:An,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let V=c.state.transmissionRenderTarget[F.id],te=F.viewport||L;V.setSize(te.z*S.transmissionResolutionScale,te.w*S.transmissionResolutionScale);let he=S.getRenderTarget(),Z=S.getActiveCubeFace(),ee=S.getActiveMipmapLevel();S.setRenderTarget(V),S.getClearColor(X),K=S.getClearAlpha(),K<1&&S.setClearColor(16777215,.5),S.clear(),gt&&Re.render(D);let fe=S.toneMapping;S.toneMapping=mi;let xe=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),c.setupLightsView(F),J===!0&&ce.setGlobalState(S.clippingPlanes,F),$e(g,D,F),Ne.updateMultisampleRenderTarget(V),Ne.updateRenderTargetMipmap(V),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let Ge=0,Je=A.length;Ge<Je;Ge++){let Qe=A[Ge],ct=Qe.object,De=Qe.geometry,Fe=Qe.material,je=Qe.group;if(Fe.side===Qt&&ct.layers.test(F.layers)){let kt=Fe.side;Fe.side=tn,Fe.needsUpdate=!0,it(ct,D,F,De,Fe,je),Fe.side=kt,Fe.needsUpdate=!0,Pe=!0}}Pe===!0&&(Ne.updateMultisampleRenderTarget(V),Ne.updateRenderTargetMipmap(V))}S.setRenderTarget(he,Z,ee),S.setClearColor(X,K),xe!==void 0&&(F.viewport=xe),S.toneMapping=fe}function $e(g,A,D){let F=A.isScene===!0?A.overrideMaterial:null;for(let R=0,V=g.length;R<V;R++){let te=g[R],he=te.object,Z=te.geometry,ee=te.group,fe=te.material;fe.allowOverride===!0&&F!==null&&(fe=F),he.layers.test(D.layers)&&it(he,A,D,Z,fe,ee)}}function it(g,A,D,F,R,V){g.onBeforeRender(S,A,D,F,R,V),g.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,g.matrixWorld),g.normalMatrix.getNormalMatrix(g.modelViewMatrix),R.onBeforeRender(S,A,D,F,g,V),R.transparent===!0&&R.side===Qt&&R.forceSinglePass===!1?(R.side=tn,R.needsUpdate=!0,S.renderBufferDirect(D,A,F,R,g,V),R.side=ci,R.needsUpdate=!0,S.renderBufferDirect(D,A,F,R,g,V),R.side=Qt):S.renderBufferDirect(D,A,F,R,g,V),g.onAfterRender(S,A,D,F,R,V)}function Ke(g,A,D){A.isScene!==!0&&(A=ze);let F=be.get(g),R=c.state.lights,V=c.state.shadowsArray,te=R.state.version,he=Y.getParameters(g,R.state,V,A,D),Z=Y.getProgramCacheKey(he),ee=F.programs;F.environment=g.isMeshStandardMaterial?A.environment:null,F.fog=A.fog,F.envMap=(g.isMeshStandardMaterial?nt:lt).get(g.envMap||F.environment),F.envMapRotation=F.environment!==null&&g.envMap===null?A.environmentRotation:g.envMapRotation,ee===void 0&&(g.addEventListener("dispose",j),ee=new Map,F.programs=ee);let fe=ee.get(Z);if(fe!==void 0){if(F.currentProgram===fe&&F.lightsStateVersion===te)return Rt(g,he),fe}else he.uniforms=Y.getUniforms(g),g.onBeforeCompile(he,S),fe=Y.acquireProgram(he,Z),ee.set(Z,fe),F.uniforms=he.uniforms;let xe=F.uniforms;return(!g.isShaderMaterial&&!g.isRawShaderMaterial||g.clipping===!0)&&(xe.clippingPlanes=ce.uniform),Rt(g,he),F.needsLights=Ot(g),F.lightsStateVersion=te,F.needsLights&&(xe.ambientLightColor.value=R.state.ambient,xe.lightProbe.value=R.state.probe,xe.directionalLights.value=R.state.directional,xe.directionalLightShadows.value=R.state.directionalShadow,xe.spotLights.value=R.state.spot,xe.spotLightShadows.value=R.state.spotShadow,xe.rectAreaLights.value=R.state.rectArea,xe.ltc_1.value=R.state.rectAreaLTC1,xe.ltc_2.value=R.state.rectAreaLTC2,xe.pointLights.value=R.state.point,xe.pointLightShadows.value=R.state.pointShadow,xe.hemisphereLights.value=R.state.hemi,xe.directionalShadowMap.value=R.state.directionalShadowMap,xe.directionalShadowMatrix.value=R.state.directionalShadowMatrix,xe.spotShadowMap.value=R.state.spotShadowMap,xe.spotLightMatrix.value=R.state.spotLightMatrix,xe.spotLightMap.value=R.state.spotLightMap,xe.pointShadowMap.value=R.state.pointShadowMap,xe.pointShadowMatrix.value=R.state.pointShadowMatrix),F.currentProgram=fe,F.uniformsList=null,fe}function wt(g){if(g.uniformsList===null){let A=g.currentProgram.getUniforms();g.uniformsList=Hs.seqWithValue(A.seq,g.uniforms)}return g.uniformsList}function Rt(g,A){let D=be.get(g);D.outputColorSpace=A.outputColorSpace,D.batching=A.batching,D.batchingColor=A.batchingColor,D.instancing=A.instancing,D.instancingColor=A.instancingColor,D.instancingMorph=A.instancingMorph,D.skinning=A.skinning,D.morphTargets=A.morphTargets,D.morphNormals=A.morphNormals,D.morphColors=A.morphColors,D.morphTargetsCount=A.morphTargetsCount,D.numClippingPlanes=A.numClippingPlanes,D.numIntersection=A.numClipIntersection,D.vertexAlphas=A.vertexAlphas,D.vertexTangents=A.vertexTangents,D.toneMapping=A.toneMapping}function zt(g,A,D,F,R){A.isScene!==!0&&(A=ze),Ne.resetTextureUnits();let V=A.fog,te=F.isMeshStandardMaterial?A.environment:null,he=N===null?S.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ui,Z=(F.isMeshStandardMaterial?nt:lt).get(F.envMap||te),ee=F.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,fe=!!D.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),xe=!!D.morphAttributes.position,Pe=!!D.morphAttributes.normal,Ge=!!D.morphAttributes.color,Je=mi;F.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Je=S.toneMapping);let Qe=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ct=Qe!==void 0?Qe.length:0,De=be.get(F),Fe=c.state.lights;if(J===!0&&(se===!0||g!==T)){let mn=g===T&&F.id===w;ce.setState(F,g,mn)}let je=!1;F.version===De.__version?(De.needsLights&&De.lightsStateVersion!==Fe.state.version||De.outputColorSpace!==he||R.isBatchedMesh&&De.batching===!1||!R.isBatchedMesh&&De.batching===!0||R.isBatchedMesh&&De.batchingColor===!0&&R.colorTexture===null||R.isBatchedMesh&&De.batchingColor===!1&&R.colorTexture!==null||R.isInstancedMesh&&De.instancing===!1||!R.isInstancedMesh&&De.instancing===!0||R.isSkinnedMesh&&De.skinning===!1||!R.isSkinnedMesh&&De.skinning===!0||R.isInstancedMesh&&De.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&De.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&De.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&De.instancingMorph===!1&&R.morphTexture!==null||De.envMap!==Z||F.fog===!0&&De.fog!==V||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ce.numPlanes||De.numIntersection!==ce.numIntersection)||De.vertexAlphas!==ee||De.vertexTangents!==fe||De.morphTargets!==xe||De.morphNormals!==Pe||De.morphColors!==Ge||De.toneMapping!==Je||De.morphTargetsCount!==ct)&&(je=!0):(je=!0,De.__version=F.version);let kt=De.currentProgram;je===!0&&(kt=Ke(F,A,R));let Mn=!1,Et=!1,bi=!1,yt=kt.getUniforms(),rn=De.uniforms;if(Me.useProgram(kt.program)&&(Mn=!0,Et=!0,bi=!0),F.id!==w&&(w=F.id,Et=!0),Mn||T!==g){Me.buffers.depth.getReversed()&&g.reversedDepth!==!0&&(g._reversedDepth=!0,g.updateProjectionMatrix()),yt.setValue(U,"projectionMatrix",g.projectionMatrix),yt.setValue(U,"viewMatrix",g.matrixWorldInverse);let xn=yt.map.cameraPosition;xn!==void 0&&xn.setValue(U,Ue.setFromMatrixPosition(g.matrixWorld)),tt.logarithmicDepthBuffer&&yt.setValue(U,"logDepthBufFC",2/(Math.log(g.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&yt.setValue(U,"isOrthographic",g.isOrthographicCamera===!0),T!==g&&(T=g,Et=!0,bi=!0)}if(R.isSkinnedMesh){yt.setOptional(U,R,"bindMatrix"),yt.setOptional(U,R,"bindMatrixInverse");let mn=R.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),yt.setValue(U,"boneTexture",mn.boneTexture,Ne))}R.isBatchedMesh&&(yt.setOptional(U,R,"batchingTexture"),yt.setValue(U,"batchingTexture",R._matricesTexture,Ne),yt.setOptional(U,R,"batchingIdTexture"),yt.setValue(U,"batchingIdTexture",R._indirectTexture,Ne),yt.setOptional(U,R,"batchingColorTexture"),R._colorsTexture!==null&&yt.setValue(U,"batchingColorTexture",R._colorsTexture,Ne));let on=D.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&oe.update(R,D,kt),(Et||De.receiveShadow!==R.receiveShadow)&&(De.receiveShadow=R.receiveShadow,yt.setValue(U,"receiveShadow",R.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(rn.envMap.value=Z,rn.flipEnvMap.value=Z.isCubeTexture&&Z.isRenderTargetTexture===!1?-1:1),F.isMeshStandardMaterial&&F.envMap===null&&A.environment!==null&&(rn.envMapIntensity.value=A.environmentIntensity),Et&&(yt.setValue(U,"toneMappingExposure",S.toneMappingExposure),De.needsLights&&Tt(rn,bi),V&&F.fog===!0&&ne.refreshFogUniforms(rn,V),ne.refreshMaterialUniforms(rn,F,$,de,c.state.transmissionRenderTarget[g.id]),Hs.upload(U,wt(De),rn,Ne)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Hs.upload(U,wt(De),rn,Ne),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&yt.setValue(U,"center",R.center),yt.setValue(U,"modelViewMatrix",R.modelViewMatrix),yt.setValue(U,"normalMatrix",R.normalMatrix),yt.setValue(U,"modelMatrix",R.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){let mn=F.uniformsGroups;for(let xn=0,cl=mn.length;xn<cl;xn++){let Hi=mn[xn];Ze.update(Hi,kt),Ze.bind(Hi,kt)}}return kt}function Tt(g,A){g.ambientLightColor.needsUpdate=A,g.lightProbe.needsUpdate=A,g.directionalLights.needsUpdate=A,g.directionalLightShadows.needsUpdate=A,g.pointLights.needsUpdate=A,g.pointLightShadows.needsUpdate=A,g.spotLights.needsUpdate=A,g.spotLightShadows.needsUpdate=A,g.rectAreaLights.needsUpdate=A,g.hemisphereLights.needsUpdate=A}function Ot(g){return g.isMeshLambertMaterial||g.isMeshToonMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isShadowMaterial||g.isShaderMaterial&&g.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(g,A,D){let F=be.get(g);F.__autoAllocateDepthBuffer=g.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),be.get(g.texture).__webglTexture=A,be.get(g.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:D,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(g,A){let D=be.get(g);D.__webglFramebuffer=A,D.__useDefaultFramebuffer=A===void 0};let Jt=U.createFramebuffer();this.setRenderTarget=function(g,A=0,D=0){N=g,E=A,I=D;let F=!0,R=null,V=!1,te=!1;if(g){let Z=be.get(g);if(Z.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(U.FRAMEBUFFER,null),F=!1;else if(Z.__webglFramebuffer===void 0)Ne.setupRenderTarget(g);else if(Z.__hasExternalTextures)Ne.rebindTextures(g,be.get(g.texture).__webglTexture,be.get(g.depthTexture).__webglTexture);else if(g.depthBuffer){let xe=g.depthTexture;if(Z.__boundDepthTexture!==xe){if(xe!==null&&be.has(xe)&&(g.width!==xe.image.width||g.height!==xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(g)}}let ee=g.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(te=!0);let fe=be.get(g).__webglFramebuffer;g.isWebGLCubeRenderTarget?(Array.isArray(fe[A])?R=fe[A][D]:R=fe[A],V=!0):g.samples>0&&Ne.useMultisampledRTT(g)===!1?R=be.get(g).__webglMultisampledFramebuffer:Array.isArray(fe)?R=fe[D]:R=fe,L.copy(g.viewport),G.copy(g.scissor),W=g.scissorTest}else L.copy(Se).multiplyScalar($).floor(),G.copy(We).multiplyScalar($).floor(),W=et;if(D!==0&&(R=Jt),Me.bindFramebuffer(U.FRAMEBUFFER,R)&&F&&Me.drawBuffers(g,R),Me.viewport(L),Me.scissor(G),Me.setScissorTest(W),V){let Z=be.get(g.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+A,Z.__webglTexture,D)}else if(te){let Z=A;for(let ee=0;ee<g.textures.length;ee++){let fe=be.get(g.textures[ee]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ee,fe.__webglTexture,D,Z)}}else if(g!==null&&D!==0){let Z=be.get(g.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Z.__webglTexture,D)}w=-1},this.readRenderTargetPixels=function(g,A,D,F,R,V,te,he=0){if(!(g&&g.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Z=be.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&te!==void 0&&(Z=Z[te]),Z){Me.bindFramebuffer(U.FRAMEBUFFER,Z);try{let ee=g.textures[he],fe=ee.format,xe=ee.type;if(!tt.textureFormatReadable(fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=g.width-F&&D>=0&&D<=g.height-R&&(g.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+he),U.readPixels(A,D,F,R,Ie.convert(fe),Ie.convert(xe),V))}finally{let ee=N!==null?be.get(N).__webglFramebuffer:null;Me.bindFramebuffer(U.FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(g,A,D,F,R,V,te,he=0){if(!(g&&g.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Z=be.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&te!==void 0&&(Z=Z[te]),Z)if(A>=0&&A<=g.width-F&&D>=0&&D<=g.height-R){Me.bindFramebuffer(U.FRAMEBUFFER,Z);let ee=g.textures[he],fe=ee.format,xe=ee.type;if(!tt.textureFormatReadable(fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Pe),U.bufferData(U.PIXEL_PACK_BUFFER,V.byteLength,U.STREAM_READ),g.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+he),U.readPixels(A,D,F,R,Ie.convert(fe),Ie.convert(xe),0);let Ge=N!==null?be.get(N).__webglFramebuffer:null;Me.bindFramebuffer(U.FRAMEBUFFER,Ge);let Je=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Jh(U,Je,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Pe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,V),U.deleteBuffer(Pe),U.deleteSync(Je),V}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(g,A=null,D=0){let F=Math.pow(2,-D),R=Math.floor(g.image.width*F),V=Math.floor(g.image.height*F),te=A!==null?A.x:0,he=A!==null?A.y:0;Ne.setTexture2D(g,0),U.copyTexSubImage2D(U.TEXTURE_2D,D,0,0,te,he,R,V),Me.unbindTexture()};let _=U.createFramebuffer(),B=U.createFramebuffer();this.copyTextureToTexture=function(g,A,D=null,F=null,R=0,V=null){V===null&&(R!==0?($i("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),V=R,R=0):V=0);let te,he,Z,ee,fe,xe,Pe,Ge,Je,Qe=g.isCompressedTexture?g.mipmaps[V]:g.image;if(D!==null)te=D.max.x-D.min.x,he=D.max.y-D.min.y,Z=D.isBox3?D.max.z-D.min.z:1,ee=D.min.x,fe=D.min.y,xe=D.isBox3?D.min.z:0;else{let on=Math.pow(2,-R);te=Math.floor(Qe.width*on),he=Math.floor(Qe.height*on),g.isDataArrayTexture?Z=Qe.depth:g.isData3DTexture?Z=Math.floor(Qe.depth*on):Z=1,ee=0,fe=0,xe=0}F!==null?(Pe=F.x,Ge=F.y,Je=F.z):(Pe=0,Ge=0,Je=0);let ct=Ie.convert(A.format),De=Ie.convert(A.type),Fe;A.isData3DTexture?(Ne.setTexture3D(A,0),Fe=U.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(Ne.setTexture2DArray(A,0),Fe=U.TEXTURE_2D_ARRAY):(Ne.setTexture2D(A,0),Fe=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,A.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,A.unpackAlignment);let je=U.getParameter(U.UNPACK_ROW_LENGTH),kt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Mn=U.getParameter(U.UNPACK_SKIP_PIXELS),Et=U.getParameter(U.UNPACK_SKIP_ROWS),bi=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Qe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Qe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ee),U.pixelStorei(U.UNPACK_SKIP_ROWS,fe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,xe);let yt=g.isDataArrayTexture||g.isData3DTexture,rn=A.isDataArrayTexture||A.isData3DTexture;if(g.isDepthTexture){let on=be.get(g),mn=be.get(A),xn=be.get(on.__renderTarget),cl=be.get(mn.__renderTarget);Me.bindFramebuffer(U.READ_FRAMEBUFFER,xn.__webglFramebuffer),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,cl.__webglFramebuffer);for(let Hi=0;Hi<Z;Hi++)yt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,be.get(g).__webglTexture,R,xe+Hi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,be.get(A).__webglTexture,V,Je+Hi)),U.blitFramebuffer(ee,fe,te,he,Pe,Ge,te,he,U.DEPTH_BUFFER_BIT,U.NEAREST);Me.bindFramebuffer(U.READ_FRAMEBUFFER,null),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(R!==0||g.isRenderTargetTexture||be.has(g)){let on=be.get(g),mn=be.get(A);Me.bindFramebuffer(U.READ_FRAMEBUFFER,_),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,B);for(let xn=0;xn<Z;xn++)yt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,on.__webglTexture,R,xe+xn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,on.__webglTexture,R),rn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mn.__webglTexture,V,Je+xn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mn.__webglTexture,V),R!==0?U.blitFramebuffer(ee,fe,te,he,Pe,Ge,te,he,U.COLOR_BUFFER_BIT,U.NEAREST):rn?U.copyTexSubImage3D(Fe,V,Pe,Ge,Je+xn,ee,fe,te,he):U.copyTexSubImage2D(Fe,V,Pe,Ge,ee,fe,te,he);Me.bindFramebuffer(U.READ_FRAMEBUFFER,null),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else rn?g.isDataTexture||g.isData3DTexture?U.texSubImage3D(Fe,V,Pe,Ge,Je,te,he,Z,ct,De,Qe.data):A.isCompressedArrayTexture?U.compressedTexSubImage3D(Fe,V,Pe,Ge,Je,te,he,Z,ct,Qe.data):U.texSubImage3D(Fe,V,Pe,Ge,Je,te,he,Z,ct,De,Qe):g.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,V,Pe,Ge,te,he,ct,De,Qe.data):g.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,V,Pe,Ge,Qe.width,Qe.height,ct,Qe.data):U.texSubImage2D(U.TEXTURE_2D,V,Pe,Ge,te,he,ct,De,Qe);U.pixelStorei(U.UNPACK_ROW_LENGTH,je),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,kt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Mn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Et),U.pixelStorei(U.UNPACK_SKIP_IMAGES,bi),V===0&&A.generateMipmaps&&U.generateMipmap(Fe),Me.unbindTexture()},this.copyTextureToTexture3D=function(g,A,D=null,F=null,R=0){return $i('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(g,A,D,F,R)},this.initRenderTarget=function(g){be.get(g).__webglFramebuffer===void 0&&Ne.setupRenderTarget(g)},this.initTexture=function(g){g.isCubeTexture?Ne.setTextureCube(g,0):g.isData3DTexture?Ne.setTexture3D(g,0):g.isDataArrayTexture||g.isCompressedArrayTexture?Ne.setTexture2DArray(g,0):Ne.setTexture2D(g,0),Me.unbindTexture()},this.resetState=function(){E=0,I=0,N=null,Me.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}});var Nr,Sc=Yn(()=>{Nr=i=>window.bloodSandsAssets?.[i]||i});async function Iu(i){let e=await fetch(Nr("assets/"+i));if(!e.ok)throw new Error("Could not load "+i);return e}async function Pu(i,e){let t=await(await Iu(i+".webp")).blob(),n={imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"},s=await createImageBitmap(t,n);if(!e)return s;let r=await createImageBitmap(s,{...n,imageOrientation:"none",resizeWidth:s.width>>1,resizeHeight:s.height>>1,resizeQuality:"high"});return s.close(),r}async function V0(i){let e=await(await Iu(i+".bin")).arrayBuffer(),t=new Uint32Array(e,0,1)[0],n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s=4+t,r=o=>{for(let a in o){let l=o[a];Array.isArray(l)&&l.length===3&&Au[l[2]]?o[a]=new Au[l[2]](e,s+l[0],l[1]):l&&typeof l=="object"&&r(l)}};return r(n),n}async function H0(){let i=await Pu("env"),e=document.createElement("canvas"),t=e.width=i.width,n=e.height=i.height,s=e.getContext("2d",{willReadFrequently:!0});s.drawImage(i,0,0);let r=s.getImageData(0,0,t,n).data,o=new Float32Array(t*n*4);for(let m=0;m<t*n;m++){for(let v=0;v<3;v++)o[m*4+v]=(r[m*4+v]/255)**2*16;o[m*4+3]=1}let a=Array.from({length:9},()=>new z),l=0;for(let m=0;m<n;m+=2)for(let v=0;v<t;v+=2){let x=(m+.5)/n,p=(v+.5)/t,c=(x-.5)*Math.PI,y=Math.cos(c),b=G0(p,x),S=(m*t+v)*4,P=y;l+=P;let E=[.282095,.488603*b.y,.488603*b.z,.488603*b.x,1.092548*b.x*b.y,1.092548*b.y*b.z,.315392*(3*b.z*b.z-1),1.092548*b.x*b.z,.546274*(b.x*b.x-b.y*b.y)],I=[1,2/3,2/3,2/3,.25,.25,.25,.25,.25];for(let N=0;N<9;N++){let w=E[N]*I[N]*P;a[N].x+=o[S]*w,a[N].y+=o[S+1]*w,a[N].z+=o[S+2]*w}}a.forEach(m=>m.multiplyScalar(4*Math.PI/l));let h=[],u=t,d=n;for(;;){let m=new Uint16Array(u*d*4);for(let c=0;c<m.length;c++)m[c]=fr.toHalfFloat(o[c]);if(h.push({data:m,width:u,height:d}),u===1&&d===1)break;let v=Math.max(1,u>>1),x=Math.max(1,d>>1),p=new Float32Array(v*x*4);for(let c=0;c<x;c++)for(let y=0;y<v;y++)for(let b=0;b<4;b++){let S=Math.min(d-1,c*2+1),P=Math.min(u-1,y*2+1);p[(c*v+y)*4+b]=(o[(c*2*u+y*2)*4+b]+o[(c*2*u+P)*4+b]+o[(S*u+y*2)*4+b]+o[(S*u+P)*4+b])/4}o=p,u=v,d=x}let f=new Ni(h[0].data,t,n,un,Qn);return f.mipmaps=h,f.minFilter=An,f.magFilter=Kt,f.wrapS=Di,f.generateMipmaps=!1,f.needsUpdate=!0,{tex:f,sh:a}}function G0(i,e){let t=(e-.5)*Math.PI,n=(i-.5)*2*Math.PI,s=Math.cos(t);return new z(-Math.cos(n)*s,Math.sin(t),-Math.sin(n)*s)}function Lu(i){return i&&Ru.push(i),k0??=(async()=>{let e=matchMedia("(pointer:coarse)").matches||navigator.deviceMemory&&navigator.deviceMemory<4,t=Object.keys(ei),n=t.length+Cu.length+1,s=0,r=()=>(s++,Ru.forEach(o=>o(s,n)));return await Promise.all([...t.map(async o=>{let[a,l,h]=ei[o],u=new en(await Pu(o,e&&h&&o!=="crowd"));u.flipY=!1,u.colorSpace=a?gn:Wn,l&&(u.wrapS=Di),l&&h&&(u.wrapT=Di),u.generateMipmaps=!!h,u.minFilter=h?An:Kt,u.premultiplyAlpha=!1,u.needsUpdate=!0,At.tex[o]=u,r()}),...Cu.map(async o=>(At.bin[o]=await V0(o),r())),H0().then(o=>(At.env=o,r()))]),At})()}var Au,ei,Cu,At,k0,Ru,Fr=Yn(()=>{Xa();Sc();Au={int16:Int16Array,int8:Int8Array,uint8:Uint8Array,uint16:Uint16Array,uint32:Uint32Array,float32:Float32Array},ei={};for(let i of["sand","podium","seat","red","wood","marble","metal"])ei[i+"_d"]=[1,1,1],ei[i+"_n"]=[0,1,1];for(let i of["hero","z1","z2","z3","brute"])ei[i+"_col"]=[1,0,1],ei[i+"_nor"]=[0,0,1],ei[i+"_orm"]=[0,0,1];for(let i of["lm_floor","sun_floor","lm_atlas","sun_atlas"])ei[i]=[0,0,0];ei.sky=[0,1,0];ei.crowd=[1,0,1];Cu=["arena","hero","z1","z2","z3","brute"],At={tex:{},bin:{},env:null},k0=null,Ru=[]});var zi,qa,Fy,W0,gi,ti,Oy,vi,Ws,Br,Fn,xi,Or,Du,X0,bc,q0,Y0,zr,wc=Yn(()=>{Fr();({sin:zi,cos:qa,atan2:Fy,sqrt:W0,min:gi,max:ti,acos:Oy,hypot:vi}=Math),Ws=48,Br=76,Fn=(i,e,t)=>{let[n,s,r,o]=e,[a,l,h,u]=t;return i[0]=o*a+n*u+s*h-r*l,i[1]=o*l-n*h+s*u+r*a,i[2]=o*h+n*l-s*a+r*u,i[3]=o*u-n*a-s*l-r*h,i},xi=(i,e,t,n,s)=>{let r=2*(e[1]*s-e[2]*n),o=2*(e[2]*t-e[0]*s),a=2*(e[0]*n-e[1]*t);return i[0]=t+e[3]*r+e[1]*a-e[2]*o,i[1]=n+e[3]*o+e[2]*r-e[0]*a,i[2]=s+e[3]*a+e[0]*o-e[1]*r,i},Or=(i,e,t,n)=>{let s=zi(n/2);return[i*s,e*s,t*s,qa(n/2)]},Du=(i,e)=>{let t=vi(...i),n=vi(...e),s=[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0],t*n+i[0]*e[0]+i[1]*e[1]+i[2]*e[2]],r=vi(...s)||1;return s.map(o=>o/r)},X0=/pelvis|thigh|calf|foot|ball/,bc=class{constructor(e){let t=At.bin[e];this.name=e,this.bin=t,this.names=t.bones.map(r=>r[0]),this.n=t.bones.length,this.head=t.bones.map(r=>r[1]),this.par=t.bones.map(r=>r[2]?this.names.indexOf(r[2]):-1),this.map=this.names.map(r=>t.anim.indexOf(r)),this.m=t.anim.length,this.leg=t.anim.map(r=>X0.test(r)?1:0),this.id=Object.fromEntries(this.names.map((r,o)=>[r,o])),this.order=[];let n=new Set,s=r=>{n.has(r)||(this.par[r]>=0&&s(this.par[r]),n.add(r),this.order.push(r))};this.names.forEach((r,o)=>s(o)),this.pel=this.names.indexOf("pelvis"),this.pts=t.pts||{}}},q0={},Y0=i=>q0[i]??=new bc(i),zr=class{constructor(e,t){this.rig=Y0(e),this.slot=t;let n=this.rig;this.q=new Float32Array(n.m*4),this.p=new Float32Array(3),this.wq=Array.from({length:n.n},()=>[0,0,0,1]),this.wp=Array.from({length:n.n},()=>[0,0,0]),this.x=this.y=this.z=this.yaw=0,this.scale=1,this.phase=Math.random(),this.gait="walkA",this.fast="run",this.speed=0,this.move=0,this.runMix=0,this.act=null,this.prev=null,this.flinch=[0,0],this.flv=[0,0],this.lean=0,this.crouch=0,this.shield=0,this.noShield=!1,this.gore=0,this.flash=0,this.fade=0,this.time=Math.random()*5,this.look=0,this.reach=0,this.hand=Math.random()<.5?1:-1}play(e,{rate:t=1,fade:n=.1,hold:s=!1,full:r=!1,out:o=.16}={}){return this.act&&(this.prev={...this.act,w:this.act.w,dying:1}),this.act={c:this.rig.bin.clips[e],name:e,u:0,rate:t,fade:n,hold:s,full:r,out:o,w:0,driven:!1},this.act}stop(){this.act&&(this.act.end=!0)}sample(e,t,n,s){let r=gi(e.n-1.0001,ti(0,t)*(e.n-1)),o=r|0,a=r-o,l=this.rig.m,h=e.q,u=this.q,d=o*l*4,f=d+l*4;for(let v=0;v<l;v++,d+=4,f+=4){let x=s?n*(this.rig.leg[v]?s:1):n;if(x<=0)continue;let p=h[d]*h[f]+h[d+1]*h[f+1]+h[d+2]*h[f+2]+h[d+3]*h[f+3]<0?-a:a,c=h[d]*(1-a)+h[f]*p,y=h[d+1]*(1-a)+h[f+1]*p,b=h[d+2]*(1-a)+h[f+2]*p,S=h[d+3]*(1-a)+h[f+3]*p,P=1/(vi(c,y,b,S)||1),E=v*4;if(c*=P,y*=P,b*=P,S*=P,x>=.999)u[E]=c,u[E+1]=y,u[E+2]=b,u[E+3]=S;else{let I=u[E]*c+u[E+1]*y+u[E+2]*b+u[E+3]*S<0?-x:x,N=1-x;u[E]=u[E]*N+c*I,u[E+1]=u[E+1]*N+y*I,u[E+2]=u[E+2]*N+b*I,u[E+3]=u[E+3]*N+S*I;let w=1/(vi(u[E],u[E+1],u[E+2],u[E+3])||1);u[E]*=w,u[E+1]*=w,u[E+2]*=w,u[E+3]*=w}}let m=s?n*s:n;for(let v=0;v<3;v++){let x=e.p[o*3+v]*(1-a)+e.p[o*3+3+v]*a;this.p[v]=m>=.999?x:this.p[v]*(1-m)+x*m}}hit(e,t,n){let s=zi(this.yaw),r=qa(this.yaw);this.flv[0]+=(e*s+t*r)*n*9,this.flv[1]+=(e*r-t*s)*n*9}update(e){let t=this.rig,n=t.bin.clips;this.time+=e;for(let E=0;E<2;E++)this.flv[E]+=(-this.flinch[E]*190-this.flv[E]*15)*e,this.flinch[E]=ti(-.9,gi(.9,this.flinch[E]+this.flv[E]*e));let s=n.idle,r=n[this.gait]||n.walk,o=n[this.fast],a=this.speed/this.scale,l=1-Math.exp(-e*10);this.move+=(gi(1,a/.45)-this.move)*l,this.runMix+=(ti(0,gi(1,(a-r.speed*1.35)/ti(.3,o.speed*.62-r.speed*1.35)))-this.runMix)*l;let h=(r.n-1)/r.fps,u=(o.n-1)/o.fps,d=this.runMix,f=r.speed*h*(1-d)+o.speed*u*d;this.phase=(this.phase+(this.back?-1:1)*ti(a,.2)*e/ti(.3,f)+1)%1,this.sample(s,this.time/((s.n-1)/s.fps)*.5%1,1),this.move>.01&&(d<.99&&this.sample(r,this.phase,this.move),d>.01&&this.sample(o,(this.phase+(this.sync||0))%1,this.move*d));for(let E of["prev","act"]){let I=this[E];if(!I)continue;I.driven||(I.u+=e*I.rate*I.c.fps/(I.c.n-1)),I.u>=1&&!I.hold&&(I.end=!0),I.u=gi(1,I.u),I.w=I.dying||I.end?ti(0,I.w-e/(I.dying?.1:I.out)):gi(1,I.w+e/I.fade);let N=I.w*I.w*(3-2*I.w);this.sample(I.c,I.u,N,I.full?0:ti(1e-4,1-this.move*.94)),I.w<=0&&(I.dying||I.end)&&(this[E]=null)}let m=[0,zi(this.yaw/2),0,qa(this.yaw/2)],v=this.scale,x=[0,0,0],p=[0,0,0,1],c=Or(1,0,0,this.flinch[0]+this.lean),y=Or(0,0,1,-this.flinch[1]),b=Fn([],c,y),S=t.id.spine_02,P=t.id.head;for(let E of t.order){let I=t.par[E],N=t.map[E],w=this.wq[E],T=this.wp[E],L=t.head[E];if(I<0&&E!==t.pel){w[0]=w[2]=0,w[1]=m[1],w[3]=m[3],T[0]=this.x,T[1]=this.y,T[2]=this.z;continue}let G=E===t.pel?m:this.wq[I];if(N>=0?(p[0]=this.q[N*4],p[1]=this.q[N*4+1],p[2]=this.q[N*4+2],p[3]=this.q[N*4+3],E===S?Fn(w,G,Fn([],b,p)):E===P&&this.look?Fn(w,G,Fn([],Or(0,1,0,this.look),p)):Fn(w,G,p)):(w[0]=G[0],w[1]=G[1],w[2]=G[2],w[3]=G[3]),E===t.pel)xi(x,m,this.p[0]*v,(this.p[1]-this.crouch)*v,this.p[2]*v),T[0]=this.x+x[0],T[1]=this.y+x[1],T[2]=this.z+x[2];else{let W=t.head[I],X=this.wp[I];xi(x,G,(L[0]-W[0])*v,(L[1]-W[1])*v,(L[2]-W[2])*v),T[0]=X[0]+x[0],T[1]=X[1]+x[1],T[2]=X[2]+x[2]}}this.crouch>.01&&(this.leg("l"),this.leg("r")),t.id.shield!=null&&!this.loose?this.shieldArm(m):this.reach>.01&&this.grope(m)}grope(e){let t=this.rig,n=this.scale,s=this.wp[t.id.spine_03],r=this.reach,o=this.time;for(let[a,l]of[["l",1],["r",-1]]){let h=this.wp[t.id["hand_"+a]],u=r*(l*this.hand>0?1:.62),d=xi([],e,(.17+.05*zi(o*1.7+l))*l*n,0,(.5+.06*zi(o*2.3+l*2))*n),f=[s[0]+d[0],s[1]+(.06*l*this.hand-.04+.07*zi(o*1.9+l*1.3))*n,s[2]+d[2]],m=[0,1,2].map(y=>h[y]+(f[y]-h[y])*u),v=this.wq[t.id["lowerarm_"+a]].slice();this.solve("upperarm_"+a,"lowerarm_"+a,"hand_"+a,m,xi([],e,.5*l,-.9,-.2));let x=this.wq[t.id["lowerarm_"+a]],p=[-v[0],-v[1],-v[2],v[3]],c=t.id["hand_"+a];this.wq[c]=Fn([],x,Fn([],p,this.wq[c]))}}leg(e){let t=this.rig,n=this.crouch*this.scale,s=this.wp[t.id["foot_"+e]];this.solve("thigh_"+e,"calf_"+e,"foot_"+e,[s[0],s[1]+n,s[2]],[zi(this.yaw),.1,qa(this.yaw)],["ball_"+e])}solve(e,t,n,s,r,o=[]){let a=this.rig,l=this.scale,h=a.id[e],u=a.id[t],d=a.id[n],f=a.head,m=this.wp[h],v=vi(f[u][0]-f[h][0],f[u][1]-f[h][1],f[u][2]-f[h][2])*l,x=vi(f[d][0]-f[u][0],f[d][1]-f[u][1],f[d][2]-f[u][2])*l,p=[s[0]-m[0],s[1]-m[1],s[2]-m[2]],c=vi(...p)||1e-4;p=p.map(L=>L/c),c=gi(c,(v+x)*.998);let y=r[0]*p[0]+r[1]*p[1]+r[2]*p[2],b=[r[0]-p[0]*y,r[1]-p[1]*y,r[2]-p[2]*y],S=vi(...b)||1;b=b.map(L=>L/S);let P=ti(-1,gi(1,(v*v+c*c-x*x)/(2*v*c))),E=W0(1-P*P),I=[0,1,2].map(L=>m[L]+(p[L]*P+b[L]*E)*v),N=[0,1,2].map(L=>m[L]+p[L]*c),w=(L,G,W,X)=>{let K=xi([],this.wq[L],f[G][0]-f[L][0],f[G][1]-f[L][1],f[G][2]-f[L][2]);this.wq[L]=Fn([],Du(K,[X[0]-W[0],X[1]-W[1],X[2]-W[2]]),this.wq[L])};w(h,u,m,I),this.wp[u]=I,w(u,d,I,N);let T=this.wp[d].slice();this.wp[d]=N;for(let L of o){let G=this.wp[a.id[L]];G[0]+=N[0]-T[0],G[1]+=N[1]-T[1],G[2]+=N[2]-T[2]}}shieldArm(e){let t=this.rig,n=this.scale,s=gi(1,this.shield),r=ti(0,this.shield-1),o=this.wp[t.id.spine_03],a=(c,y,b)=>c+(y-c)*s+(b-y)*r,l=zi(this.phase*6.283)*.05*this.move,h=xi([],e,a(.4,.13,.05)*n,0,(a(.2,.44,.66)+l)*n),u=[o[0]+h[0],o[1]+a(-.36,-.06,.02)*n+l*.4,o[2]+h[2]],d=xi([],e,.9,-.55,-.35);this.solve("upperarm_l","lowerarm_l","hand_l",u,d);let f=Fn([],e,Fn([],Or(0,1,0,a(.72,.1,0)),Or(1,0,0,a(.1,-.12,-.25)))),m=t.id.shield,v=t.id.hand_l,x=t.head;this.wq[v]=Fn([],f,Du([x[v][0]-x[t.id.lowerarm_l][0],x[v][1]-x[t.id.lowerarm_l][1],x[v][2]-x[t.id.lowerarm_l][2]],[-.9,.05,.25])),this.wq[m]=f;let p=xi([],f,0,-.06*n,.1*n);this.wp[m]=[u[0]+p[0],u[1]+p[1],u[2]+p[2]]}point(e,t){let n=this.rig,s=n.pts[e],r=n.id.hand_r,o=n.head[r],a=this.scale;return xi(t,this.wq[r],(s[0]-o[0])*a,(s[1]-o[1])*a,(s[2]-o[2])*a),t[0]+=this.wp[r][0],t[1]+=this.wp[r][1],t[2]+=this.wp[r][2],t}bone(e){return this.wp[this.rig.id[e]]}write(e){let t=this.rig,n=this.scale,s=this.slot*Br*4;for(let r=0;r<t.n;r++,s+=12){let o=this.wq[r],a=this.wp[r],l=t.head[r],h=this.noShield&&r===t.id.shield?0:n,u=o[0],d=o[1],f=o[2],m=o[3],v=(1-2*(d*d+f*f))*h,x=2*(u*d-f*m)*h,p=2*(u*f+d*m)*h,c=2*(u*d+f*m)*h,y=(1-2*(u*u+f*f))*h,b=2*(d*f-u*m)*h,S=2*(u*f-d*m)*h,P=2*(d*f+u*m)*h,E=(1-2*(u*u+d*d))*h;e[s]=v,e[s+1]=x,e[s+2]=p,e[s+3]=a[0]-(v*l[0]+x*l[1]+p*l[2]),e[s+4]=c,e[s+5]=y,e[s+6]=b,e[s+7]=a[1]-(c*l[0]+y*l[1]+b*l[2]),e[s+8]=S,e[s+9]=P,e[s+10]=E,e[s+11]=a[2]-(S*l[0]+P*l[1]+E*l[2])}s=(this.slot*Br+72)*4,e[s]=this.gore,e[s+1]=this.flash,e[s+2]=this.tint||0,e[s+3]=this.fade}}});var kr,Ya,Tc,Uu,Nu,Fu,Ou,Bu,Ec,zu,ku,Vu,Hu,Gu,Wu,Xu,qu,Yu,Zu,Ju,$u,Ku,Qu,ju,ed,td,nd,id=Yn(()=>{kr=`
precision highp float; precision highp int; precision highp sampler2DShadow;
uniform vec3 cameraPosition; uniform mat4 viewMatrix, projectionMatrix;
uniform vec3 uSun, uSunCol, uIndCol; uniform vec4 uHaze; uniform float uDirect, uExpo, uTime;
uniform sampler2D tL0, tS0; uniform sampler2DShadow tSh; uniform mat4 uShM; uniform vec3 uShP;
const float PI=3.14159265;
vec3 tone(vec3 c){
  c*=uExpo;
  c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;
  c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);
  c=clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);
  return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
}
vec3 haze(vec3 c,vec3 p){
  vec3 v=p-cameraPosition; float d=length(v); float f=1.-exp(-d*uHaze.a);
  float g=max(dot(v/d,uSun),0.); g*=g; g*=g;
  return mix(c,uHaze.rgb*(1.+g*2.2),f);
}
vec4 outc(vec3 c,float a){ return uDirect>.5?vec4(tone(c),a):vec4(min(c,vec3(60.)),a); }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
// Visibility of the sun through the stadium at any point in the air, from the baked floor sunlight.
float archSun(vec3 p){
  vec2 q=p.xz-uSun.xz/uSun.y*max(p.y,0.); float s=textureLod(tS0,vec2(q.x,-q.y)/40.+.5,0.).r; return min(s*s*1.6/1.02,1.);
}
vec3 floorInd(vec2 q){ vec3 l=textureLod(tL0,vec2(q.x,-q.y)/40.+.5,0.).rgb; return l*l*2.; }
`,Ya=`
float charShadow(vec3 p,vec3 n){
  vec3 s=(uShM*vec4(p+n*.055,1.)).xyz*.5+.5;
  vec2 e=abs(s.xy-.5); if(max(e.x,e.y)>.495||s.z>1.) return 1.;
  s.z-=.0016; float r;
  if(uShP.y<2.) r=textureLod(tSh,s,0.);
  else { r=0.; float a=ign(gl_FragCoord.xy)*6.2832; mat2 m=mat2(cos(a),sin(a),-sin(a),cos(a)); int N=int(uShP.y);
    for(int i=0;i<N;i++){ float t=(float(i)+.5)/uShP.y, b=float(i)*2.39996; r+=textureLod(tSh,vec3(s.xy+m*(sqrt(t)*vec2(cos(b),sin(b)))*uShP.x*uShP.z,s.z),0.); } r/=uShP.y; }
  return mix(r,1.,smoothstep(.42,.495,max(e.x,e.y)));
}
mat3 cotan(vec3 N,vec3 p,vec2 uv){
  vec3 a=dFdx(p),b=dFdy(p); vec2 c=dFdx(uv),d=dFdy(uv);
  vec3 q=cross(b,N),r=cross(N,a); vec3 T=q*c.x+r*d.x,B=q*c.y+r*d.y; float m=max(dot(T,T),dot(B,B));
  float i=m>0.?inversesqrt(m):0.; return mat3(T*i,B*i,N);
}
`,Tc=`
uniform sampler2D tEnv; uniform vec3 uSH[9];
vec3 env(vec3 d,float r){ float a=atan(-d.z,-d.x); return textureLod(tEnv,vec2(a/(2.*PI)+.5,asin(clamp(d.y,-1.,1.))/PI+.5),sqrt(r)*6.5).rgb*uIndCol; }
vec3 irr(vec3 n){ return max(uSH[0]*.282095+.488603*(uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x)+1.092548*(uSH[4]*n.x*n.y+uSH[5]*n.y*n.z+uSH[7]*n.x*n.z)+uSH[6]*.315392*(3.*n.z*n.z-1.)+uSH[8]*.546274*(n.x*n.x-n.y*n.y),vec3(0.))*uIndCol; }
vec3 ggx(vec3 N,vec3 V,vec3 L,vec3 F0,float r){
  vec3 H=normalize(V+L); float nh=max(dot(N,H),0.),nl=max(dot(N,L),0.),nv=max(dot(N,V),.02),a=max(r*r,.008),a2=a*a,d=nh*nh*(a2-1.)+1.;
  float D=a2/(PI*d*d),k=(r+1.)*(r+1.)/8.,G=1./(4.*mix(nl,1.,k)*mix(nv,1.,k)); return min(D*G,12.)*nl*(F0+(1.-F0)*pow(1.-max(dot(H,V),0.),5.));
}
vec3 envF(vec3 F0,float r,float nv){ vec4 q=r*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04); float a=min(q.x*q.x,exp2(-9.28*nv))*q.x+q.y; vec2 ab=vec2(-1.04,1.04)*a+q.zw; return F0*ab.x+ab.y; }
`,Uu=`
in vec3 position,normal; in vec2 uv,uv1; uniform float uPS; out vec3 vP,vN; out vec2 vU,vL;
void main(){ vP=position*uPS; vN=normal; vU=uv; vL=uv1;
#ifdef CLOTH
  float w=sin(uTime*1.3+vP.x*.35+vP.z*.22)*.5+sin(uTime*2.1+vP.z*.5)*.3; vP.y+=w*.16;
#endif
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,Nu=`
in vec3 vP,vN; in vec2 vU,vL; out vec4 o; uniform sampler2D tD,tN,tL,tS; uniform vec3 uTint; uniform vec2 uMat;
void main(){
  vec3 V=cameraPosition-vP; float D=length(V); V/=D; vec3 N=normalize(vN);
#ifdef CLOTH
  // sun-bleached linen glowing with transmitted light
  float weave=.94+.06*sin(vU.x*120.)*sin(vU.y*120.), up=dot(N,V)*sign(N.y);
  float q=abs(fract(vU.x*.5)-.5), st=smoothstep(.455,.462,q)*(1.-smoothstep(.485,.492,q)); weave*=.86+.10*sin(vU.x*9.+sin(vU.y*2.3)*1.4)+.07*sin(vU.y*5.+vU.x*3.); weave*=.9+.1*smoothstep(0.,.03,abs(fract(vU.y*.9)-.5));
  vec3 a=mix(vec3(.80,.71,.57),vec3(.45,.09,.06),st*.8)*weave;
  vec3 c=V.y<0.?a*a*uSunCol*.72+a*uIndCol*vec3(.10,.09,.08):a*(uSunCol*1.05+uIndCol*.35);
  o=outc(haze(c,vP),1.); return;
#else
  if(dot(N,V)<0.) N=-N;
  vec3 col=texture(tD,vU).rgb, nx=texture(tN,vU).rgb;
#ifdef FLOOR
  // break up tiling with two rotated layers and broad damp / churned patches
  vec2 w=mat2(.8,.6,-.6,.8)*vU*.37; vec3 c2=texture(tD,w).rgb; float m=textureLod(tD,vU*.071+.3,3.).g;
  float k=smoothstep(.18,.5,m); col=mix(col,c2,.5)*mix(.72,1.18,k);
#ifndef LITE
  nx=mix(nx,texture(tN,w).rgb,.4);
#endif
#else
  float m=textureLod(tD,vU*.113+.37,2.).g; col*=mix(.78,1.14,smoothstep(.1,.6,m));
#endif
  if(uMat.x<.45) col=mix(col,vec3(.50,.44,.37),.42);
  col*=uTint; vec2 t=(nx.xy*2.-1.)*uMat.y; float fade=clamp(1.-D/70.,0.,1.); t*=fade;
  vec3 n=normalize(cotan(N,-V*D,vU)*vec3(t,sqrt(max(1.-dot(t,t),.1))));
  float ao=mix(1.,nx.z,.85);
#ifdef FLOOR
  vec3 ind=texture(tL0,vL).rgb; float s=texture(tS0,vL).r;
#else
  vec3 ind=texture(tL,vL).rgb; float s=texture(tS,vL).r;
#endif
  ind*=ind*2.; s*=s*1.6; float cs=s>.01?charShadow(vP,N):1.;
  float nl=max(dot(N,uSun),0.); float nr=clamp(max(dot(n,uSun),0.)/max(nl,.15),0.,1.9); s*=cs;
  vec3 c=col*(ind*uIndCol*ao*(1.+.35*(n.y-N.y))+s*uSunCol*nr*mix(ao,1.,.5));
  if(uMat.x<.8){ vec3 H=normalize(V+uSun); float p=mix(260.,8.,uMat.x); c+=uSunCol*s*pow(max(dot(n,H),0.),p)*(p+8.)*.02*(1.-uMat.x)*ao; }
#ifdef FLOOR
#ifndef LITE
  // glittering quartz grains at grazing angles, close up only
  float gl=pow(max(dot(reflect(-uSun,n),V),0.),6.); c+=uSunCol*s*gl*.10*col;
#endif
#endif
  o=outc(haze(c,vP),1.);
#endif
}`,Fu=`
in vec3 position,normal; in vec2 uv; in vec4 skinIndex,skinWeight; in float iSlot; uniform highp sampler2D tB; uniform float uPS;
void bones(out vec4 A,out vec4 B,out vec4 C){ A=B=C=vec4(0.); int y=int(iSlot+.5);
  for(int i=0;i<4;i++){ float w=skinWeight[i]; if(w<.004) continue; int x=int(skinIndex[i]+.5)*3; A+=w*texelFetch(tB,ivec2(x,y),0); B+=w*texelFetch(tB,ivec2(x+1,y),0); C+=w*texelFetch(tB,ivec2(x+2,y),0);} }
`,Ou=Fu+`
out vec3 vP,vN,vO; out vec2 vU; flat out vec4 vI;
void main(){ vec4 A,B,C; bones(A,B,C); vec4 p=vec4(position*uPS,1.); vP=vec3(dot(A,p),dot(B,p),dot(C,p)); vN=vec3(dot(A.xyz,normal),dot(B.xyz,normal),dot(C.xyz,normal)); vU=uv; vO=p.xyz;
  vI=texelFetch(tB,ivec2(72,int(iSlot+.5)),0); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,Bu=Fu+`
void main(){ vec4 A,B,C; bones(A,B,C); vec4 p=vec4(position*uPS,1.); gl_Position=projectionMatrix*viewMatrix*vec4(dot(A,p),dot(B,p),dot(C,p),1.); }`,Ec="precision mediump float; out vec4 o; void main(){ o=vec4(1.); }",zu=Tc+`
in vec3 vP,vN,vO; in vec2 vU; flat in vec4 vI; out vec4 o; uniform sampler2D tC,tM,tO; uniform float uPallor;
float h3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); 
  #define H(a) fract(sin(dot(i+a,vec3(127.1,311.7,74.7)))*43758.5453)
  return mix(mix(mix(H(vec3(0)),H(vec3(1,0,0)),f.x),mix(H(vec3(0,1,0)),H(vec3(1,1,0)),f.x),f.y),mix(mix(H(vec3(0,0,1)),H(vec3(1,0,1)),f.x),mix(H(vec3(0,1,1)),H(vec3(1)),f.x),f.y),f.z); }
void main(){
  vec3 V=normalize(cameraPosition-vP),N=normalize(vN); if(!gl_FrontFacing) N=-N;
  vec3 a=texture(tC,vU).rgb, q=texture(tO,vU).rgb, t=texture(tM,vU).rgb*2.-1.; float ao=q.r,r=clamp(q.g,.06,1.),me=q.b;
  vec3 n=normalize(cotan(N,vP-cameraPosition,vU)*t);
  if(uPallor>0.){ float l=dot(a,vec3(.3,.59,.11)),x=max(a.r,a.g),k=(1.-me)*(1.-smoothstep(.74,.86,1.-min(a.g,a.b)/max(x,.001)))*uPallor; a=mix(a,(pow(vec3(l),vec3(.62))*.9+.02)*vec3(.70,.71,.62)*(.8+.35*h3(vO*6.)),k); }
  if(vI.x>0.){ vec3 g=vO*vec3(1.,.45,1.); float b=h3(g*7.)*.5+h3(g*23.)*.3+h3(g*71.+h3(vO*15.))*.2, e=.80-vI.x*.36; b=smoothstep(e,e+.10,b); a=mix(a,vec3(.062,.005,.004),b*.9); r=mix(r,.24,b*.85); me*=1.-b; }
  // layered plates bake to zero occlusion between shells: keep metal and straps readable
  ao=max(ao,mix(.28,.6,me));
  float skin=(1.-me)*smoothstep(.03,.16,a.r-a.b)*smoothstep(.05,.16,a.g);
  float nl=dot(n,uSun),sh=archSun(vP); if(sh>.01&&nl>-.3) sh*=charShadow(vP,N);
  vec3 F0=mix(vec3(.035),a,me),L=uSunCol*1.59*sh;
  a=mix(a,vec3(dot(a,vec3(.35,.5,.15))),skin*.16);
  // wrapped, red-shifted terminator: a cheap stand-in for light scattering through skin
  vec3 w=mix(vec3(0.),vec3(.22,.075,.04),skin); vec3 dl=clamp((nl+w)/((1.+w)*(1.+w)),0.,1.);
  vec3 amb=irr(n)*clamp(dot(floorInd(vP.xz),vec3(1.))/1.15,.45,1.5); float deep=mix(1.,.13,smoothstep(18.6,21.5,length(vP.xz))*step(vP.y,4.)); amb*=deep;
  float nv=max(dot(n,V),.02); vec3 R=reflect(-V,n); float so=clamp(pow(nv+ao,exp2(-16.*r-1.))-1.+ao,0.,1.);
  vec3 c=a*(1.-me)*(dl*L+amb*ao)+ggx(n,V,uSun,F0,r)*L*PI*mix(ao,1.,.6)+deep*env(R,r)*envF(F0,r,nv)*so*mix(.9,1.25,me);
  // back-light: sun catching the rim of hair, cloth and skin
  float rim=pow(1.-nv,4.)*max(dot(-V,uSun)*.6+.4,0.)*max(nl+.5,0.); c+=a*uSunCol*rim*sh*.9;
  c+=vI.y*vec3(1.,.55,.3)*(.15+a);
  if(vI.w>0.&&ign(gl_FragCoord.xy)<vI.w) discard;
  o=outc(haze(c,vP),1.);
}`,ku="in vec3 position; out vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.); gl_Position=p.xyww; }",Vu=`in vec3 vD; out vec4 o; uniform sampler2D tK; uniform float uRot; uniform vec3 uSkyCol;
void main(){ vec3 d=normalize(vD); float a=atan(-d.z,-d.x)+uRot; float v=(asin(clamp(d.y,-1.,1.))/PI+.5); v=(v-(1.-1100./2048.))/(1100./2048.);
  vec2 uv=vec2(a/(2.*PI)+.5+uTime*.00012,clamp(v,.01,.998)); vec3 c=textureLod(tK,uv,0.).rgb; c*=c*4.; c=mix(vec3(dot(c,vec3(.25,.45,.3))),c,.74)*1.25*uSkyCol;
  c+=uSunCol*pow(max(dot(d,uSun),0.),900.)*9.; if(d.y<.3) c*=smoothstep(.12,.3,d.y)*.97+.03; c=mix(c,uHaze.rgb*1.3*smoothstep(.1,.3,d.y),exp(-max(d.y,0.)*9.)*min(uHaze.a*40.,.9)); o=outc(c,1.); }`,Hu=`in vec3 position; in vec4 iA; in vec4 iB; uniform sampler2D tL,tS; uniform float uCheer; out vec2 vU; out vec3 vC,vP;
void main(){ // iA: angle, radius, y, lightmap v ; iB: phase, sheet column, palette row, scale
  vec3 p=vec3(iA.y*sin(iA.x),iA.z,-iA.y*cos(iA.x)); vec2 l=vec2(iA.x/6.2831853,iA.w); vec3 i=textureLod(tL,l,0.).rgb; i*=i*2.; float s=textureLod(tS,l,0.).r; s*=s*1.6;
  float e=step(fract(iB.x*7.3+floor(uTime*.13+iB.x*3.)*.37),.12+uCheer*.85), f=floor(uTime*(2.6+iB.x*1.6)+iB.x*9.), pose=e>.5?1.+mod(f,2.)+(iB.x>.55?2.:0.):(iB.x>.8?5.:0.);
  if(pose>5.) pose=5.; float hop=e*uCheer*abs(sin(uTime*(5.+iB.x*3.)+iB.x*40.))*.13;
  vec3 v=cameraPosition-p; vec2 r=normalize(vec2(v.z,-v.x)); vec3 q=p+vec3(r.x,0.,r.y)*position.x*1.53*iB.w+vec3(0.,position.y*2.3*iB.w-.12+hop,0.);
  vU=vec2((iB.y*6.+pose+position.x+.5)/12.,1.-(iB.z+1.-position.y)/4.); vC=(i*uIndCol*.85+s*uSunCol*.6)*(.7+.45*fract(iB.x*17.)); vP=q; gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }`,Gu="in vec2 vU; in vec3 vC,vP; out vec4 o; uniform sampler2D tD; void main(){ vec4 c=texture(tD,vU); if(c.a<.42) discard; o=outc(haze(c.rgb*vC,vP),1.); }",Wu=`in vec3 position; in vec4 iA; in vec4 iB; out vec2 vU; out vec3 vP; out vec4 vB; 
void main(){ vec2 s=vec2(position.x,position.y-.5)*iA.w*vec2(iB.w,1.); float c=cos(iA.z),d=sin(iA.z); vP=vec3(iA.x+s.x*c-s.y*d,.012,iA.y+s.x*d+s.y*c); vU=vec2((position.x+.5+iB.x)/4.,position.y); vB=iB; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); gl_Position.z-=.0006*gl_Position.w; }`,Xu=`in vec2 vU; in vec3 vP; in vec4 vB; out vec4 o; uniform sampler2D tD;
void main(){ float a=texture(tD,vU).r*vB.y; if(a<.01) discard; float k=vB.x; 
  float s=archSun(vP)*charShadow(vP,vec3(0.,1.,0.)); vec3 L=floorInd(vP.xz)*uIndCol+s*uSunCol*1.08;
  vec3 c; if(k<1.5){ float w=vB.z; c=mix(vec3(.050,.016,.011),vec3(.075,.0035,.002),w)*L; vec3 V=normalize(cameraPosition-vP),H=normalize(V+uSun); c+=uSunCol*s*pow(max(H.y,0.),90.)*.5*w*smoothstep(.5,.9,a); a=smoothstep(.1,.55,a)*.9; }
  else if(k<2.5){ c=vec3(.13,.095,.065)*L; a*=.55; } else { c=mix(vec3(0.),vec3(.9,.10,.02),vB.z); }
  o=outc(haze(c,vP),a); }`,qu=`in vec3 position; in vec4 iA; in vec4 iB; in vec4 iC; out vec2 vU; out vec4 vB; out vec3 vP; out float vK;
void main(){ // iA xyz,size ; iB rgb, alpha ; iC velocity stretch xyz, kind
  vec4 p=viewMatrix*vec4(iA.xyz,1.); vec2 q=position.xy-vec2(0.,.5); vec3 sv=mat3(viewMatrix)*iC.xyz; float l=length(sv.xy);
  float a=iC.w>1.5&&iC.w<2.5?iB.a*7.+iA.w*3.:0.; vec2 d=l>.001?sv.xy/l:vec2(sin(a),cos(a)); vec2 e=vec2(d.y,-d.x); float w=iA.w;
  p.xy+=e*q.x*w+d*q.y*(w+l); vU=position.xy+vec2(.5,0.); vB=iB; vP=iA.xyz; vK=iC.w; gl_Position=projectionMatrix*p; }`,Yu=`in vec2 vU; in vec4 vB; in vec3 vP; in float vK; out vec4 o; uniform sampler2D tD;
void main(){ vec4 t=texture(tD,vec2((vU.x+(vK>1.5?1.:0.))*.5,vU.y)); float a=t.r*vB.a; if(a<.004) discard; vec3 c=vB.rgb;
  if(vK<.5){ c*=(floorInd(vP.xz)*uIndCol+archSun(vP)*uSunCol)*.7; o=outc(c,a); o.rgb*=a; o.a=a; }            // blood
  else if(vK<1.5){ o=vec4(uDirect>.5?min(c*a,vec3(1.)):c*a*2.2,0.); }                                             // sparks: additive
  else { c*=floorInd(vP.xz)*uIndCol*1.1+archSun(vP)*uSunCol*.9; o=outc(haze(c,vP),a); o.rgb*=a; o.a=a; } }`,Zu=`in vec3 position; uniform float uPx; out float vA; 
void main(){ vec3 b=vec3(13.,5.,13.); vec3 p=position*b+vec3(sin(uTime*.21+position.y*40.),uTime*-.05,cos(uTime*.17+position.x*40.))*.7; vec3 c=cameraPosition; p=mod(p-c,b)-b*.5+c; p.y=max(p.y,.05);
  vec4 v=viewMatrix*vec4(p,1.); vA=archSun(p)*smoothstep(7.,3.,length(v.xyz))*smoothstep(.5,1.4,-v.z); gl_Position=vA<.02?vec4(2.,2.,2.,1.):projectionMatrix*v; gl_PointSize=clamp(uPx*.010/max(-v.z,.3),1.,5.); }`,Ju="in float vA; out vec4 o; void main(){ float d=length(gl_PointCoord-.5); o=vec4(uSunCol*vA*.34*smoothstep(.5,.1,d),0.); }",$u="in vec3 position; in vec2 uv; out vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",Ku="in vec2 vU; out vec4 o; uniform vec4 uCol; void main(){ float a=vU.x*vU.x*smoothstep(0.,.35,vU.y)*(1.-smoothstep(.93,1.,vU.y)*.5)*uCol.a; o=vec4(uCol.rgb*a,0.); }",Qu="in vec3 position; out vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",ju=`precision highp float; in vec2 v; out vec4 o; uniform sampler2D tA; uniform vec2 uT; uniform float uK;
void main(){ vec3 c=texture(tA,v+uT*vec2(-.5,-.5)).rgb+texture(tA,v+uT*vec2(.5,-.5)).rgb+texture(tA,v+uT*vec2(-.5,.5)).rgb+texture(tA,v+uT*.5).rgb; c=c*.125+.125*(texture(tA,v+uT*vec2(-1.5,0.)).rgb+texture(tA,v+uT*vec2(1.5,0.)).rgb+texture(tA,v+uT*vec2(0.,1.5)).rgb+texture(tA,v+uT*vec2(0.,-1.5)).rgb);
 if(uK>0.){ float l=max(c.r,max(c.g,c.b)); c*=max(l-uK,0.)/max(l,.001); c=min(c,vec3(8.)); } o=vec4(c,1.); }`,ed="precision highp float; in vec2 v; out vec4 o; uniform sampler2D tA,tB; uniform vec2 uT; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 d=vec2(float(i&1),float(i>>1))*2.-1.; c+=textureLod(tA,v+d*uT*.75,0.).rgb*.25; } o=vec4(c*.72+texture(tB,v).rgb,1.); }",td=kr+Ya+`in vec2 v; out vec4 o; uniform sampler2D tDep; uniform mat4 uInv; uniform vec4 uQ; uniform vec2 uPix; uniform float uNear,uFar;
vec3 wp(vec2 u){ float z=textureLod(tDep,u,0.).r; vec4 p=uInv*vec4(vec3(u,z)*2.-1.,1.); return p.xyz/p.w; }
float lin(vec2 u){ float z=textureLod(tDep,u,0.).r*2.-1.; return 2.*uNear*uFar/(uFar+uNear-z*(uFar-uNear)); }
void main(){ vec3 P=wp(v),d=P-cameraPosition; float L=length(d); d/=L; float E=min(L,46.),j=ign(gl_FragCoord.xy),s=0.; int N=int(uQ.x);
  for(int i=0;i<N;i++){ float t=(float(i)+j)/uQ.x; t*=t; float w=2.*sqrt(t)/uQ.x*E; vec3 p=cameraPosition+d*t*E; vec2 q=p.xz-uSun.xz/uSun.y*p.y; float in_=step(length(q),19.); s+=mix(.12,archSun(p),in_)*exp(-p.y*.10)*w; }
  float g=dot(d,uSun),ph=.35+1.6*pow(max(g,0.),5.)+.35*g*g; float ao=1.;
  vec3 n=normalize(cross(dFdx(P),dFdy(P))+1e-9);
  if(uQ.y>0.&&L<60.){ float z=lin(v),r=uQ.z/z,oc=0.; if(dot(n,d)>0.)n=-n; int M=int(uQ.y);
    for(int i=0;i<M;i++){ float a=(float(i)+j)*2.39996,k=sqrt((float(i)+.5)/uQ.y); vec3 e=wp(v+vec2(cos(a),sin(a)*uPix.x/uPix.y)*k*r)-P; float l=dot(e,e); oc+=max(dot(e,n)-.02*z*.08-.012,0.)/(l+.04)*smoothstep(uQ.z*uQ.z*6.,0.,l); } ao=clamp(1.-oc/uQ.y*.95,0.,1.); }
  o=vec4(s*ph*.045,ao,L*.01,1.); }`,nd=kr+Ya+`in vec2 v; out vec4 o; uniform sampler2D tA,tBl,tV,tDep; uniform vec2 uT,uTV; uniform vec4 uFx; uniform float uNear,uFar; uniform vec3 uSunS;
float lin(vec2 u){ float z=textureLod(tDep,u,0.).r*2.-1.; return 2.*uNear*uFar/(uFar+uNear-z*(uFar-uNear)); }
void main(){ vec3 c=texture(tA,v).rgb; vec2 e=v-.5;
  vec3 b=(texture(tA,v+vec2(uT.x,0.)).rgb+texture(tA,v-vec2(uT.x,0.)).rgb+texture(tA,v+vec2(0.,uT.y)).rgb+texture(tA,v-vec2(0.,uT.y)).rgb)*.25; vec3 sh=c/(1.+c)-b/(1.+b); c=max(c+sh*uFx.x*(1.+c),c*.5);
  // joint blur removes the dither from shafts and occlusion without bleeding over silhouettes
  vec3 m=vec3(0.); float w=0.; float L=texture(tV,v).b; for(int i=0;i<9;i++){ vec3 q=textureLod(tV,v+(vec2(float(i%3),float(i/3))-1.)*uTV*1.3,0.).rgb; float k=exp(-abs(q.b-L)*40./(L+.02)*.3)+.001; m+=q*k; w+=k; } m/=w;
  c*=mix(1.,m.g,uFx.y); c+=m.r*uSunCol*uHaze.rgb*uFx.z*.45; c+=texture(tBl,v).rgb*.055;
  float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.10);
  c*=1.-dot(e,e)*uFx.w*1.05; c=tone(c);
  // filmic split tone + fine grain
  float y=dot(c,vec3(.33)); c=mix(c,c*vec3(.95,.99,1.07),(1.-smoothstep(0.,.45,y))*.5); c=mix(c,c*vec3(1.03,1.,.94),smoothstep(.45,1.,y)*.6);
  c+=(ign(gl_FragCoord.xy+fract(uTime)*97.)-.5)*.018*(1.-y*.6); o=vec4(c,1.); }`});function $0(){return sd(1024,256,(i,e,t)=>{i.fillStyle="#000",i.fillRect(0,0,e,t);let n=Qa(77),s=(o,a,l,h)=>{let u=i.createRadialGradient(o,a,0,o,a,l);u.addColorStop(0,`rgba(255,255,255,${h})`),u.addColorStop(.72,`rgba(255,255,255,${h*.85})`),u.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=u,i.beginPath(),i.arc(o,a,l,0,7),i.fill()};for(let o=0;o<2;o++){i.save(),i.beginPath(),i.rect(o*256,0,256,256),i.clip();let a=o*256+128;for(let l=0;l<(o?9:26);l++){let h=n()*7,u=n()*(o?22:46);s(a+Ka(h)*u,128+$a(h)*u,12+n()*(o?16:30),.75)}for(let l=0;l<90;l++){let h=o?-.6+n()*1.2:n()*7,u=40+n()*n()*84,d=1.2+n()*5*(1-u/150);for(let f=0;f<4;f++)s(a+Ka(h)*(u-f*d),128+$a(h)*(u-f*d),d,.7)}i.restore()}i.save(),i.translate(640,128),i.filter="blur(5px)",i.fillStyle="#fff",i.beginPath(),i.ellipse(0,52,24,30,0,0,7),i.fill(),i.beginPath(),i.ellipse(6,0,16,46,0,0,7),i.fill(),i.beginPath(),i.ellipse(-2,-46,33,30,.2,0,7),i.fill();for(let o=0;o<5;o++)i.beginPath(),i.arc(-28+o*14,-86+o*o*1.6,9-o*.7,0,7),i.fill();i.restore();let r=i.createRadialGradient(896,128,0,896,128,126);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.35,"rgba(255,255,255,.62)"),r.addColorStop(.7,"rgba(255,255,255,.16)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.fillRect(768,0,256,256)})}function K0(){return sd(256,128,i=>{i.fillStyle="#000",i.fillRect(0,0,256,128);let e=i.createRadialGradient(64,64,0,64,64,60);e.addColorStop(0,"#fff"),e.addColorStop(.45,"#ddd"),e.addColorStop(1,"#000"),i.fillStyle=e,i.fillRect(0,0,128,128);let t=Qa(5);i.globalCompositeOperation="lighter";for(let n=0;n<46;n++){let s=t()*7,r=t()*30,o=10+t()*20,a=192+Ka(s)*r,l=64+$a(s)*r;e=i.createRadialGradient(a,l,0,a,l,o),e.addColorStop(0,"rgba(255,255,255,.13)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(128,0,128,128)}})}function rd(i,e){let t=new Ga({canvas:i,antialias:!0,alpha:!1,stencil:!1,powerPreference:"high-performance"});t.outputColorSpace=ui,t.autoClear=!1,t.info.autoReset=!1;let n=new cn(55,1,.12,260),s=new Qi,r=new Qi;s.matrixWorldAutoUpdate=r.matrixWorldAutoUpdate=!1;let o=new z(...At.bin.arena.meta.sun).normalize(),a=ae=>new z(...ae),l={uSun:{value:o},uSunCol:{value:a(yi[0].sun)},uIndCol:{value:a(yi[0].ind)},uHaze:{value:new bt(...yi[0].haze)},uDirect:{value:1},uExpo:{value:1.5},uTime:{value:0},tL0:{value:At.tex.lm_floor},tS0:{value:At.tex.sun_floor},tSh:{value:null},uShM:{value:new St},uShP:{value:new z}},h={tEnv:{value:At.env.tex},uSH:{value:At.env.sh}},u=(ae,Ce,Be={},Ve={})=>new Ds({glslVersion:zs,vertexShader:kr+ae,fragmentShader:kr+Ya+Ce,uniforms:{...l,...Be},...Ve}),d=(ae,Ce,Be=0,Ve=s)=>{let $e=new qt(ae,Ce);return $e.frustumCulled=!1,$e.matrixAutoUpdate=!1,$e.renderOrder=Be,Ve.add($e),$e},f=_i(8,t.capabilities.getMaxAnisotropy()),m=[],v=new Set,x=At.bin.arena,p={floor:["sand",[1,.9,.76],[.95,1.15]],podium:["podium",[1.02,.94,.84],[.78,1.25]],marble:["marble",[.98,.93,.86],[.42,.8]],seat:["seat",[.94,.86,.75],[.9,1]],red:["red",[1,1,1],[.85,1]],wood:["wood",[1,1,1],[.8,1]],metal:["metal",[.75,.7,.66],[.5,1]],cloth:["seat",[1,1,1],[1,1]]},c=(ae,Ce,Be)=>new hn(ae,Ce,Be);for(let[ae,[Ce,Be,Ve]]of Object.entries(p)){let $e=x.meshes[ae];if(!$e)continue;let it=new Xt;it.setAttribute("position",c($e.p,3,!0)),it.setAttribute("normal",c($e.n,3,!0)),it.setAttribute("uv",c($e.u0,2,!($e.u0 instanceof Float32Array))),$e.u1&&it.setAttribute("uv1",c($e.u1,2,!0)),it.setIndex(c($e.i,1));for(let wt of["_d","_n"])v.add(At.tex[Ce+wt]);let Ke=u(Uu,Nu,{uPS:{value:$e.s},tD:{value:At.tex[Ce+"_d"]},tN:{value:At.tex[Ce+"_n"]},tL:{value:At.tex.lm_atlas},tS:{value:At.tex.sun_atlas},uTint:{value:a(Be)},uMat:{value:new ut(...Ve)}},{side:Qt});ae==="floor"&&(Ke.defines={FLOOR:1}),ae==="cloth"&&(Ke.defines={CLOTH:1}),m.push(Ke),d(it,Ke,ae==="floor"?3:2)}{let ae=new Sr(1,24,12),Ce=Math.atan2(-o.z,-o.x),Be=(.59497-.5)*2*Ja;d(ae,u(ku,Vu,{tK:{value:At.tex.sky},uRot:{value:Be-Ce},uSkyCol:{value:a([1,1,1])}},{side:tn,depthWrite:!1,depthFunc:hi}),5),l.uSkyCol=s.children.at(-1).material.uniforms.uSkyCol}let y=()=>{let ae=new Ns;return ae.setAttribute("position",c(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),ae.setIndex([0,1,2,0,2,3]),ae},b=(ae,Ce,Be,Ve,$e)=>{let it=new ji(new Float32Array(Be*Ve),Be);return $e&&it.setUsage(Lr),ae.setAttribute(Ce,it),it},S={value:.2},P;{let ae=y(),Ce=Qa(4242),Be=[],Ve=x.meta;Ve.rows.forEach(([Ke,wt],Rt)=>{let zt=Math.floor(2*Ja*Ke/.68);for(let Tt=0;Tt<zt;Tt++){let Ot=(Tt+Ce()*.5)/zt*2*Ja,Jt=Ot/(2*Ja)*Ve.NP%2;_i(Jt,2-Jt)<.13||Ce()<.1+.2*(Rt>9)||Be.push([Ot,Ke+(Ce()-.5)*.16,wt,Ve.rowv[Rt],Ce(),Ce()<.55?0:1,Math.floor(Ce()*4),.92+Ce()*.14])}});for(let Ke=Be.length-1;Ke>0;Ke--){let wt=Math.floor(Ce()*(Ke+1));[Be[Ke],Be[wt]]=[Be[wt],Be[Ke]]}let $e=b(ae,"iA",4,Be.length),it=b(ae,"iB",4,Be.length);Be.forEach((Ke,wt)=>{$e.array.set(Ke.slice(0,4),wt*4),it.array.set(Ke.slice(4),wt*4)}),P=d(ae,u(Hu,Gu,{tD:{value:At.tex.crowd},tL:{value:At.tex.lm_atlas},tS:{value:At.tex.sun_atlas},uCheer:S},{side:Qt}),4),P.total=Be.length}let E=new Float32Array(Br*Ws*4),I=new Ni(E,Br,Ws,un,Cn);I.needsUpdate=!0;let N={};for(let ae of["hero","z1","z2","z3","brute"]){let Ce=At.bin[ae],Be=ae==="hero"?1:24,Ve=At.tex;Ve[ae+"_col"].anisotropy=Ve[ae+"_nor"].anisotropy=_i(4,f);let $e=u(Ou,zu,{...h,uPallor:{value:ae==="z2"?.85:ae==="z3"?.8:ae==="brute"?.5:0},uPS:{value:4},tB:{value:I},tC:{value:Ve[ae+"_col"]},tM:{value:Ve[ae+"_nor"]},tO:{value:Ve[ae+"_orm"]}},{side:Qt}),it=u(Bu,Ec,{uPS:{value:4},tB:{value:I}},{side:Qt,colorWrite:!1});it.fragmentShader=Ec;let Ke=Tt=>{let Ot=new Ns;return Ot.setAttribute("position",c(Tt.p,3,!0)),Ot.setAttribute("normal",c(Tt.n,3,!0)),Ot.setAttribute("uv",c(Tt.u0,2,!0)),Ot.setAttribute("skinIndex",c(Tt.si,4)),Ot.setAttribute("skinWeight",c(Tt.sw,4,!0)),Ot.setIndex(c(Tt.i,1)),Ot.slots=b(Ot,"iSlot",1,Be,!0),Ot.instanceCount=0,Ot},wt=Ke(Ce.lod[0]),Rt=Ke(Ce.lod[1]),zt=Ke(Ce.lod[1]);N[ae]={lod:[d(wt,$e),d(Rt,$e)],sh:d(zt,it,0,r),r:Ce.height*.9}}let w=260,T=y(),L=b(T,"iA",4,w,!0),G=b(T,"iB",4,w,!0);d(T,u(Wu,Xu,{tD:{value:$0()}},{transparent:!0,depthWrite:!1,side:Qt}),6),T.instanceCount=w;let W=420,X=y(),K=b(X,"iA",4,W,!0),H=b(X,"iB",4,W,!0),de=b(X,"iC",4,W,!0),$={transparent:!0,depthWrite:!1,blending:Yo,blendSrc:Zo,blendDst:As,side:Qt};d(X,u(qu,Yu,{tD:{value:K0()}},$),8);let le=new Xt,ve={value:720};le.setAttribute("position",c(Float32Array.from({length:420*3},J0),3));let Se=new vr(le,u(Zu,Ju,{uPx:ve},$));Se.frustumCulled=!1,Se.renderOrder=7,s.add(Se);let We=40,et=new Xt,ft=c(new Float32Array(We*6),3).setUsage(Lr),J=c(new Float32Array(We*4),2).setUsage(Lr),se=[];for(let ae=0;ae<We-1;ae++)se.push(ae*2,ae*2+1,ae*2+2,ae*2+1,ae*2+3,ae*2+2);et.setAttribute("position",ft),et.setAttribute("uv",J),et.setIndex(se);let re={value:new bt(1,1,1,0)},Ue=d(et,u($u,Ku,{uCol:re},$),9),Ae=u("in vec3 position,normal; uniform mat4 modelMatrix; out vec3 vN,vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*p; }",Tc+"in vec3 vN,vP; out vec4 o; uniform vec3 uTint; void main(){ vec3 N=normalize(vN),V=normalize(cameraPosition-vP); vec3 F=vec3(.95,.62,.24); float s=archSun(vP); vec3 c=ggx(N,V,uSun,F,.28)*uSunCol*5.*s+env(reflect(-V,N),.28)*envF(F,.28,max(dot(N,V),.02))*1.5+uTint; o=outc(haze(c,vP),1.); }",{...h,uTint:{value:a([.05,.02,0])}},{side:Qt}),ze=new yr([[0,0],[.13,0],[.12,.02],[.03,.05],[.025,.13],[.05,.16],[.13,.2],[.16,.3],[.15,.36],[.135,.36],[.14,.3],[0,.22]].map(ae=>new ut(...ae)),20);new xr(new Ls(.09,.09,.018,14),Ae,1).dispose();let st=(()=>{let ae=[],Ce=[],Be=[],Ve=Qa(9),$e=new Ls(.075,.075,.016,12),it=new z,Ke=new St;for(let Rt=0;Rt<14;Rt++){let zt=Ve()*7,Tt=Ve()*.2;Ke.makeRotationFromEuler(new Un((Ve()-.5)*.9,Ve()*6,(Ve()-.5)*.9)).setPosition(Ka(zt)*Tt,.02+(.2-Tt)*Ve()*.7,$a(zt)*Tt);let Ot=ae.length/3,Jt=$e.attributes.position,_=$e.attributes.normal;for(let B=0;B<Jt.count;B++)it.fromBufferAttribute(Jt,B).applyMatrix4(Ke),ae.push(it.x,it.y,it.z),it.fromBufferAttribute(_,B).transformDirection(Ke),Ce.push(it.x,it.y,it.z);for(let B of $e.index.array)Be.push(B+Ot)}let wt=new Xt;return wt.setAttribute("position",c(new Float32Array(ae),3)),wt.setAttribute("normal",c(new Float32Array(Ce),3)),wt.setIndex(Be),wt})(),U=new Us(-13,13,13,-13,1,70);U.matrixWorldAutoUpdate=!0;let Ye,_e,tt,Me=[],Le,be,Ne=1,lt=1,nt=1,C=(ae,Ce,Be={})=>new wn(Za(1,ae|0),Za(1,Ce|0),{type:Qn,depthBuffer:!1,minFilter:Kt,magFilter:Kt,...Be}),M=new Qi,k=new Ki,Y=new Xt;Y.setAttribute("position",c(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let ne=new qt(Y);ne.frustumCulled=!1,M.add(ne);let q=(ae,Ce)=>new Ds({glslVersion:zs,vertexShader:"precision highp float;"+Qu,fragmentShader:ae,uniforms:Ce,depthTest:!1,depthWrite:!1}),Te=()=>({value:new ut}),ce=()=>({value:null}),Q=q(ju,{tA:ce(),uT:Te(),uK:{value:0}}),Re=q(ed,{tA:ce(),tB:ce(),uT:Te()}),oe={value:n.near},me={value:n.far},Oe=ce(),Ie=q(td,{...l,tDep:Oe,uInv:{value:new St},uQ:{value:new bt},uPix:Te(),uNear:oe,uFar:me}),ge=q(nd,{...l,tA:ce(),tBl:ce(),tV:ce(),tDep:Oe,uT:Te(),uTV:Te(),uFx:{value:new bt(.5,1,1,.55)},uNear:oe,uFar:me,uSunS:{value:new z}});k.matrixWorldAutoUpdate=!1;let Ze=(ae,Ce)=>{k.matrixWorld.copy(n.matrixWorld),ne.material=ae,t.setRenderTarget(Ce),t.render(M,k)};function O(){let ae=i.clientWidth||innerWidth,Ce=i.clientHeight||innerHeight,Be=_i(devicePixelRatio||1,Le.ratio),Ve=ae*Be,$e=Ce*Be,it=_i(1,Math.sqrt(Le.cap/(Ve*$e)))*nt;if(Le.exact?(Ve=Le.exact,$e=Ve*Ce/ae):(Ve*=it,$e*=it),Ve=Za(160,Math.round(Ve)),$e=Za(90,Math.round($e)),!(Ve===Ne&&$e===lt&&(_e||!Le.post))&&(Ne=Ve,lt=$e,n.aspect=ae/Ce,ve.value=$e,t.setPixelRatio(1),t.setSize(Ne,lt,!1),ue(),Le.post)){let Ke=new Fi(Ne,lt,Gn);_e=C(Ne,lt,{depthBuffer:!0,depthTexture:Ke,samples:Le.samples}),tt=C(Ne/2,lt/2);for(let wt=0,Rt=Ne/2,zt=lt/2;wt<5;wt++,Rt/=2,zt/=2)Me.push([C(Rt,zt),C(Rt,zt)])}}function ue(){_e?.depthTexture?.dispose(),_e?.dispose(),tt?.dispose(),Me.forEach(ae=>ae.forEach(Ce=>Ce.dispose())),_e=tt=null,Me=[]}function pe(ae){if(ae===be)return;be=ae,Le=Xs[ae],Ye?.depthTexture?.dispose(),Ye?.dispose();let Ce=new Fi(Le.shadow,Le.shadow,Gn);Ce.compareFunction=Pr,Ce.minFilter=Ce.magFilter=Kt,Ye=new wn(Le.shadow,Le.shadow,{depthTexture:Ce,depthBuffer:!0,generateMipmaps:!1}),l.tSh.value=Ce,l.uShP.value.set(1/Le.shadow,Le.taps,Le.soft),l.uDirect.value=Le.post?0:1,P.geometry.instanceCount=_i(P.total,Le.crowd),le.setDrawRange(0,Le.motes);let Be=_i(f,Le.aniso);for(let Ve of v)Ve.anisotropy!==Be&&(Ve.anisotropy=Be,Ve.needsUpdate=!0);for(let Ve of m)!!Ve.defines.LITE==!!Le.post&&(Le.post?delete Ve.defines.LITE:Ve.defines.LITE=1,Ve.needsUpdate=!0);Ne=lt=1,_e=null,O()}pe(e);let we=new es,ie=new St,j=new Hn,Ee=new z,Xe=[1,1,1],ht={calls:0,triangles:0},ot=0,Gt=1,Ft=null,Si=new Set;return{gl:t,cam:n,scene:s,boneData:E,sun:o,stats:ht,TR:We,uCheer:S,get size(){return[Ne,lt]},get tier(){return be},get scale(){return nt},setTier:pe,resize:O,setScale(ae){nt=ae,O()},dispose(){t.dispose()},weather:()=>ot,warm(){for(let Be in At.tex)t.initTexture(At.tex[Be]);let ae=new qt(ze,Ae),Ce=[];s.add(ae),s.traverse(Be=>{Be.visible||(Be.visible=!0,Ce.push(Be))}),t.setRenderTarget(_e||null),t.compile(s,n),t.compile(r,U),Ce.forEach(Be=>Be.visible=!1),s.remove(ae),t.setRenderTarget(null)},setWeather(ae,Ce){return Ft={s:l.uSunCol.value.clone(),i:l.uIndCol.value.clone(),k:l.uSkyCol.value.clone(),h:l.uHaze.value.clone(),e:l.uExpo.value,v:ge.uniforms.uFx.value.z},ot=ae,Gt=Ce?.999:0,yi[ae].name},decal:{A:L,B:G,max:w},fx:{A:K,B:H,C:de,max:W,geo:X},prop(ae){let Ce=new qt(ae==="chalice"?ze:st,Ae);return Ce.matrixWorldAutoUpdate=!0,Ce.renderOrder=1,s.add(Ce),Si.add(Ce),Ce},unprop(ae){s.remove(ae),Si.delete(ae)},trail(ae,Ce,Be,Ve,$e){let it=_i(ae.length,We);if(Ue.visible=it>1&&$e>.01,!!Ue.visible){for(let Ke=0;Ke<it;Ke++)ft.array.set(ae[ae.length-it+Ke],Ke*6),J.array.set([Ke/(it-1),0,Ke/(it-1),1],Ke*4);ft.needsUpdate=J.needsUpdate=!0,et.setDrawRange(0,(it-1)*6),re.value.set(Ce,Be,Ve,$e*(Le.post?1:.55))}},draw(ae,Ce,Be,Ve={}){if(l.uTime.value+=ae,Gt<1){Gt=_i(1,Gt+ae/1.6);let _=yi[ot],B=Gt*Gt*(3-2*Gt),g=(A,D,F)=>A.copy(D).lerp(Ee.set(...F),B);g(l.uSunCol.value,Ft.s,_.sun),g(l.uIndCol.value,Ft.i,_.ind),g(l.uSkyCol.value,Ft.k,_.sky),l.uHaze.value.copy(Ft.h).lerp(new bt(..._.haze),B),l.uExpo.value=Ft.e+(_.expo-Ft.e)*B,ge.uniforms.uFx.value.z=Ft.v+(_.vol-Ft.v)*B}O(),n.updateProjectionMatrix(),n.updateMatrixWorld();for(let _ of Si)_.updateMatrixWorld(!0);ie.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),we.setFromProjectionMatrix(ie);for(let _ in N){let B=N[_];B.lod[0].geometry.instanceCount=B.lod[1].geometry.instanceCount=B.sh.geometry.instanceCount=0}let $e=Ce.map(_=>[_,(_.x-n.position.x)**2+(_.z-n.position.z)**2]).sort((_,B)=>_[1]-B[1]),it=Le.lod0;for(let[_,B]of $e){_.write(E);let g=N[_.rig.name],A=g.sh.geometry;if((_.x-Be.x)**2+(_.z-Be.z)**2<210&&(A.slots.array[A.instanceCount++]=_.slot),j.center.set(_.x,_.y+.9,_.z),j.radius=g.r*_.scale,!we.intersectsSphere(j))continue;let D=Ve.close||it>0&&B<260?(it--,0):1,F=g.lod[D].geometry;F.slots.array[F.instanceCount++]=_.slot}for(let _ in N)for(let B of[...N[_].lod,N[_].sh]){let g=B.geometry;B.visible=g.instanceCount>0,B.visible&&(g.slots.needsUpdate=!0)}I.needsUpdate=!0,t.info.reset();let Ke=26/Le.shadow;Ee.set(Math.round(Be.x/Ke)*Ke,.8,Math.round(Be.z/Ke)*Ke),U.position.copy(Ee).addScaledVector(o,34),U.lookAt(Ee),U.updateMatrixWorld(),U.updateProjectionMatrix(),l.uShM.value.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse);let wt=l.tSh.value;l.tSh.value=null,t.setRenderTarget(Ye),t.clear(!0,!0,!1),t.render(r,U),l.tSh.value=wt;let Rt=Ve.target||null;if(!Le.post){t.setRenderTarget(Rt),t.clear(!0,!0,!1),t.render(s,n),ht.calls=t.info.render.calls,ht.triangles=t.info.render.triangles;return}t.setRenderTarget(_e),t.clear(!0,!0,!1),t.render(s,n),ht.triangles=t.info.render.triangles,Oe.value=_e.depthTexture,Ie.uniforms.uInv.value.copy(ie).invert(),Ie.uniforms.uQ.value.set(Le.vol,Le.ao,.55,0),Ie.uniforms.uPix.value.set(Ne,lt),Ze(Ie,tt);let zt=_e.texture,Tt=Ne,Ot=lt;for(let _=0;_<5;_++)Q.uniforms.tA.value=zt,Q.uniforms.uT.value.set(1/Tt,1/Ot),Q.uniforms.uK.value=_?0:1.1,Ze(Q,Me[_][0]),zt=Me[_][0].texture,Tt=Me[_][0].width,Ot=Me[_][0].height;for(let _=3;_>=0;_--){let B=_===3?Me[4][0]:Me[_+1][1];Re.uniforms.tA.value=B.texture,Re.uniforms.tB.value=Me[_][0].texture,Re.uniforms.uT.value.set(1/B.width,1/B.height),Ze(Re,Me[_][1])}let Jt=ge.uniforms;Jt.tA.value=_e.texture,Jt.tBl.value=Me[0][1].texture,Jt.tV.value=tt.texture,Jt.uT.value.set(1/Ne,1/lt),Jt.uTV.value.set(2/Ne,2/lt),Jt.uFx.value.y=Le.ao?.9:0,Ze(ge,Rt),ht.calls=t.info.render.calls}}}var $a,Ka,_i,Za,Ja,J0,Vy,sd,Qa,Xs,yi,od=Yn(()=>{Xa();Fr();wc();id();({sin:$a,cos:Ka,min:_i,max:Za,PI:Ja,random:J0,atan2:Vy}=Math),sd=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new _r(n);return s.generateMipmaps=!0,s.minFilter=An,s},Qa=i=>()=>((i=i*16807%2147483647)-1)/2147483646;Xs={low:{aniso:3,ratio:1,cap:1280*720,shadow:1024,taps:1,soft:1,crowd:2200,lod0:0,motes:110,post:0},medium:{aniso:4,ratio:1,cap:1600*900,shadow:1536,taps:5,soft:2.2,crowd:3200,lod0:6,motes:260,post:1,vol:8,ao:0,samples:4},high:{aniso:8,ratio:1.5,cap:2560*1440,shadow:2048,taps:10,soft:2.6,crowd:3600,lod0:18,motes:420,post:1,vol:18,ao:9,samples:4}},yi=[{name:"Golden Hour",sun:[1.5,1.25,.96],ind:[.84,.86,.92],sky:[1,1,1],haze:[.5,.43,.36,.0035],expo:1.55,vol:1},{name:"Dusk",sun:[1.3,.7,.38],ind:[.52,.52,.74],sky:[.95,.56,.48],haze:[.36,.2,.16,.0065],expo:1.55,vol:1.5},{name:"Ash",sun:[.4,.34,.28],ind:[.66,.66,.7],sky:[.52,.5,.5],haze:[.3,.27,.25,.017],expo:1.6,vol:1.1}]});function ad(i){let e=[],t=[],n=i.fx,s=i.decal,r=0,o=0,a=150,l=50,h=(f,m,v,x,p,c,y,b,S,P,E,I={})=>{e.length>=n.max&&e.shift(),e.push({kind:f,x:m,y:v,z:x,vx:p,vy:c,vz:y,size:b,life:S,age:0,c:P,a:E,g:9.8,drag:.4,grow:0,...I})},u=(f,m,v,x,p,c,y,b,S)=>{s.A.array.set([m,v,x,p],f*4),s.B.array.set([c,y,b,S],f*4)},d={blood(f,m,v,x,p,c,y=1){for(let b=0;b<c;b++){let S=(1.4+vt()*3.6)*y,P=(vt()-.5)*1.5,E=qs(P),I=cs(P);h(0,f,m+(vt()-.5)*.3,v,(x*E-p*I)*S,.6+vt()*2.6*y,(p*E+x*I)*S,.012+vt()*vt()*.05,1.2,[.16,.006,.004],1,{drag:.9,drop:vt()<.28})}h(2,f,m,v,x*1.2,.2,p*1.2,.3,.34,[.2,.012,.008],.5,{g:1,drag:3,grow:2.2})},sparks(f,m,v,x,p=1,c=[3.2,1.7,.55]){for(let y=0;y<x;y++){let b=vt()*2*Ac,S=vt()*1.5-.3,P=(2+vt()*6)*p;h(1,f,m,v,qs(b)*P,(.5+S)*P*.7,cs(b)*P,.008+vt()*.012,.18+vt()*.4,c,1,{drag:1.6})}},dust(f,m,v,x=1,p=.1){for(let c=0;c<v;c++){let y=vt()*2*Ac,b=vt()*1.5*x;h(2,f+qs(y)*.15,p+vt()*.12,m+cs(y)*.15,qs(y)*b,.15+vt()*.6*x,cs(y)*b,.22+vt()*.3,.7+vt()*.9,[.42,.34,.25],.26,{g:.1,drag:2.4,grow:1.1})}},grit(f,m,v,x=1){for(let p=0;p<v;p++){let c=vt()*2*Ac,y=(.6+vt()*2.2)*x;h(0,f,.05,m,qs(c)*y,1+vt()*2.2*x,cs(c)*y,.008+vt()*.018,.9,[.4,.31,.22],1,{drag:.6})}},ash(){let f=i.cam.position,m=vt()*7,v=vt()*9;h(2,f.x+qs(m)*v,4+vt()*3,f.z+cs(m)*v,(vt()-.5)*.7,-.5-vt()*.4,.4+vt()*.5,.018+vt()*.03,7,[.55,.53,.5],1.4,{g:0,drag:0,flutter:1})},splat(f,m,v,x=0,p=vt()*7,c=0,y=1){let b=t[r]={x:f,z:m,size:v,cell:x,rot:p,t:0,grow:c,alpha:y,i:r};return r=(r+1)%a,b},foot(f,m,v,x,p){u(a+o,f,m,v,.33,(p>.1,2),.9,1,x?-.42:.42),o=(o+1)%l},clear(){e.length=t.length=0,r=o=0,s.B.array.fill(0)},update(f,m,v){for(let p=e.length-1;p>=0;p--){let c=e[p];c.age+=f;let y=Math.exp(-c.drag*f);c.vx*=y,c.vz*=y,c.vy=c.vy*y-c.g*f,c.flutter&&(c.vx+=cs(c.age*3+c.z)*f),c.x+=c.vx*f,c.y+=c.vy*f,c.z+=c.vz*f,c.size+=c.grow*f,c.y<.015&&c.kind!==2&&(c.kind===0?(c.drop&&d.splat(c.x,c.z,.12+vt()*.2,1,Math.atan2(c.vz,c.vx)),c.age=99):(c.y=.015,c.vy*=-.4)),c.age>c.life&&(e[p]=e[e.length-1],e.pop())}n.geo.instanceCount=e.length,e.forEach((p,c)=>{let y=p.age/p.life,b=c*4,S=p.kind===2?p.a*Q0(1,y*8)*(1-y)*(1-y):p.kind===1?1-y*y:1,P=p.kind===1?.02:p.kind===0?.016:0;n.A.array[b]=p.x,n.A.array[b+1]=p.y,n.A.array[b+2]=p.z,n.A.array[b+3]=p.size,n.B.array[b]=p.c[0],n.B.array[b+1]=p.c[1],n.B.array[b+2]=p.c[2],n.B.array[b+3]=S,n.C.array[b]=p.vx*P,n.C.array[b+1]=p.vy*P,n.C.array[b+2]=p.vz*P,n.C.array[b+3]=p.kind}),e.length&&(n.A.needsUpdate=n.B.needsUpdate=n.C.needsUpdate=!0);for(let p of t){p.t+=f;let c=p.grow?.35+.65*(1-Math.exp(-p.t/p.grow)):1;u(p.i,p.x,p.z,p.rot,p.size*c,p.cell,p.alpha,j0(.25,1-p.t/25),1)}let x=a+l;for(let p of m)x<s.max&&u(x++,p.x,p.z,0,p.size,3,p.a,0,1);for(let p of v)x<s.max&&u(x++,p.x,p.z,0,p.size,3,p.a,1,1);for(;x<s.max;x++)s.B.array[x*4+1]=0;s.A.needsUpdate=s.B.needsUpdate=!0}};return d}var vt,cs,qs,Q0,j0,Ac,ld=Yn(()=>{({random:vt,sin:cs,cos:qs,min:Q0,max:j0,PI:Ac}=Math)});function cd(i){ja=i;for(let e of Object.values(Rc))e.muted=i;hs&&(hs.gain.value=i?0:.73)}function hd(){if(!yn&&window.AudioContext){yn=new AudioContext,hs=yn.createGain(),hs.gain.value=ja?0:.73,hs.connect(yn.destination);for(let i of["snarl","slash"])fetch(Nr(i+".mp3")).then(e=>e.arrayBuffer()).then(e=>yn.decodeAudioData(e)).then(e=>Cc[i]=e).catch(()=>{})}yn?.state==="suspended"&&yn.resume()}function ki(i){if(Rn&&Rn.pause(),Rn=null,!i)return;let e=Rc[i]??=new Audio(Nr(i+".mp3"));e.muted=ja,e.loop=i==="battle",e.volume=e.loop?.38:.87,e.currentTime=0,Rn=e,e.play().catch(()=>{})}function el(i){i?Rn?.pause():Rn?.play().catch(()=>{})}function Pt(i="ui",e=1,t=1){if(!yn||ja)return;let n=yn.currentTime,s=yn.createGain();if(s.connect(hs),Cc[i]){let u=yn.createBufferSource();u.buffer=Cc[i],u.playbackRate.value=t,s.gain.value=e,u.connect(s),u.start();return}let[r,o,a,l]={ui:[850,355,.09,"sine"],dash:[270,38,.24,"triangle"],hurt:[108,36,.24,"sawtooth"],boom:[120,30,.68,"triangle"],gold:[1280,1840,.24,"sine"],clang:[1640,620,.16,"triangle"],bash:[165,42,.26,"sawtooth"],shatter:[520,95,.28,"square"],slam:[92,24,.55,"sawtooth"],parry:[2320,1280,.34,"triangle"],crit:[620,140,.26,"sawtooth"],pickup:[980,1520,.26,"sine"]}[i]||[];if(!r)return;if(i==="parry"){let u=yn.createOscillator(),d=yn.createGain();u.type="sine",u.frequency.setValueAtTime(3480*t,n),u.frequency.exponentialRampToValueAtTime(1920*t,n+.32),d.gain.setValueAtTime(.18*e,n),d.gain.exponentialRampToValueAtTime(.001,n+.36),u.connect(d),d.connect(hs),u.start(),u.stop(n+.36)}let h=yn.createOscillator();h.type=l,h.frequency.setValueAtTime(r*t,n),h.frequency.exponentialRampToValueAtTime(o*t,n+a*.73),s.gain.setValueAtTime(.25*e,n),s.gain.exponentialRampToValueAtTime(.001,n+a),h.connect(s),h.start(),h.stop(n+a)}function ud(i){!Rn||Rn!==Rc.intro||Rn.readyState<2||Rn.paused||Rn.seeking||Math.abs(Rn.currentTime-i)>.23&&(Rn.currentTime=i)}var yn,ja,hs,Rn,Cc,Rc,Ic=Yn(()=>{Sc();ja=!1,Cc={},Rc={}});function tx(i){let e=i.getContext(),t=e.getExtension("WEBGL_debug_renderer_info"),n=String(t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)),s=/swiftshader|llvmpipe|software|basic render/i.test(n),r=/\b(RTX|GTX 1[06-9]|GTX 9[78]|RX [5-9]\d{3}|Arc.{0,6}[AB]\d{3}|Apple M\d|Radeon Pro|Quadro)/i.test(n),o=/mali|adreno|powervr|apple gpu/i.test(n),a=/(iris|xe|vega|radeon\(tm\) graphics|radeon graphics|[67][6-9]0M|8[0-9]0M|GTX|MX\d)/i.test(n);return{name:n,software:s,mobile:o,tier:r?"high":"low",mid:a}}function fd(i,e,t,n){let s=document.createElement("canvas").getContext("webgl2");if(!s)throw new Error("Blood Sands needs WebGL 2, and this browser has it switched off or unavailable.");s.getExtension("WEBGL_lose_context")?.loseContext();let r=rd(i,"low"),o=tx(r.gl),a=r.cam,l=ad(r);i.addEventListener("webglcontextlost",_=>{_.preventDefault(),dispatchEvent(new Event("bloodsands:contextlost"))});let h=Xs[t.quality]?t.quality:"auto",u="low",d="high",f=_=>{u=_,r.setTier(_),x.tier=_,m.reset(.8)},m={n:0,t:0,skip:0,good:0,avg:16,reset(_=0){this.n=this.t=this.good=0,this.skip=_},add(_){if(this.skip>0){this.skip-=_;return}if(_>.5||(this.n++,this.t+=_,this.t<1.1))return;let B=this.avg=this.t/this.n*1e3,g=r.scale;if(this.n=this.t=0,B>20.5)this.good=0,h==="auto"&&u!=="low"&&B>24?(d=u==="high"?"medium":"low",r.setScale(1),f(d)):g>.5&&(r.setScale(ke(.5,g*In(Math.sqrt(17/B),.72,.94))),this.skip=.3);else if(B<17.6){if(++this.good<3)return;this.good=0,g<1?(r.setScale(qe(1,g+.07)),this.skip=.3):h==="auto"&&!o.mobile&&!o.software&&u==="low"&&d!=="low"&&o.mid&&(d="medium",f("medium"))}}};function v(_){return h=t.quality=Xs[_]?_:"auto",d="high",r.setScale(1),f(h==="auto"?o.tier:h),e.save(),h}let x={hp:100,score:0,kills:0,wave:1,rage:0,cool:0,bashCool:0,combo:0,blocking:!1,riposte:!1,boss:null,weather:yi[0].name,goalWave:Zs,tier:u,gpuName:o.name,quality:h},p=Array.from({length:Ws-1},(_,B)=>Ws-1-B),c=new zr("hero",0);c.gait="walk",c.scale=1.02;let y={x:0,z:0},b={x:0,z:0,l:0},S=[],P=[],E=[],I=[],N={parries:0,ripostes:0,bossSlowMos:0,pickupsCollected:0,hits:0},w="idle",T=0,L=0,G=0,W=!1,X=!1,K,H,de,$,le,ve,Se,We,et,ft,J,se,re,Ue,Ae,ze,gt,st,U,Ye,_e,tt,Me,Le,be,Ne,lt,nt,C,M,k,Y,ne,q={s:0,b:0,d:0},Te={x:0,z:0},ce={x:0,z:0},Q={yaw:0,pitch:.2,dist:3.8,x:0,y:1.5,z:0,idle:9,side:.42,roll:0},Re=()=>100+t.vitality*25,oe=_=>({x:Lt(_),z:nn(_)}),me=new z,Oe=new z;function Ie(_,B,g,A={}){if(!p.length)return null;let D=ex[_],F=_===3?"brute":_===5?"z3":_===4?"z2":dt()<.6?"z1":"z2",R=new zr(F,p.pop()),V=D.life+8+(x.wave-1)*D.grow*1.6;R.scale=(D.brute?1.04:D.fast?.95:.95+dt()*.1)*(A.boss?1.1:1),R.gait=D.brute?"walkC":["walkA","walkB","walkC"][Vr(dt()*3)],R.tint=dt(),R.gore=dt()*.35;let te={c:R,k:D,type:_,x:B,z:g,hp:V*(A.boss?1.6:1),maxHp:V*(A.boss?1.6:1),boss:!!A.boss,shield:D.legion?55+(x.wave-1)*8:0,stagger:0,slam:0,slamCool:2.6+dt()*1.4,yaw:Dt(-B,-g),vx:0,vz:0,cool:.3+dt()*.6,hit:0,dead:0,bite:0,pace:D.pace()+qe(.95,x.wave*.1),orbit:dt()<.5?-1:1,gate:Ht(B,g)>Js,growl:2+dt()*8};return R.x=B,R.z=g,R.yaw=te.yaw,S.push(te),te}let ge=_=>{p.push(_.c.slot),S.splice(S.indexOf(_),1)};function Ze(){for(;S.length;)ge(S[0]);for(;P.length;)r.unprop(P.pop().mesh);E.forEach(_=>_.hidden=!0),l.clear(),I.length=0,K=H=de=$=le=ve=Se=We=et=ft=se=re=Ue=Ae=ze=gt=st=U=Ne=lt=C=k=Y=ne=0,q.s=q.b=q.d=0,Ye=_e=Me=!1,tt=99,Le=-1,M=.35,nt=Xn,W=!1,G=L=0,y.x=y.z=0,c.yaw=Xn,c.act=c.prev=null,c.shield=0,c.crouch=c.lean=c.gore=c.flash=0,c.speed=0,c.loose=!1,c.flinch=[0,0],c.flv=[0,0],Object.assign(Q,{yaw:Xn,pitch:.12,x:0,y:1.5,z:0,idle:9,dist:3.8}),Hr("damage").style.opacity=0,Object.assign(x,{hp:Re(),score:0,kills:0,wave:1,rage:0,cool:0,bashCool:0,combo:0,blocking:!1,riposte:!1,boss:null,goalWave:Zs,quality:h})}function O(){Ze(),T=0,J=10,be=2.2;for(let[_,B,g]of[[0,-1.6,-11.5],[5,1.9,-12.4],[0,4.6,-11],[0,-5,-12],[4,.3,-15],[0,-8.5,-9.5],[0,8.4,-9.4],[5,-3,-14.6]])Ie(_,B,g);w="intro",i.style.opacity=1,Hr("location").style.opacity=1,m.reset(1),Ke(0)}function ue(){w==="intro"&&(w="fight",y.x=y.z=0,c.yaw=nt=Xn,c.x=c.z=0,Q.yaw=Xn,Q.x=0,Q.z=0,i.style.opacity=1,ki("battle"),e.ready(),e.say("Wave I","Survive the Colosseum horde"))}let pe=(_,B,g)=>me.set(_,B,g).project(a),we=(_,B,g,A,D)=>{let F=pe(_,B,g);F.z<1&&e.callout(A,D,{x:F.x,y:F.y})};function ie(_,B=Js){let g=Ht(_.x,_.z);g>B&&(_.x*=B/g,_.z*=B/g)}let j=_=>Ht(_.x-y.x,_.z-y.z);function Ee(_){if(!_.shield)return;_.shield=0,_.c.noShield=!0,_.c.loose=!0,_.stagger=ke(_.stagger,1.1);let B=oe(_.yaw);l.sparks(_.x+B.x*.5,1.2,_.z+B.z*.5,22,1.1),l.grit(_.x,_.z,18,1.6),l.dust(_.x,_.z,5,1.2,1),Pt("shatter",1.5,.95),we(_.x,2.1,_.z,"SHIELD BREAK!","break")}function Xe(_,B,g,A,D,F){let R=_.x-y.x,V=_.z-y.z,te=Ht(R,V)||1,he=R/te,Z=V/te,ee=_.c;if(N.hits++,_.shield>0&&!D&&fn(pn(_.yaw,Dt(-R,-V)))<1.25){if(A)Ee(_);else if(_.shield-=B*.45,_.hp-=B*.25,_.hit=.16,_.vx=he*g*.45,_.vz=Z*g*.45,l.sparks(_.x-he*.5,1.25,_.z-Z*.5,14,.9),Pt("clang",1.15,.95+dt()*.18),Ae=ke(Ae,.035),K=ke(K,.12),ee.hit(he,Z,.35),_.shield<=0&&Ee(_),_.hp>0)return}let fe=Pc(B*(_.stagger>0?1.5:1)),xe=(_.k.brute?1.5:1.25)*ee.scale;_.hp-=fe,_.hit=.3,_.cool=ke(_.cool,.46),ee.gore=qe(1,ee.gore+(_.k.brute?.07:A?.4:.24)),ee.flash=.35,ee.hit(he,Z,_.k.brute?.3:A?.95:.62),(F||A&&fe>=55)&&we(_.x+(dt()-.5)*.35,_.k.brute?2.35:1.82,_.z,F?fe+" CRIT!":String(fe),F?"crit":A&&fe>=55?"heavy":"dmg"),F&&(Pt("crit",1.45,.95),gt=ke(gt,2.6)),(D||F||(_.k.brute?A&&dt()<.5:A||_.bite<.34||dt()<.4))&&((_.bite>0||_.slam>0)&&ee.stop(),_.bite=_.slam=0);let Pe=_.k.brute?g*.35:g;if(_.vx=he*Pe,_.vz=Z*Pe,l.blood(_.x-he*.12,xe,_.z-Z*.12,he,Z,_.hp<=0?34:A?26:16,A?1.25:1),Ae=ke(Ae,F?.085:A?.062:.034),K=ke(K,A?.24:.13),_.hp>0)return;_.dead=.001,ee.loose=!0;let Ge=fn(pn(_.yaw,Dt(R,V)))<1.5;ee.play(Ge&&dt()<.8?"deathB":dt()<.75?"deathA":"deathB",{full:!0,hold:!0,fade:.09,rate:.95+dt()*.3}),l.splat(_.x+he*.5,_.z+Z*.5,_.k.brute?2.6:1.5+dt()*.5,0,dt()*7,2.4),et=ft>0?et+1:1,ft=4;let Je=_.k.pts*qe(10,et)*(_.boss?3:1);x.kills++,x.score+=Je,x.rage=qe(100,x.rage+_.k.rage+qe(10,et)),t.gold+=_.k.gold+(et>=5?5:0),M=qe(1,M+.16+et*.03),t.bloodlust>0&&et%3===0&&(x.hp=qe(Re(),x.hp+t.bloodlust*3)),_.k.brute?(ht("chalice",_.x+.6,_.z,25),ht("gold",_.x-.6,_.z+.2,45)):x.kills%8===0||et>=6&&x.hp<Re()*.85&&x.kills%3===0?ht("chalice",_.x,_.z,25):x.kills%5===0&&ht("gold",_.x,_.z,25+Vr(dt()*6)*5),(_.k.brute||J===0&&!S.some(ct=>!ct.dead))&&(ze=_.boss?1.1:.5,gt=4,Ae=ke(Ae,.09),K=ke(K,.4),N.bossSlowMos++,M=1,l.dust(_.x,_.z,14,2),l.blood(_.x,xe,_.z,he,Z,30,1.6)),t.best=ke(t.best,x.score),e.save();let Qe=pe(_.x,1.98,_.z);Qe.z<1&&e.reward(Je,et,{x:Qe.x,y:Qe.y})}function ht(_,B,g,A){let D={x:B,z:g};ie(D,Js-.6),P.push({kind:_,x:D.x,z:D.z,value:A,age:0,phase:dt()*6,mesh:r.prop(_)})}function ot(_){let B=b.l>.2?Dt(b.x,b.z):Q.manual?Q.yaw:c.yaw,g=null,A=99;for(let D of S){if(D.dead)continue;let F=j(D);if(F>_)continue;let R=F+fn(pn(B,Dt(D.x-y.x,D.z-y.z)))*1.15;R<A&&(A=R,g=D)}return g}function Gt(){let _=ot(4.6);if(_){let B=j(_),g=_.k.brute?1.65:1.3;if(nt=Dt(_.x-y.x,_.z-y.z),B>g+.1){let A=qe(B-g,1.9)/.17;Te.x=Lt(nt)*A,Te.z=nn(nt)*A,Ne=.17}}else b.l>.1&&(nt=Dt(b.x,b.z));Ye=U>0,Ye&&(U=0,N.ripostes++),de++,_e=Ye||de%3===0||st>0,H=.001,I.length=0,c.play(Ye?"atkC":de%3===0?"chop":de%3===1?"atkA":"atkB",{fade:.07,out:.2}).driven=!0,Pt("slash",_e?1:.68,(Ye?.76:_e?.84:1)+dt()*.2),l.dust(y.x,y.z,2,.6)}function Ft(){let _=(t.cleave||0)*.24,B=2.55+_+(Ye?.55:0),g=(Ye?2.75:_e?2.2:1.5)+(t.cleave||0)*.14,A=!1;for(let D of[...S]){if(D.dead)continue;let F=j(D),R=Dt(D.x-y.x,D.z-y.z);F<B+(D.k.brute?.4:0)&&(fn(pn(nt,R))<g||F<.95)&&(Ye&&Ee(D),Xe(D,(28+t.blade*7)*(Ye?2.5:_e?1.62:1)*(st>0?1.3:1),Ye?10:_e?7.6:4.2,_e,Ye,Ye),A=!0)}A&&Pt("boom",Ye?2.1:_e?1.75:1.38,Ye?.92:_e?1.25:1.68)}function Si(){re=.001,Ue=ke(.65,1.45-(t.bashForce||0)*.14);let _=ot(3.4);nt=_?Dt(_.x-y.x,_.z-y.z):b.l>.1?Dt(b.x,b.z):nt;let B=oe(nt);Te.x=B.x*5.5,Te.z=B.z*5.5,Ne=.14,Pt("bash",1.45,.95),l.dust(y.x,y.z,5,1.4);let g=!1;for(let A of[...S]){if(A.dead)continue;let D=j(A);D<3+(A.k.brute?.3:0)&&(fn(pn(nt,Dt(A.x-y.x,A.z-y.z)))<1.3||D<1.1)&&(Ee(A),A.stagger=ke(A.stagger,1.35),Xe(A,22+(t.bashForce||0)*9,9.5+(t.bashForce||0)*1.8,!0,!0),g=!0)}g&&(l.sparks(y.x+B.x,1.25,y.z+B.z,16,1),Pt("clang",1.2,.78),K=ke(K,.28))}function ae(_,B){if(ve>0||se||Y)return;let g=Pc((B??_.k.dmg)*(1.1+x.wave*.08)),A=Dt(_.x-y.x,_.z-y.z),D=oe(c.yaw),F=-Lt(A),R=-nn(A);if(n.block&&!H&&!le&&!Se&&fn(pn(c.yaw,A))<1.65){let V=y.x+D.x*.8,te=y.z+D.z*.8;if(tt<=.22){N.parries++,x.rage=qe(100,x.rage+22),x.cool=0,Ue=0,U=2.5,ve=.42,Ae=ke(Ae,.1),gt=ke(gt,2.4),K=ke(K,.28),M=qe(1,M+.3);for(let he of S)if(!he.dead&&j(he)<=3.2){let Z=j(he)||1;he.stagger=ke(he.stagger,1.85),he.bite=he.slam=0,he.c.stop(),he.vx=(he.x-y.x)/Z*6,he.vz=(he.z-y.z)/Z*6,he.c.hit(he.vx/6,he.vz/6,.9)}l.sparks(V,1.35,te,40,1.25,[3.6,2.6,1.3]),Pt("parry",1.65,1),we(y.x,2.15,y.z,"PARRY!","parry");return}X||(x.hp=ke(1,x.hp-ke(1,Pc(g*.15)))),x.rage=qe(100,x.rage+12),ve=.28,Ae=ke(Ae,.045),K=ke(K,.2),_.vx=Lt(A)*5,_.vz=nn(A)*5,_.stagger=ke(_.stagger,.45),c.hit(F,R,.4),l.sparks(V,1.3,te,18,.95),Pt("clang",1.4,1.05+dt()*.15);return}X||(x.hp=ke(0,x.hp-g)),We=.39,ve=.72,K=.36,c.hit(F,R,.8),c.gore=qe(.8,c.gore+.09),c.flash=.2,Pt("hurt",1.43),l.blood(y.x,1.3,y.z,F,R,16,.8),Te.x=F*2.6,Te.z=R*2.6,Ne=.12,x.hp||(se=.001,ze=.9,c.loose=!1,c.yaw=A,nt=A,c.play("death",{full:!0,hold:!0,fade:.12}),c.loose=!0,l.splat(y.x,y.z,1.9,0,1,3),E.forEach(V=>V.hidden=!0),ki(null),Pt("boom",2.2,.64))}function Ce(_){let B=x;if(!Y){if(Le>=0){if(Le-=_,Le<=0){Le=-1,B.wave++;let g=B.wave===Zs&&!W;J=g?10:10+B.wave*4,be=.3,g?(Ie(3,0,-tl-1.5,{boss:!0}),e.say("Final Wave","Defeat the Colosseum Executioner!",3200),Pt("snarl",1,.5),M=1):e.say("Wave "+e.numeral(B.wave)+(W?"":" of "+e.numeral(Zs)),B.wave%3===0?"Executioners & Shield Wall":B.wave===2?"The Horde Swells":"Unrelenting Dead")}}else if(J){be-=_;let g=S.filter(D=>!D.dead),A=qe(12+B.wave*2,u==="low"?16:22);if(be<=0&&g.length<A){let D=0;for(let te=0;te<4&&(D=(J+te)%4*(Xn/2),!(Ht(Lt(D)*tl-y.x,-nn(D)*tl-y.z)>7));te++);let F=0;B.wave>=2&&J%9===1&&g.filter(te=>te.k.brute).length<qe(2,Vr(B.wave/2))?F=3:J%4===0?F=5:J%3===0&&(F=4);let R=(dt()-.5)*1.8,V=tl+2.2+dt()*1.6;Ie(F,Lt(D)*V+nn(D)*R,-nn(D)*V+Lt(D)*R),J--,be=ke(.32,.92-B.wave*.06)}}else if(!S.some(g=>!g.dead)){if(B.wave===Zs&&!W){t.gold+=250,t.best=ke(t.best,B.score),e.save(),ki(null),Y=.001,M=1,Pt("gold",1.4,1);return}Le=3.8,M=1,B.hp=qe(Re(),B.hp+25),t.gold+=35,e.save(),e.say("Wave "+e.numeral(B.wave)+" cleared","+35 gold   \u2022   +25 health   \u2022   "+(B.wave+1===Zs&&!W?"Final Boss approaches!":"Visit the armory"),3100)}}}function Be(_,B){let g=_.c,A=_.k;_.hit=ke(0,_.hit-B),_.stagger=ke(0,_.stagger-B),_.cool-=B,g.flash=ke(0,g.flash-B*2.4),_.x+=_.vx*B,_.z+=_.vz*B;let D=Mi(-B*7);_.vx*=D,_.vz*=D;let F=y.x-_.x,R=y.z-_.z,V=Ht(F,R)||1,te=Dt(F,R),he=A.reach*(_.boss?1.12:1),Z=0,ee=0,fe=0;if(!(_.bite>0||_.slam>0)&&_.stagger<=0&&(_.yaw+=pn(te,_.yaw)*qe(1,B*(A.fast?9:5.5))),A.brute&&(_.slamCool-=B),!(w!=="fight"||se||Y)){if(_.slam>0){let Pe=_.slam;if(_.slam+=B/1.15,_.slam<.6&&(_.yaw+=pn(te,_.yaw)*qe(1,B*2.5)),g.act&&(g.act.u=_.slam),Pe<.78&&_.slam>=.78){let Ge=oe(_.yaw),Je=_.x+Ge.x*1.3,Qe=_.z+Ge.z*1.3;l.splat(Je,Qe,3,0,dt()*7,0,.5).t=40,Pt("slam",2.4,.88),l.dust(Je,Qe,20,3),l.grit(Je,Qe,34,2),l.sparks(Je,.2,Qe,14,1),K=ke(K,.45),Ht(Je-y.x,Qe-y.z)<2.9&&ae(_,34)}_.slam>=1&&(_.slam=0,g.stop(),_.slamCool=(_.boss?3.4:4.5)+dt()*1.6)}else if(_.bite>0){let Pe=_.bite;_.bite+=B/(A.dur*ke(.85,1.2-x.wave*.06)),_.bite<.5&&(_.yaw+=pn(te,_.yaw)*qe(1,B*5),V>1.1&&(Z=F/V,ee=R/V,fe=.8)),g.act&&(g.act.u=_.bite),Pe<.6&&_.bite>=.6&&V<he+.4&&fn(pn(te,_.yaw))<1.2&&ae(_),_.bite>=1&&(_.bite=0,g.stop(),C--)}else if(!(_.stagger>0||_.hit>.1)){if(A.brute&&_.slamCool<=0&&V<3.5)_.slam=.001,g.play("slam",{fade:.14,full:!0}).driven=!0,Pt("snarl",.95,.62);else if(V<he&&_.cool<=0&&C<2+x.wave)_.bite=.001,_.cool=A.cool+dt()*.5,g.play(dt()<.5?"atkA":"atkB",{fade:.12}).driven=!0,dt()<.45&&Pt("snarl",.35,.9+dt()*.28);else if(V>he*.82){let Pe=C>=2+x.wave&&V<3.1&&!A.brute;if(_.gate&&Ht(_.x,_.z)>Js){let Ge=Ht(_.x,_.z),Je=fn(_.x)>fn(_.z);Z=Je?-_.x/Ge:0,ee=Je?0:-_.z/Ge}else Pe?(Z=-R/V*_.orbit+F/V*(V>2.6?.5:-.25),ee=F/V*_.orbit+R/V*(V>2.6?.5:-.25),dt()<B*.3&&(_.orbit*=-1)):(Z=F/V,ee=R/V);fe=Pe?.75:_.pace*(V>6&&!A.fast?1.45:1)}}}_.x+=Z*fe*B,_.z+=ee*fe*B,_.growl-=B,_.growl<0&&(_.growl=5+dt()*9,V<9&&Pt("snarl",.16,.7+dt()*.4)),V<.9&&!le&&(_.x-=F/V*(.9-V),_.z-=R/V*(.9-V)),g.speed+=(fe-g.speed)*qe(1,B*9),g.lean+=((_.stagger>0?-.22+Lt(L*7+_.orbit)*.1:A.fast&&fe>1?.12:0)-g.lean)*qe(1,B*7),g.rig.id.shield!=null&&!g.loose&&(g.shield+=((_.bite>0||_.stagger>0?.1:V<6?.9:.25)-g.shield)*qe(1,B*6)),g.rig.id.shield==null&&!A.brute&&(g.reach+=((_.bite>0||_.stagger>0||_.hit>0?0:A.fast?.35:.3+.62*Ys(V,8,2.5))-g.reach)*qe(1,B*(_.bite>0?9:3))),g.look=In(pn(te,_.yaw),-.7,.7)}function Ve(){for(let _=0;_<S.length;_++){let B=S[_];if(!B.dead)for(let g=0;g<_;g++){let A=S[g];if(A.dead)continue;let D=B.x-A.x,F=B.z-A.z,R=Ht(D,F),V=B.k.brute||A.k.brute?1.25:.92;if(R<V&&R>.001){let te=(V-R)*.5/R;B.x+=D*te,B.z+=F*te,A.x-=D*te,A.z-=F*te}}}for(let _ of S){let B=Ht(_.x,_.z);_.gate?B<Js-.2?_.gate=!1:fn(_.x)>fn(_.z)?_.z=In(_.z,-1.3,1.3):_.x=In(_.x,-1.3,1.3):ie(_)}}function $e(_){Ae>0&&(Ae=ke(0,Ae-_),_*=.06);let B=_;ze>0&&(ze=ke(0,ze-B),_*=.28),gt=ke(0,gt-B*7.5),K=ke(0,K-B*.95),M+=((se?.9:et>2?.55:.22)-M)*qe(1,B*.35),L+=_;let g=x;for(let Z in q)q[Z]=ke(0,q[Z]-B);n.tap&&(q.s=.2,n.tap=!1),n.bash&&(q.b=.2,n.bash=!1),n.dash&&(q.d=.2,n.dash=!1);let A=In(n.x(),-1,1),D=In(n.z(),-1,1),F=Ht(A,D);F>1&&(A/=F,D/=F,F=1),(se||Y)&&(A=D=F=0);let R=nn(Q.yaw),V=Lt(Q.yaw);if(b.x=-A*R-D*V,b.z=A*V-D*R,b.l=F,C=S.filter(Z=>!Z.dead&&Z.bite>0).length,se){if(se+=B,se>2.3){w="idle",e.death();return}}else if(Y){if(Y+=B,Y>3.4){w="idle",e.victory({wave:g.wave,score:g.score,kills:g.kills,time:G,goldBonus:250});return}}else{G+=_,ft-=_,ft<=0&&(et=0),ve-=_,We-=_,st=ke(0,st-_),U=ke(0,U-_),g.cool=ke(0,g.cool-_),Ue=ke(0,Ue-_);let Z=le;le=ke(0,le-_),Se=ke(0,Se-_);let ee=!H&&!le&&!Se&&!re,fe=!!(n.block&&ee);if(fe?(tt=Me?tt+B:0,Me=!0):(Me=!1,tt=99),q.b>0&&Ue<=0&&!Se&&!le&&(!H||H>.6)&&(H=0,c.stop(),q.b=0,Si()),re>0&&(re+=_/.36)>=1&&(re=0),q.d>0&&g.cool<=0&&!Se&&(!H||H>.5)){H=0,q.d=0,le=.52,ve=.48,g.cool=ke(.65,1.65-.17*t.boots);let Fe=b.l>.1?1/b.l:0;ce.x=Fe?b.x*Fe:Lt(c.yaw),ce.z=Fe?b.z*Fe:nn(c.yaw),nt=c.yaw=Dt(ce.x,ce.z),c.play("roll",{full:!0,fade:.05,out:.14,rate:1.3}),l.dust(y.x,y.z,8,1.6),Pt("dash")}if(n.fury&&g.rage>=100){g.rage=0,Se=.72,ve=1.15,ze=.3,st=4.5,K=.5,M=1,H=0,c.play("atkC",{full:!0,fade:.06,rate:1.1}),Pt("boom",3,.62);for(let Fe of[...S])!Fe.dead&&j(Fe)<7.2&&(Ee(Fe),Xe(Fe,165+t.blade*20,12,!0,!0));l.dust(y.x,y.z,34,4.5),l.grit(y.x,y.z,50,2.6),l.sparks(y.x,.9,y.z,30,1.2),l.splat(y.x,y.z,4.5,0,0,0,.35).t=40}n.fury=!1;let xe=0,Pe=0;if(le){let Fe=11.2*Ys(le,0,.3);xe=ce.x*Fe,Pe=ce.z*Fe}else if(Z)l.dust(y.x,y.z,3,1);else{let Fe=H?1.7:fe?2.1:re?1:4.5;xe=b.x*Fe,Pe=b.z*Fe}let Ge=1-Mi(-_*(le?30:9));if(c.vx=Bt(c.vx||0,xe,Ge),c.vz=Bt(c.vz||0,Pe,Ge),y.x+=c.vx*_,y.z+=c.vz*_,Ne>0&&(Ne-=_,y.x+=Te.x*_,y.z+=Te.z*_),ie(y),!H&&!Se&&!le&&!re&&(q.s>0||n.strike)&&(q.s=0,Gt()),H){let Fe=H;H+=_/ke(.3,(_e?.62:.52)-t.speed*.042),c.act&&(c.act.u=qe(1,H)),Fe<.4&&H>=.4&&Ft(),(H>=.86&&q.s>0||H>=1)&&(H=0,Ye=!1,c.stop())}else if(fe||b.l<.1&&Me){let Fe=ot(7);Fe?nt=Dt(Fe.x-y.x,Fe.z-y.z):Q.manual&&(nt=Q.yaw)}else b.l>.1&&!re&&(nt=Dt(b.x,b.z));c.yaw+=pn(nt,c.yaw)*qe(1,_*(H?20:11)),Se>0?c.spin=(1-Se/.72)*Lc:c.spin=0;let Je=Ht(c.vx,c.vz);c.speed=le?0:Je,c.back=fe&&c.vx*Lt(c.yaw)+c.vz*nn(c.yaw)<-.2;let Qe=1-Mi(-_*16);c.shield+=((re?1+Lt(qe(1,re*1.3)*Xn):fe?1:Se||H?.25:0)-c.shield)*(re?.6:Qe),c.crouch+=((fe?.1:re?.07:0)-c.crouch)*Qe,c.lean+=((re?.22:fe?.1:Je>3?.07:0)-c.lean)*Qe,c.loose=le>.1;let ct=ot(8);c.look+=((ct&&!H&&!le?In(pn(Dt(ct.x-y.x,ct.z-y.z),c.yaw),-.75,.75):0)-c.look)*qe(1,_*6),g.blocking=fe,g.riposte=U>0;let De=Vr(c.phase*2);if(Je>.6&&!le&&De!==k){k=De;let Fe=oe(c.yaw),je=De?.11:-.11;l.foot(y.x+Fe.z*je,y.z-Fe.x*je,-c.yaw+Xn,De),Je>3&&l.dust(y.x,y.z,1,.5,.04)}}c.flash=ke(0,c.flash-_*2),c.x=y.x,c.z=y.z,(se||Y)&&(c.speed*=Mi(-_*8),c.shield*=Mi(-_*5),c.crouch*=Mi(-_*8),c.lean*=Mi(-_*8)),Y>.6&&!c.act&&(c.play("chop",{rate:.4,hold:!0,fade:.5}),c.act.stopAt=.3),Y&&c.act&&c.act.u>.24&&(c.act.u=.24);let te=c.yaw;if(c.yaw+=c.spin||0,c.update(_),c.yaw=te,H>.2&&H<.68||Se>.12&&!se){let Z=[],ee=[];c.point("bladeBase",Z),c.point("bladeTip",ee);for(let xe=0;xe<3;xe++)Z[xe]=Bt(Z[xe],ee[xe],.35);let fe=I.at(-1);if(fe){let xe=Ht(ee[0]-fe[3],ee[1]-fe[4],ee[2]-fe[5]),Pe=qe(6,Vr(xe/.12)),Ge=y.x,Je=y.z;for(let Qe=1;Qe<Pe;Qe++){let ct=Qe/Pe,De=[];for(let[Fe,je]of[[0,Z],[3,ee]]){let kt=Dt(fe[Fe]-Ge,fe[Fe+2]-Je),Mn=kt+pn(Dt(je[0]-Ge,je[2]-Je),kt)*ct,Et=Bt(Ht(fe[Fe]-Ge,fe[Fe+2]-Je),Ht(je[0]-Ge,je[2]-Je),ct);De.push(Ge+Lt(Mn)*Et,Bt(fe[Fe+1],je[1],ct),Je+nn(Mn)*Et)}I.push(De)}}for(I.push([...Z,...ee]);I.length>r.TR;)I.shift();lt=1}else lt>0&&(lt=ke(0,lt-_*8),I.splice(0,2));let he=null;for(let Z of[...S]){let ee=Z.c;if(Z.dead){Z.dead+=_,Z.x+=Z.vx*_,Z.z+=Z.vz*_;let fe=Mi(-_*5);Z.vx*=fe,Z.vz*=fe,ee.speed=0,ee.flash=ke(0,ee.flash-_*2.4),ee.lean=0,ee.look=0,ee.reach=0,Z.gate||ie(Z,Js+.6);let xe=S.filter(Pe=>Pe.dead).length;if((Z.dead>14||xe>(u==="low"?7:14)&&Z.dead>1.6)&&(Z.sink=(Z.sink||0)+_),ee.y=-(Z.sink||0)*.3,Z.sink>1.5){ge(Z);continue}}else Be(Z,_),Z.boss&&(he={name:"Colosseum Executioner",hp:Math.ceil(Z.hp),maxHp:Z.maxHp})}Ve();for(let Z of S){let ee=Z.c;ee.x=Z.x,ee.z=Z.z,ee.yaw=Z.yaw,ee.update(_)}g.boss=he;for(let Z=P.length-1;Z>=0;Z--){let ee=P[Z];ee.age+=_;let fe=y.x-ee.x,xe=y.z-ee.z,Pe=Ht(fe,xe);if(Pe<2.4&&Pe>.01&&!se){let Ge=qe(Pe,_*(6.2+(2.4-Pe)*3.8));ee.x+=fe/Pe*Ge,ee.z+=xe/Pe*Ge}ee.mesh.position.set(ee.x,ee.kind==="gold"?.02:.12+.05*Lt(L*3+ee.phase),ee.z),ee.mesh.rotation.y=L*(ee.kind==="gold"?0:1.1)+ee.phase,Pe<.95&&!se?(ee.kind==="chalice"?(g.hp=qe(Re(),g.hp+ee.value),Pt("pickup",1.35,1.05),we(y.x,2.05,y.z,"+"+ee.value+" HP","heal")):(t.gold+=ee.value,e.save(),Pt("gold",1.25,1),we(y.x,2.05,y.z,"+"+ee.value+" GOLD","gold")),N.pickupsCollected++,r.unprop(ee.mesh),P.splice(Z,1)):ee.age>28&&(r.unprop(ee.mesh),P.splice(Z,1))}g.bashCool=Ue,g.combo=et,g.weather=yi[r.weather()].name,Hr("damage").style.opacity=ke(0,We*1.99)+(g.hp<=25&&!se?.18:0),se||Ce(_)}function it(_){let B=a.aspect<.86;Q.idle+=_;let g=n.look?.()||[0,0];if((g[0]||g[1])&&(Q.yaw-=g[0],Q.pitch=In(Q.pitch+g[1],-.12,.95),Q.idle=0,Q.manual=!0),Q.idle>(Q.manual?2.2:0)&&!se&&!Y){let Et=ot(9),bi=Ht(c.vx||0,c.vz||0);Q.idle>6&&(Q.manual=!1);let yt=null,rn=0;if(Et&&(H||Me||bi<1)?(yt=Dt(Et.x-y.x,Et.z-y.z),rn=1.1):bi>1.5&&(yt=Dt(c.vx,c.vz),rn=fn(pn(yt,Q.yaw))>2.5?.15:.6),yt!=null){let on=pn(yt,Q.yaw);fn(on)>.25&&(Q.yaw+=(on-Math.sign(on)*.25)*qe(1,_*rn))}Q.pitch+=(.13-Q.pitch)*qe(1,_*.5)}Y&&(Q.yaw+=_*.35,Q.pitch+=(.02-Q.pitch)*qe(1,_),Q.dist+=(3.4-Q.dist)*qe(1,_)),se&&(Q.yaw+=_*.16,Q.pitch+=(.55-Q.pitch)*qe(1,_*.9),Q.dist+=(3.5-Q.dist)*qe(1,_));let A=S.filter(Et=>!Et.dead&&j(Et)<6).length;!Y&&!se&&(Q.dist+=((B?6.4:3.45)+qe(1.1,A*.15)+(S.some(Et=>Et.boss&&!Et.dead)?.7:0)-Q.dist)*qe(1,_*1.5));let D=1-Mi(-_*11),F=y.x,R=y.z;Q.x+=(F-Q.x)*D,Q.z+=(R-Q.z)*D,Q.y+=((se?.6:Y?1.35:1.52)-Q.y)*qe(1,_*4);let V=oe(Q.yaw),te=nn(Q.pitch),he=Lt(Q.pitch),Z=B||se||Y?0:Q.side,ee=Q.x-V.z*Z,fe=Q.z+V.x*Z,xe=Q.dist,Pe=18.25,Ge=-V.x*te,Je=-V.z*te,Qe=ee*Ge+fe*Je,ct=ee*ee+fe*fe-Pe*Pe,De=(-Qe+Math.sqrt(ke(0,Qe*Qe-te*te*ct)))/(te*te),Fe=In((xe-De)/xe);xe=qe(xe,ke(1.2,De));let je=L,kt=Ht(c.vx||0,c.vz||0)/4.5,Mn=K*K*1.3+1e-4;a.position.set(ee+Ge*xe,ke(.28,Q.y+he*xe+Fe*1.3),fe+Je*xe),a.position.y+=Lt(c.phase*Lc*2)*.016*kt+Lt(je*.9)*.008,me.set(ee+V.x*2,Q.y-he*2*1-Fe*.5,fe+V.z*2),a.up.set(0,1,0),a.lookAt(me),a.rotateZ(Lt(c.phase*Lc)*.0035*kt+(dt()-.5)*Mn*.25),a.rotateX((dt()-.5)*Mn*.34+Lt(je*.7)*.0015),a.rotateY((dt()-.5)*Mn*.34+nn(je*.53)*.0015),a.fov=(B?62:56)+gt*-.9+(le?3:0)+kt*1.5}function Ke(_){T+=_;let B=T,g=(R,V)=>Ys(B,R,V);for(let R of S)R.c.look=0,R.c.speed=B>9&&R.z<-8.5?.5:0,R.c.speed&&(R.z+=_*.5),R.c.x=R.x,R.c.z=R.z,R.c.yaw=R.yaw=Dt(-R.x,-R.z),B>7.2?R.c.update(_):R.c.wp[1][1]||R.c.update(.01);M=.6+.3*Lt(B);let A=50,D=In((B-3.6)/4.6);if(y.x=0,y.z=Bt(20.5,0,B<3.6?0:B<8.2?D*.42:1),c.yaw=Xn,c.speed=B>3.6&&B<8.1?1.75:0,c.x=y.x,c.z=y.z,c.shield+=((B>11?.9:0)-c.shield)*qe(1,_*4),c.crouch=.08*g(11,11.8),c.update(_),B<3.9){let R=g(-1.5,5.2),V=Bt(2.5,3.5,R);a.position.set(Lt(V)*Bt(27,15,R),Bt(19.5,6.5,R),nn(V)*Bt(27,15,R)),a.lookAt(Bt(4,0,R),Bt(4,2.2,R),Bt(-6,3,R)),A=58}else if(B<8.2){let R=(B-3.9)/4.3;a.position.set(Bt(1.5,.95,R),Bt(.55,1.35,R),y.z-Bt(4.6,2.3,R)),a.lookAt(0,Bt(1.25,1.5,R),y.z),A=38}else if(B<10.4){let R=(B-8.2)/2.2;a.position.set(Bt(-5.5,-3.6,R),1.15,Bt(-7.2,-7.8,R)),a.lookAt(.5,1.25,-12.8),A=42}else{let R=g(10.4,dd-.1),V=w;Q.x=Q.z=0,Q.yaw=Xn+(1-R)*.9,Q.pitch=Bt(0,.12,R),Q.dist=Bt(2.2,3.8,R),Q.y=1.5,it(0),A=Bt(40,56,R)}a.fov=A*(a.aspect<.86?1.3:1),Hr("location").style.opacity=1-Ys(B,6.4,7.6);let F=[3.9,8.2,10.4].reduce((R,V)=>qe(R,fn(B-V)),9);i.style.opacity=qe(Ys(B,0,.9),.15+.85*Ys(F,0,.12))}function wt(){let _=0;if(w==="fight"&&!se&&!Y)for(let B of S){if(B.dead||_>7||j(B)>9||(me.set(B.x,1.1,B.z).applyMatrix4(a.matrixWorldInverse),Oe.copy(me).applyMatrix4(a.projectionMatrix),me.z<0&&fn(Oe.x)<.98&&fn(Oe.y)<1.1))continue;let g=E[_];g||(g=document.createElement("span"),g.className="threat",g.textContent="\u25B4",Hr("hud").appendChild(g),E.push(g));let A=Dt(me.x,-me.z),D=j(B);g.hidden=!1,g.style.cssText=`left:${50+46*Lt(A)}%;top:${50-39*nn(A)}%;transform:translate(-50%,-50%) rotate(${A}rad);opacity:${D<5?1:D<11?.5:.22}`,_++}for(;_<E.length;_++)E[_].hidden=!0}let Rt=[],zt=[];function Tt(_,B){Rt.length=zt.length=0;let g=(D,F,R)=>{if(R){let V=D.bone("spine_02")||D.bone("pelvis");Rt.push({x:V[0],z:V[2],size:1.7*F,a:.55*In(1+D.y*3)});return}Rt.push({x:D.x,z:D.z,size:1.35*F,a:.42});for(let V of["foot_l","foot_r"]){let te=D.bone(V);te&&Rt.push({x:te[0]+Lt(D.yaw)*.06,z:te[2]+nn(D.yaw)*.06,size:.46*F,a:.75*In(1-(te[1]-.1)*3.2)})}};g(c,1,se>.9||le>.1);for(let D of S)if(!(Ht(D.x-a.position.x,D.z-a.position.z)>24&&Rt.length>40)&&(Rt.length<54&&g(D.c,D.k.brute?1.35:1,D.dead>.4),D.slam>0&&D.slam<.8)){let F=oe(D.yaw);zt.push({x:D.x+F.x*1.3,z:D.z+F.z*1.3,size:5.6*(.35+D.slam*.8),a:.4})}r.weather()===2&&_>0&&dt()<_*26&&l.ash(),l.update(_*(Ae>0?.1:ze>0?.35:1),Rt,zt);let A=Ye?[1.6,.55,.16]:_e||Se>0?[1.1,.72,.36]:[.55,.56,.6];r.trail(I,...A,.62*lt),r.uCheer.value=M,r.draw(_,[c,...S.map(D=>D.c)],y,{close:w==="intro"&&u!=="low",...B})}function Ot(_){if(w==="idle")return;if(m.add(_),w==="intro")if(T+_>=dd)ue();else{Ke(qe(_,.25)),ud(T),Tt(qe(_,.25));return}let B=qe(_,.25),g=ke(1,qe(6,Math.ceil(B/.034)));for(let A=0;A<g&&w==="fight";A++)$e(B/g);it(B),Tt(B),wt(),w==="fight"&&e.hud()}let Jt=yi.length;return v(h),r.warm(),{state:x,prepare:O,tick:Ot,start:ue,setQuality:v,setWeather(_,B=!1){return x.weather=r.setWeather((_%Jt+Jt)%Jt,B)},cycleWeather(_=!1){return this.setWeather(r.weather()+1,_)},cycleQuality(){let _=["auto","low","medium","high"];return v(_[(_.indexOf(h)+1)%4])},getQuality:()=>h,getEffectiveTier:()=>u,continueEndless(){W=!0,Y=0,x.goalWave=0,w="fight",Le=.8,c.stop(),Q.idle=9,ki("battle")},repaint(){(w!=="idle"||x.score)&&Tt(0)},async photo(_){_?.(1);let B=u,g=r.scale;Xs.high.exact=qe(3840,r.gl.capabilities.maxTextureSize,innerWidth>=innerHeight?3840:2160);try{r.setScale(1),r.setTier(B==="high"?"medium":B),r.setTier("high"),Tt(0);let A=await new Promise((F,R)=>i.toBlob(V=>V?F(V):R(new Error("capture failed")),"image/png")),D=document.createElement("a");D.href=URL.createObjectURL(A),D.download="blood-sands-4k.png",D.click(),setTimeout(()=>URL.revokeObjectURL(D.href),9e3)}finally{delete Xs.high.exact,r.setTier(B==="high"?"medium":"high"),r.setTier(B),r.setScale(g),Tt(0),m.reset(1)}},stop(){w="idle",i.style.opacity=1},get phase(){return w},debug:{metrics:N,view:Q,hero:c,pos:y,R:r,perf:m,fx:l,enemies:S,pickups:P,spawn:Ie,spawnPickup:ht,paint:Tt,damage:Xe,get age(){return T},set age(_){T=_},get pending(){return J},get slash(){return H},setGodMode(_){X=!!_},jumpToWave(_){for(;S.length;)ge(S[0]);J=0,x.wave=ke(0,_-1),Le=.05},clearActiveWave(){for(let _ of[...S])_.dead||Xe(_,9999,3,!0,!0);J=0},renderInfo:()=>({calls:r.stats.calls,triangles:r.stats.triangles,quality:h,effectiveTier:u,size:r.size,scale:r.scale,frameMs:m.avg,gpuName:o.name,software:o.software})}}}var Lt,nn,qe,ke,fn,Xn,Ht,Vr,Pc,Mi,dt,Lc,Dt,pn,Bt,In,Ys,Hr,Zs,Js,tl,dd,ex,pd=Yn(()=>{Xa();Fr();wc();od();ld();Ic();({sin:Lt,cos:nn,min:qe,max:ke,abs:fn,PI:Xn,hypot:Ht,floor:Vr,round:Pc,exp:Mi}=Math),dt=Math.random,Lc=2*Xn,Dt=Math.atan2,pn=(i,e)=>Dt(Lt(i-e),nn(i-e)),Bt=(i,e,t)=>i+(e-i)*t,In=(i,e=0,t=1)=>ke(e,qe(t,i)),Ys=(i,e,t)=>{let n=In((i-e)/(t-e));return n*n*(3-2*n)},Hr=i=>document.getElementById(i),Zs=5,Js=17.6,tl=19,dd=13.4,ex={0:{life:48,grow:5,pace:()=>1.35+dt()*.5,reach:1.45,dur:.84,cool:1.5,dmg:13,pts:100,gold:10,rage:16},3:{life:230,grow:24,pace:()=>1.15,reach:2.05,dur:1,cool:1.5,dmg:26,pts:400,gold:45,rage:45,brute:1},4:{life:34,grow:5,pace:()=>3.3,reach:1.45,dur:.56,cool:1.15,dmg:13,pts:150,gold:15,rage:16,fast:1},5:{life:78,grow:9,pace:()=>1.4,reach:1.6,dur:.78,cool:1.5,dmg:16,pts:200,gold:20,rage:22,legion:1}}});var ax=Ad(()=>{Fr();pd();Ic();var He=i=>document.getElementById(i),xd=He("home"),On=He("arena"),Gr=He("hud"),Ks=He("overlay"),Xr=He("modal"),vd=He("bars"),us=He("pauseBtn"),sl=i=>({auto:"Auto",low:"Low",medium:"Medium",high:"High"})[i]||"Auto",Ut={gold:0,quality:"auto",best:0,vitality:0,blade:0,speed:0,boots:0,bashForce:0,cleave:0,bloodlust:0,muted:!1};try{Object.assign(Ut,JSON.parse(localStorage.getItem("bloodsands.v2")||localStorage.getItem("bloodsands.v1")||"{}"))}catch{}function Zr(){try{localStorage.setItem("bloodsands.v2",JSON.stringify(Ut))}catch{}He("gold").textContent=Ut.gold.toLocaleString(),He("best").textContent=Ut.best.toLocaleString();let i=He("homeQuality");i&&(i.textContent="Graphics: "+sl(Ut.quality))}Zr();function rl(i,e){let t=He("bootBar"),n=He("bootText"),s=He("bootLoader");t&&(t.style.width=i+"%"),n&&e&&(n.textContent=e),i>=100&&s&&(s.classList.add("done"),setTimeout(()=>{s.hidden=!0},320))}var Oc=!1;rl(8,"Loading the Colosseum\u2026");var _d=Lu((i,e)=>rl(8+Math.round(i/e*90),"Loading the Colosseum\u2026 "+Math.round(i/e*100)+"%")).then(()=>{Oc=!0,rl(100,"Ready")});_d.catch(i=>{console.info(i),rl(100,"")});setTimeout(()=>{Oc||(He("bootLoader").hidden=!0)},1500);var qn=i=>'<svg><use href="#'+i+'"/></svg>',sn=(i,e,t="")=>'<button class="'+t+'" data-act="'+i+'">'+e+"</button>",qr=i=>["","I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV"][i]||i;function yd(){cd(Ut.muted),He("sound").innerHTML=qn(Ut.muted?"muted":"speaker"),He("sound").setAttribute("aria-pressed",String(!Ut.muted))}yd();document.fullscreenEnabled||(He("full").hidden=!0);document.addEventListener("fullscreenchange",()=>He("full").innerHTML=qn(document.fullscreenElement?"contract":"expand"));var Yr=!1,Ct,_t="menu",Nt="",Dc="",$s,md,Jr=0,$r=0,al=!1,Kr=!1,Qr=null,Uc=0,Nc=0,Pn={},nx=matchMedia("(pointer:coarse),(max-width:700px)");function Wr(i,e){if(!document.pointerLockElement)try{i.setPointerCapture(e.pointerId)}catch{}}var jr=0,eo=0,ix=!matchMedia("(pointer:coarse)").matches&&"requestPointerLock"in Element.prototype;function Bc(){let i=On.querySelector("canvas");if(!(!ix||!i||document.pointerLockElement===i||_t!=="game"||Nt))try{i.requestPointerLock()?.catch?.(e=>{(e?.name!=="SecurityError"||!zc)&&(to=!0)})}catch{to=!0}}var to=!1,zc=!1;function Md(){document.pointerLockElement&&document.exitPointerLock()}document.addEventListener("pointerlockerror",()=>{zc||(to=!0)});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement&&(zc=!0,to=!1),!document.pointerLockElement&&_t==="game"&&!Nt&&!document.hidden&&Ln("pause")});var jt={look(){let i=[jr,eo];return jr=eo=0,i},x:()=>Jr+ +!!(Pn.KeyD||Pn.ArrowRight)-+!!(Pn.KeyA||Pn.ArrowLeft),z:()=>$r+ +!!(Pn.KeyS||Pn.ArrowDown)-+!!(Pn.KeyW||Pn.ArrowUp),get strike(){return al||Pn.Space},get block(){return Kr||!!Pn.KeyC}};function ds(){Pn={},al=Kr=jt.dash=jt.fury=jt.bash=jt.tap=!1,Jr=$r=jr=eo=0,Qr=null,He("joystick").firstChild.style.transform=""}function ol(i,e="",t=2180){let n=He("announce");n.innerHTML=i+(e?"<small>"+e+"</small>":""),n.style.opacity=1,clearTimeout(md),md=setTimeout(()=>{n.style.opacity=0},t)}function Fc(){let{hp:i,score:e,wave:t,rage:n,cool:s,bashCool:r,combo:o,blocking:a,riposte:l,boss:h,weather:u}=Ct.state,d=Ct.state.goalWave;He("wave").textContent=d?"Wave "+qr(t)+" / "+qr(d):"Wave "+qr(t),He("score").textContent=e.toLocaleString(),He("money").textContent=Ut.gold,He("life").textContent=i,He("hp").style.width=100*i/(100+25*Ut.vitality)+"%",He("power").style.width=n+"%",He("roll").style.opacity=He("dodge").style.opacity=s>0?.34:1,He("bashKey")&&(He("bashKey").style.opacity=r>0?.34:1),He("blockKey")&&(He("blockKey").classList.toggle("active",!!a),He("blockKey").classList.toggle("riposte",!!l)),He("burst").style.opacity=He("fury").style.opacity=n<100?.49:1,He("burst").classList.toggle("ready",n===100),He("fury").classList.toggle("ready",n===100),He("bossbar")&&(He("bossbar").hidden=!h,h&&(He("bossname").textContent=h.name,He("bosshp").style.width=Math.max(0,100*h.hp/h.maxHp)+"%")),He("combo")&&(He("combo").hidden=!o||o<2,o>=2&&(He("comboNum").textContent=o+"\xD7")),He("weatherTag")&&u&&(He("weatherTag").textContent=u)}var sx={hud:Fc,numeral:qr,say:ol,save:Zr,ready(){ds(),vd.hidden=!0,_t="game",Gr.hidden=!1,Fc(),ll(),navigator.userActivation?.isActive&&Bc()},reward(i,e,t){let n=document.createElement("span");n.className="reward",n.style.left=50+47*t.x+"%",n.style.top=50-45*t.y+"%",n.textContent="+"+i+(e>1?" \xD7"+e:""),Gr.appendChild(n),setTimeout(()=>n.remove(),900)},callout(i,e,t){let n=document.createElement("span"),s=e||"dmg";n.className="callout "+s;let r=performance.now(),a=Gr.querySelectorAll(".callout").length%4*3.6,l=Math.max(10,Math.min(90,50+46*t.x)),h=Math.max(14,Math.min(80,50-44*t.y-a));n.style.left=l+"%",n.style.top=h+"%",n.textContent=i,Gr.appendChild(n);let u=s==="parry"||s==="crit"||s==="break"?1600:s==="heal"||s==="gold"?1350:1100,d=()=>{document.body.classList.contains("paused")?setTimeout(d,200):n.remove()};setTimeout(d,u)},death(){_t="over",us.hidden=!0,Ln("over")},victory(i){_t="victory",us.hidden=!0,Ln("victory",i)}};function ll(){let i=On.querySelector("canvas");if(i){i.hasAttribute("tabindex")||(i.tabIndex=0);try{i.focus({preventScroll:!0})}catch{}}}window.addEventListener("bloodsands:contextlost",()=>{Ln("error","Graphics context was lost (GPU reset or low memory). Reload the page or switch Graphics to Low.")});var nl=!1;function gd(i){if(nl)return;ds(),Nt="",Ks.hidden=!0;let e=()=>{nl=!1;let t=He("bootLoader");t&&(t.hidden=!0),_t="intro",xd.hidden=Gr.hidden=!0,On.hidden=vd.hidden=us.hidden=!1,Ct.prepare(),i?Ct.start():ki("intro"),ll(),$s=performance.now()};if(!Ct){nl=!0;let t=He("bootLoader"),n=He("bootText");t.classList.remove("done"),t.hidden=!1,Oc&&(n.textContent="Opening the gates\u2026",He("bootBar").style.width="96%"),_d.then(()=>new Promise(s=>requestAnimationFrame(()=>setTimeout(s,24)))).then(()=>{t.classList.remove("done"),t.hidden=!1;let s=document.createElement("canvas");s.tabIndex=0,On.prepend(s);try{Ct=fd(s,sx,Ut,jt),window.__bloodSands=Ct}catch(r){throw s.remove(),r}e()}).catch(s=>{console.info(s),nl=!1,t.hidden=!0,Ln("error",s?.message||"")});return}e()}function Sd(){Md(),Ct?.stop(),ki(null),ds(),_t="menu",xd.hidden=!1,us.hidden=On.hidden=Ks.hidden=!0,Nt=""}function bd(){document.body.classList.remove("paused"),Nt="",Ks.hidden=!0,$s=performance.now(),ds(),el(!1),ll(),Bc()}var wd=[["blade","Gladius","swords","+7 damage per strike",60],["vitality","Vitality","heart","+25 maximum health",50],["speed","Sword mastery","bolt","Faster sword combos",85],["boots","Mercury\u2019s sandals","dash","Shorter dash cooldown",45],["bashForce","Shield Bash Force","shield","Stronger bash, shatter & shorter cooldown",70],["cleave","Gladius Cleave Arc","swords","Wider & longer sweeping sword arc",75],["bloodlust","Bloodlust","heart","Restore health on every 3rd combo kill",90]];function rx(){let i='<div class="money">'+qn("coin")+Ut.gold+" gold</div>";for(let[e,t,n,s,r]of wd){let o=Ut[e],a=r*(o+1);i+='<div class="row">'+qn(n)+"<div>"+t+" &nbsp; "+o+"/5<small>"+s+'</small></div><button data-buy="'+e+'" '+(o===5||a>Ut.gold?"disabled":"")+">"+(o===5?"Max":qn("coin")+a)+"</button></div>"}return i+"<p>Gold and upgrades carry over to every run on this device.</p><nav>"+sn("back","Back")+"</nav>"}function ox(i){let e=wd.find(n=>n[0]===i);if(!e||Ut[i]>=5)return;let t=e[4]*(Ut[i]+1);t>Ut.gold||(Ut.gold-=t,Ut[i]++,i==="vitality"&&_t==="game"&&(Ct.state.hp+=25),Pt("gold"),Zr(),_t==="game"&&Fc(),Ln("shop"))}function Ln(i,e=""){Md(),document.body.classList.toggle("paused",i==="pause"),ds(),el(!0),(i==="help"||i==="shop")&&Nt!==i&&(Dc=Nt),Nt=i,Ks.hidden=!1;let t,n;if(i==="shop"&&(t="Armory",n=rx()),i==="help"&&(t="How to play",n="<p>Stay alive as long as you can. Your sword seeks the nearest enemy you face. Every third swing hits harder.</p>"+(nx.matches?[["Move","Left stick"],["Look","Drag the screen"],["Strike","Hold swords"],["Dash","Double arrow"],["Fury","Lightning"],["Armory","Pause menu"]]:[["Move","WASD / Arrows"],["Look","Mouse (click to capture)"],["Strike","Hold LMB / Space"],["Shield Bash","E (Shatters shields)"],["Shield Block","Hold RMB / C"],["Dodge roll","Shift"],["Fury Shockwave","Q"],["Atmosphere","T (Golden / Dusk / Ash)"],["Hide HUD","F"]]).map(([o,a])=>'<div class="row">'+o+"<kbd>"+a+"</kbd></div>").join("")+'<p><b>Goal:</b> Survive 5 waves and defeat the Colosseum Executioner to win. Roll clear of the Executioner\u2019s red ground slam, and chain kills for up to 10\xD7 score.</p><p class="credits">Characters: MakeHuman community (CC0). Textures & sky: Poly Haven (CC0). Motion capture: mocap.cs.cmu.edu, funded by NSF EIA-0196217. Full licence list ships with the game.</p><nav>'+sn("back","Got it","red")+"</nav>"),i==="pause"&&(t="Paused",n="<nav>"+sn("resume","Resume","red")+(_t==="game"?sn("shop",qn("shield")+" Armory"):"")+(_t==="game"?sn("weather","Atmosphere: "+(Ct?.state?.weather||"Golden Hour")):"")+sn("quality","Graphics: "+sl(Ct?.getQuality?.()||Ut.quality))+sn("photo","Save 4K Photo")+sn("help","How to Play")+sn("menu","Main Menu")+"</nav>"),i==="over"){t="You fell";let{wave:r,kills:o,score:a}=Ct.state;n='<div class="values"><div>Wave<b>'+qr(r)+"</b></div><div>Score<b>"+a.toLocaleString()+"</b></div><div>Kills<b>"+o+"</b></div></div><nav>"+sn("retry",qn("swords")+"Fight again","red")+sn("shop",qn("shield")+" Armory")+sn("menu","Main menu")+"</nav>"}if(i==="victory"){let r=e&&typeof e=="object"?e:{},o=Math.max(0,Math.round(r.time||0)),a=Math.floor(o/60),l=String(o%60).padStart(2,"0");t="Victory \u2014 Champion of Rome",n="<p>You survived all 5 waves and slew the Colosseum Executioner! (+"+(r.goldBonus||250)+' Gold Bonus)</p><div class="values"><div>Score<b>'+(r.score||0).toLocaleString()+"</b></div><div>Kills<b>"+(r.kills||0)+"</b></div><div>Time<b>"+a+":"+l+"</b></div></div><nav>"+sn("retry",qn("swords")+"Play Again","red")+sn("endless","Continue Endless Mode")+sn("shop",qn("shield")+" Armory")+sn("menu","Main Menu")+"</nav>"}i==="error"&&(t="3D Graphics Unavailable",n="<p>"+(typeof e=="string"&&e?e:"Blood Sands needs WebGL 2 to render 3D graphics.")+'</p><p style="text-align:left;font-size:.9em;opacity:.92"><b>How to fix in Chrome or Edge:</b><br>1. Open <b>chrome://settings/system</b> (or <b>edge://settings/system</b>) and turn ON <b>Use graphics acceleration when available</b>, then restart the browser.<br>2. Make sure you opened <b>Blood Sands.html</b> in Chrome or Edge (not Notepad).<br>3. Update your Windows display driver if WebGL 2 is still blocked.</p><nav>'+sn("menu","Back")+"</nav>");let s=Xr.scrollTop;Xr.innerHTML=(i==="over"||i==="victory"?"":'<button data-act="back" class="x" aria-label="Close">'+qn("close")+"</button>")+"<h2>"+t+"</h2>"+n,Xr.scrollTop=i==="shop"?s:0}function kc(){if(!Yr&&!(Nt==="over"||Nt==="victory")){if(Nt==="error")return Sd();(Nt==="help"||Nt==="shop")&&Dc?Ln(Dc):bd()}}async function il(i){if(!Yr)switch(hd(),i!=="sound"&&Pt("ui",.41),i){case"photo":{Yr=!0,Xr.innerHTML="<h2>4K Photo</h2><p>Rendering\u2026</p>";try{await Ct.photo(),Ln("pause")}catch(e){console.warn(e),Ln("pause"),Xr.insertAdjacentHTML("afterbegin","<p>This device could not render a 4K photo.</p>")}finally{Yr=!1}break}case"sound":Ut.muted=!Ut.muted,yd(),Zr();break;case"full":document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});break;case"start":gd(!1);break;case"skip":_t==="intro"&&Ct.start();break;case"retry":gd(!0);break;case"endless":Ct&&(Nt="",Ks.hidden=!0,_t="game",us.hidden=!1,Ct.continueEndless(),ll(),$s=performance.now());break;case"resume":bd();break;case"menu":Sd();break;case"weather":{if(Ct){let e=Ct.cycleWeather(!1);_t==="game"&&ol(e,"Atmosphere",1200),Nt==="pause"&&Ln("pause")}break}case"quality":{let e=["auto","low","medium","high"],t=Ct?Ct.getQuality():Ut.quality||"auto",n=e[(e.indexOf(t)+1)%e.length];Ct?Ct.setQuality(n):(Ut.quality=n,Zr());let s=He("homeQuality");s&&(s.textContent="Graphics: "+sl(n)),_t==="game"&&ol("Graphics: "+sl(n),"Quality",1100),Nt==="pause"&&Ln("pause");break}case"back":kc();break;default:Ln(i)}}document.addEventListener("click",i=>{let e=i.target.closest("button");e===us&&(Nt||us.hidden||!["intro","game"].includes(_t))||(e?.dataset.act&&(e.blur(),il(e.dataset.act)),e?.dataset.buy&&ox(e.dataset.buy),i.target===Ks&&kc())});document.addEventListener("keydown",i=>{let e=i.code;if(!Nt&&(_t==="game"||_t==="intro")&&e==="Space"&&(i.preventDefault(),document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur()),!i.repeat&&!(document.activeElement.tagName==="BUTTON"&&["Space","Enter"].includes(e))&&!Yr){if(e==="Escape"){Nt?kc():(_t==="game"||_t==="intro")&&Ln("pause");return}if(!Nt){if(e==="KeyM"&&il("sound"),e==="KeyF"&&document.body.classList.toggle("film"),_t==="intro"&&(e==="Space"||e==="Enter"))il("skip");else if(_t==="menu"&&e==="Enter")il("start");else if(_t==="game"&&(i.preventDefault(),Pn[e]=!0,e==="Space"&&(jt.tap=!0),e==="KeyE"&&(jt.bash=!0),e.startsWith("Shift")&&(jt.dash=!0),e==="KeyQ"&&(jt.fury=!0),e==="KeyT"&&Ct)){let t=Ct.cycleWeather(!1);ol(t,"Atmosphere",1200)}}}});document.addEventListener("keyup",i=>Pn[i.code]=!1);document.addEventListener("contextmenu",i=>{_t==="game"&&i.preventDefault()});On.addEventListener("pointerdown",i=>{if(Nt||_t!=="game"||i.target.closest("#joystick")||i.target.closest("#weatherTag"))return;let e=i.target.closest("button")?.id;if(i.button===2)Kr=!0,Wr(On,i),jt.blockId=i.pointerId;else if(e==="roll")jt.dash=!0;else if(e==="burst")jt.fury=!0;else if(e==="bashBtn")jt.bash=!0;else if(e==="blockBtn")Kr=!0,Wr(On,i),jt.blockId=i.pointerId;else if(i.pointerType!=="mouse"&&e!=="attack"){if(i.target.closest("button"))return;Qr=i.pointerId,Uc=i.clientX,Nc=i.clientY,Wr(On,i)}else i.pointerType==="mouse"&&Bc(),al=jt.tap=!0,Wr(On,i),jt.attackId=i.pointerId});On.addEventListener("pointermove",i=>{Nt||_t!=="game"||(i.pointerType==="mouse"?(document.pointerLockElement||to||i.buttons&2)&&(jr+=Math.max(-120,Math.min(120,i.movementX))*.0024,eo+=Math.max(-120,Math.min(120,i.movementY))*.0019):i.pointerId===Qr&&(jr+=(i.clientX-Uc)*.0062,eo+=(i.clientY-Nc)*.0042,Uc=i.clientX,Nc=i.clientY))});for(let i of["pointerup","pointercancel","lostpointercapture"])On.addEventListener(i,e=>{jt.attackId===e.pointerId&&(al=!1),jt.blockId===e.pointerId&&(Kr=!1),Qr===e.pointerId&&(Qr=null)});var Vi=He("joystick");function Td(i){let e=Vi.getBoundingClientRect(),t=i.clientX-e.left-e.width/2,n=i.clientY-e.top-e.height/2,s=Math.max(e.width*.32,Math.hypot(t,n));Jr=t/s,$r=n/s,Vi.firstChild.style.transform="translate("+Jr*78+"%,"+$r*78+"%)"}Vi.onpointerdown=i=>{Wr(Vi,i),Td(i)};Vi.onpointermove=i=>{Vi.hasPointerCapture(i.pointerId)&&Td(i)};Vi.onlostpointercapture=()=>{Jr=$r=0,Vi.firstChild.style.transform=""};window.addEventListener("blur",ds);document.addEventListener("visibilitychange",()=>{document.hidden?ds():$s=performance.now(),(_t==="intro"||_t==="game")&&el(document.hidden||!!Nt)});function Ed(i){!document.hidden&&!Nt&&Ct&&_t!=="menu"&&_t!=="over"&&Ct.tick(Math.max(0,(i-$s)/1e3)),$s=i,requestAnimationFrame(Ed)}requestAnimationFrame(Ed)});ax();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
