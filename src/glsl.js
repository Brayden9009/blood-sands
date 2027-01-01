// Shared GLSL. Lighting is path-traced offline (see production/) and recombined here with live character shadows.
export const COMMON = /* glsl */ `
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
`;
export const COMMON_F = /* glsl */ `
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
`;
export const ENV = /* glsl */ `
uniform sampler2D tEnv; uniform vec3 uSH[9];
vec3 env(vec3 d,float r){ float a=atan(-d.z,-d.x); return textureLod(tEnv,vec2(a/(2.*PI)+.5,asin(clamp(d.y,-1.,1.))/PI+.5),sqrt(r)*6.5).rgb*uIndCol; }
vec3 irr(vec3 n){ return max(uSH[0]*.282095+.488603*(uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x)+1.092548*(uSH[4]*n.x*n.y+uSH[5]*n.y*n.z+uSH[7]*n.x*n.z)+uSH[6]*.315392*(3.*n.z*n.z-1.)+uSH[8]*.546274*(n.x*n.x-n.y*n.y),vec3(0.))*uIndCol; }
vec3 ggx(vec3 N,vec3 V,vec3 L,vec3 F0,float r){
  vec3 H=normalize(V+L); float nh=max(dot(N,H),0.),nl=max(dot(N,L),0.),nv=max(dot(N,V),.02),a=max(r*r,.008),a2=a*a,d=nh*nh*(a2-1.)+1.;
  float D=a2/(PI*d*d),k=(r+1.)*(r+1.)/8.,G=1./(4.*mix(nl,1.,k)*mix(nv,1.,k)); return min(D*G,12.)*nl*(F0+(1.-F0)*pow(1.-max(dot(H,V),0.),5.));
}
vec3 envF(vec3 F0,float r,float nv){ vec4 q=r*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04); float a=min(q.x*q.x,exp2(-9.28*nv))*q.x+q.y; vec2 ab=vec2(-1.04,1.04)*a+q.zw; return F0*ab.x+ab.y; }
`;
export const ARENA_V = /* glsl */ `
in vec3 position,normal; in vec2 uv,uv1; uniform float uPS; out vec3 vP,vN; out vec2 vU,vL;
void main(){ vP=position*uPS; vN=normal; vU=uv; vL=uv1;
#ifdef CLOTH
  float w=sin(uTime*1.3+vP.x*.35+vP.z*.22)*.5+sin(uTime*2.1+vP.z*.5)*.3; vP.y+=w*.16;
#endif
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`;
export const ARENA_F = /* glsl */ `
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
}`;
const SKIN = /* glsl */ `
in vec3 position,normal; in vec2 uv; in vec4 skinIndex,skinWeight; in float iSlot; uniform highp sampler2D tB; uniform float uPS;
void bones(out vec4 A,out vec4 B,out vec4 C){ A=B=C=vec4(0.); int y=int(iSlot+.5);
  for(int i=0;i<4;i++){ float w=skinWeight[i]; if(w<.004) continue; int x=int(skinIndex[i]+.5)*3; A+=w*texelFetch(tB,ivec2(x,y),0); B+=w*texelFetch(tB,ivec2(x+1,y),0); C+=w*texelFetch(tB,ivec2(x+2,y),0);} }
`;
export const CHAR_V = SKIN + /* glsl */ `
out vec3 vP,vN,vO; out vec2 vU; flat out vec4 vI;
void main(){ vec4 A,B,C; bones(A,B,C); vec4 p=vec4(position*uPS,1.); vP=vec3(dot(A,p),dot(B,p),dot(C,p)); vN=vec3(dot(A.xyz,normal),dot(B.xyz,normal),dot(C.xyz,normal)); vU=uv; vO=p.xyz;
  vI=texelFetch(tB,ivec2(72,int(iSlot+.5)),0); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`;
export const SHADOW_V = SKIN + /* glsl */ `
void main(){ vec4 A,B,C; bones(A,B,C); vec4 p=vec4(position*uPS,1.); gl_Position=projectionMatrix*viewMatrix*vec4(dot(A,p),dot(B,p),dot(C,p),1.); }`;
export const SHADOW_F = `precision mediump float; out vec4 o; void main(){ o=vec4(1.); }`;
export const CHAR_F = ENV + /* glsl */ `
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
}`;
export const SKY_V = /* glsl */ `in vec3 position; out vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.); gl_Position=p.xyww; }`;
export const SKY_F = /* glsl */ `in vec3 vD; out vec4 o; uniform sampler2D tK; uniform float uRot; uniform vec3 uSkyCol;
void main(){ vec3 d=normalize(vD); float a=atan(-d.z,-d.x)+uRot; float v=(asin(clamp(d.y,-1.,1.))/PI+.5); v=(v-(1.-1100./2048.))/(1100./2048.);
  vec2 uv=vec2(a/(2.*PI)+.5+uTime*.00012,clamp(v,.01,.998)); vec3 c=textureLod(tK,uv,0.).rgb; c*=c*4.; c=mix(vec3(dot(c,vec3(.25,.45,.3))),c,.74)*1.25*uSkyCol;
  c+=uSunCol*pow(max(dot(d,uSun),0.),900.)*9.; if(d.y<.3) c*=smoothstep(.12,.3,d.y)*.97+.03; c=mix(c,uHaze.rgb*1.3*smoothstep(.1,.3,d.y),exp(-max(d.y,0.)*9.)*min(uHaze.a*40.,.9)); o=outc(c,1.); }`;
export const CROWD_V = /* glsl */ `in vec3 position; in vec4 iA; in vec4 iB; uniform sampler2D tL,tS; uniform float uCheer; out vec2 vU; out vec3 vC,vP;
void main(){ // iA: angle, radius, y, lightmap v ; iB: phase, sheet column, palette row, scale
  vec3 p=vec3(iA.y*sin(iA.x),iA.z,-iA.y*cos(iA.x)); vec2 l=vec2(iA.x/6.2831853,iA.w); vec3 i=textureLod(tL,l,0.).rgb; i*=i*2.; float s=textureLod(tS,l,0.).r; s*=s*1.6;
  float e=step(fract(iB.x*7.3+floor(uTime*.13+iB.x*3.)*.37),.12+uCheer*.85), f=floor(uTime*(2.6+iB.x*1.6)+iB.x*9.), pose=e>.5?1.+mod(f,2.)+(iB.x>.55?2.:0.):(iB.x>.8?5.:0.);
  if(pose>5.) pose=5.; float hop=e*uCheer*abs(sin(uTime*(5.+iB.x*3.)+iB.x*40.))*.13;
  vec3 v=cameraPosition-p; vec2 r=normalize(vec2(v.z,-v.x)); vec3 q=p+vec3(r.x,0.,r.y)*position.x*1.53*iB.w+vec3(0.,position.y*2.3*iB.w-.12+hop,0.);
  vU=vec2((iB.y*6.+pose+position.x+.5)/12.,1.-(iB.z+1.-position.y)/4.); vC=(i*uIndCol*.85+s*uSunCol*.6)*(.7+.45*fract(iB.x*17.)); vP=q; gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }`;
export const CROWD_F = /* glsl */ `in vec2 vU; in vec3 vC,vP; out vec4 o; uniform sampler2D tD; void main(){ vec4 c=texture(tD,vU); if(c.a<.42) discard; o=outc(haze(c.rgb*vC,vP),1.); }`;
export const DECAL_V = /* glsl */ `in vec3 position; in vec4 iA; in vec4 iB; out vec2 vU; out vec3 vP; out vec4 vB; 
void main(){ vec2 s=vec2(position.x,position.y-.5)*iA.w*vec2(iB.w,1.); float c=cos(iA.z),d=sin(iA.z); vP=vec3(iA.x+s.x*c-s.y*d,.012,iA.y+s.x*d+s.y*c); vU=vec2((position.x+.5+iB.x)/4.,position.y); vB=iB; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); gl_Position.z-=.0006*gl_Position.w; }`;
export const DECAL_F = /* glsl */ `in vec2 vU; in vec3 vP; in vec4 vB; out vec4 o; uniform sampler2D tD;
void main(){ float a=texture(tD,vU).r*vB.y; if(a<.01) discard; float k=vB.x; 
  float s=archSun(vP)*charShadow(vP,vec3(0.,1.,0.)); vec3 L=floorInd(vP.xz)*uIndCol+s*uSunCol*1.08;
  vec3 c; if(k<1.5){ float w=vB.z; c=mix(vec3(.050,.016,.011),vec3(.075,.0035,.002),w)*L; vec3 V=normalize(cameraPosition-vP),H=normalize(V+uSun); c+=uSunCol*s*pow(max(H.y,0.),90.)*.5*w*smoothstep(.5,.9,a); a=smoothstep(.1,.55,a)*.9; }
  else if(k<2.5){ c=vec3(.13,.095,.065)*L; a*=.55; } else { c=mix(vec3(0.),vec3(.9,.10,.02),vB.z); }
  o=outc(haze(c,vP),a); }`;
export const FX_V = /* glsl */ `in vec3 position; in vec4 iA; in vec4 iB; in vec4 iC; out vec2 vU; out vec4 vB; out vec3 vP; out float vK;
void main(){ // iA xyz,size ; iB rgb, alpha ; iC velocity stretch xyz, kind
  vec4 p=viewMatrix*vec4(iA.xyz,1.); vec2 q=position.xy-vec2(0.,.5); vec3 sv=mat3(viewMatrix)*iC.xyz; float l=length(sv.xy);
  float a=iC.w>1.5&&iC.w<2.5?iB.a*7.+iA.w*3.:0.; vec2 d=l>.001?sv.xy/l:vec2(sin(a),cos(a)); vec2 e=vec2(d.y,-d.x); float w=iA.w;
  p.xy+=e*q.x*w+d*q.y*(w+l); vU=position.xy+vec2(.5,0.); vB=iB; vP=iA.xyz; vK=iC.w; gl_Position=projectionMatrix*p; }`;
export const FX_F = /* glsl */ `in vec2 vU; in vec4 vB; in vec3 vP; in float vK; out vec4 o; uniform sampler2D tD;
void main(){ vec4 t=texture(tD,vec2((vU.x+(vK>1.5?1.:0.))*.5,vU.y)); float a=t.r*vB.a; if(a<.004) discard; vec3 c=vB.rgb;
  if(vK<.5){ c*=(floorInd(vP.xz)*uIndCol+archSun(vP)*uSunCol)*.7; o=outc(c,a); o.rgb*=a; o.a=a; }            // blood
  else if(vK<1.5){ o=vec4(uDirect>.5?min(c*a,vec3(1.)):c*a*2.2,0.); }                                             // sparks: additive
  else { c*=floorInd(vP.xz)*uIndCol*1.1+archSun(vP)*uSunCol*.9; o=outc(haze(c,vP),a); o.rgb*=a; o.a=a; } }`;
export const MOTE_V = /* glsl */ `in vec3 position; uniform float uPx; out float vA; 
void main(){ vec3 b=vec3(13.,5.,13.); vec3 p=position*b+vec3(sin(uTime*.21+position.y*40.),uTime*-.05,cos(uTime*.17+position.x*40.))*.7; vec3 c=cameraPosition; p=mod(p-c,b)-b*.5+c; p.y=max(p.y,.05);
  vec4 v=viewMatrix*vec4(p,1.); vA=archSun(p)*smoothstep(7.,3.,length(v.xyz))*smoothstep(.5,1.4,-v.z); gl_Position=vA<.02?vec4(2.,2.,2.,1.):projectionMatrix*v; gl_PointSize=clamp(uPx*.010/max(-v.z,.3),1.,5.); }`;
export const MOTE_F = /* glsl */ `in float vA; out vec4 o; void main(){ float d=length(gl_PointCoord-.5); o=vec4(uSunCol*vA*.34*smoothstep(.5,.1,d),0.); }`;
export const TRAIL_V = /* glsl */ `in vec3 position; in vec2 uv; out vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`;
export const TRAIL_F = /* glsl */ `in vec2 vU; out vec4 o; uniform vec4 uCol; void main(){ float a=vU.x*vU.x*smoothstep(0.,.35,vU.y)*(1.-smoothstep(.93,1.,vU.y)*.5)*uCol.a; o=vec4(uCol.rgb*a,0.); }`;
export const QUAD_V = `in vec3 position; out vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`;
export const DOWN_F = `precision highp float; in vec2 v; out vec4 o; uniform sampler2D tA; uniform vec2 uT; uniform float uK;
void main(){ vec3 c=texture(tA,v+uT*vec2(-.5,-.5)).rgb+texture(tA,v+uT*vec2(.5,-.5)).rgb+texture(tA,v+uT*vec2(-.5,.5)).rgb+texture(tA,v+uT*.5).rgb; c=c*.125+.125*(texture(tA,v+uT*vec2(-1.5,0.)).rgb+texture(tA,v+uT*vec2(1.5,0.)).rgb+texture(tA,v+uT*vec2(0.,1.5)).rgb+texture(tA,v+uT*vec2(0.,-1.5)).rgb);
 if(uK>0.){ float l=max(c.r,max(c.g,c.b)); c*=max(l-uK,0.)/max(l,.001); c=min(c,vec3(8.)); } o=vec4(c,1.); }`;
export const UP_F = `precision highp float; in vec2 v; out vec4 o; uniform sampler2D tA,tB; uniform vec2 uT; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 d=vec2(float(i&1),float(i>>1))*2.-1.; c+=textureLod(tA,v+d*uT*.75,0.).rgb*.25; } o=vec4(c*.72+texture(tB,v).rgb,1.); }`;
// half-resolution: volumetric sun shafts (rgb via r) + ambient occlusion (g)
export const VOL_F = COMMON + COMMON_F + /* glsl */ `in vec2 v; out vec4 o; uniform sampler2D tDep; uniform mat4 uInv; uniform vec4 uQ; uniform vec2 uPix; uniform float uNear,uFar;
vec3 wp(vec2 u){ float z=textureLod(tDep,u,0.).r; vec4 p=uInv*vec4(vec3(u,z)*2.-1.,1.); return p.xyz/p.w; }
float lin(vec2 u){ float z=textureLod(tDep,u,0.).r*2.-1.; return 2.*uNear*uFar/(uFar+uNear-z*(uFar-uNear)); }
void main(){ vec3 P=wp(v),d=P-cameraPosition; float L=length(d); d/=L; float E=min(L,46.),j=ign(gl_FragCoord.xy),s=0.; int N=int(uQ.x);
  for(int i=0;i<N;i++){ float t=(float(i)+j)/uQ.x; t*=t; float w=2.*sqrt(t)/uQ.x*E; vec3 p=cameraPosition+d*t*E; vec2 q=p.xz-uSun.xz/uSun.y*p.y; float in_=step(length(q),19.); s+=mix(.12,archSun(p),in_)*exp(-p.y*.10)*w; }
  float g=dot(d,uSun),ph=.35+1.6*pow(max(g,0.),5.)+.35*g*g; float ao=1.;
  vec3 n=normalize(cross(dFdx(P),dFdy(P))+1e-9);
  if(uQ.y>0.&&L<60.){ float z=lin(v),r=uQ.z/z,oc=0.; if(dot(n,d)>0.)n=-n; int M=int(uQ.y);
    for(int i=0;i<M;i++){ float a=(float(i)+j)*2.39996,k=sqrt((float(i)+.5)/uQ.y); vec3 e=wp(v+vec2(cos(a),sin(a)*uPix.x/uPix.y)*k*r)-P; float l=dot(e,e); oc+=max(dot(e,n)-.02*z*.08-.012,0.)/(l+.04)*smoothstep(uQ.z*uQ.z*6.,0.,l); } ao=clamp(1.-oc/uQ.y*.95,0.,1.); }
  o=vec4(s*ph*.045,ao,L*.01,1.); }`;
export const FINAL_F = COMMON + COMMON_F + /* glsl */ `in vec2 v; out vec4 o; uniform sampler2D tA,tBl,tV,tDep; uniform vec2 uT,uTV; uniform vec4 uFx; uniform float uNear,uFar; uniform vec3 uSunS;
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
  c+=(ign(gl_FragCoord.xy+fract(uTime)*97.)-.5)*.018*(1.-y*.6); o=vec4(c,1.); }`;
