import * as T from 'three';
const fragment = `
uniform sampler2D picture,zbuffer;
uniform float nearZ,farZ,focus,aperture,clock,rush,filmLook,fxTier;
uniform vec2 pixel;
uniform vec4 view;
uniform vec3 eye;
uniform mat4 invProj,cam;
varying vec2 uvScreen;
float hash(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float noise2(vec2 p){
 vec2 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
float dist(vec2 p){return nearZ*farZ/(farZ-texture2D(zbuffer,p).r*(farZ-nearZ));}
vec3 filmic(vec3 v){
 v=max(vec3(0.),v-.004);
 return clamp(v*(2.51*v+.03)/(v*(2.43*v+.59)+.14),0.,1.);
}
void main(){
 vec2 uv=uvScreen,v=uv*view.xy+view.zw;
 float z=dist(uv);
 vec3 color=texture2D(picture,uv).rgb;
 float noise=hash(gl_FragCoord.xy+clock);
 // Keep foreground & midground combat razor-sharp; smooth cinematic bokeh only on distant/intro layers.
 float deltaZ=max(0.,abs(z-focus)-1.85);
 float radius=min(14.,deltaZ/max(z,.5)*aperture);
 if(fxTier>.5&&radius>.55){
   float angle=.54+noise*.57;
   vec3 sum=color;
   float weight=1.;
   for(int i=0;i<TAPS;i++){
    angle+=2.39996;
    vec2 b=uv+vec2(cos(angle),sin(angle))*sqrt((float(i)+1.)/float(TAPS))*pixel*radius;
    vec3 col=texture2D(picture,b).rgb;
    float lum=dot(col,vec3(.33));
    float w=(1.+min(1.6,lum*lum))*(z>focus?1.:smoothstep(-.12,.04,(dist(b)-z)/z+.11));
    sum+=w*col;weight+=w;
   }
   color=sum/weight;
 }
 // Slanted volumetric golden dust shafts cutting across the dark Colosseum air.
 vec4 cs=invProj*vec4(uv*2.-1.,1.,1.);
 vec3 ray=mat3(cam)*(cs.xyz/abs(cs.z));
 vec3 sun=normalize(vec3(-18.,9.5,-16.));
 float toward=max(0.,dot(normalize(ray),sun));
 if(fxTier>.5){
 float lengthRay=min(z,32.);
 float volume=0.;
 for(int i=0;i<STEPS;i++){
   vec3 wp=eye+ray*lengthRay*((float(i)+.38+.22*noise)/float(STEPS));
   float shaft=smoothstep(-.25,.75,sin((wp.x*0.32 - wp.z*0.36 + wp.y*0.42)*1.65));
   float density=noise2((wp.xz+vec2(1.42,1.18)*wp.y)*.32+clock*.038);
   volume+=smoothstep(.20,.78,density)*(.45+.55*shaft)*max(.0,1.-wp.y*.062);
 }
 float air=lengthRay*.0062*volume/float(STEPS);
 color+=vec3(1.0,.68,.32)*air*(.10+3.4*pow(toward,5.))*(fxTier>1.5?1.:.65);
 }
 // Contact & crevice screen-space ambient occlusion for grounded gritty depth.
 if(fxTier>.5&&z<28.&&radius<2.5){
  float ao=0.;
  float fovScale=clamp(1.9/z,.24,2.2);
  for(int i=0;i<AO;i++){
    float a=2.4*float(i)+noise*.31;
    vec2 stepUV=vec2(cos(a),sin(a))*pixel*(1.7+float(i)*1.95)*fovScale;
    vec2 d=(z-vec2(dist(uv+stepUV),dist(uv-stepUV)));
    vec2 useful=1.-smoothstep(vec2(.032),vec2(.34),abs(d));
    vec2 contact=clamp(d*30.,-1.,1.)*useful;
    ao+=clamp(contact.x+contact.y,0.,1.);
  }
  color*=1.-vec3(.64,.58,.52)*ao/float(AO);
 }
 // Short directional blur outside the central combat area when dashing.
 if(rush>.02){
   vec2 dir=(v-.5);
   float speed=smoothstep(.16,.54,length(dir))*rush;
   vec3 accum=vec3(0.);
   for(int i=0;i<6;i++)accum+=texture2D(picture,uv-dir*speed*.0048*(noise+float(i))/view.xy).rgb;
   color=mix(color,accum/6.,speed*.64);
 }
 // Selective radial bloom ONLY on bright fire, sparks, and specular bronze/steel glints.
 if(fxTier>.5){
 vec3 bloom=vec3(0.);
 for(int i=0;i<8;i++){
   float ang=float(i)*.785398+noise*.35;
   vec2 dir=vec2(cos(ang),sin(ang))*pixel;
   vec3 s1=texture2D(picture,uv+dir*4.2).rgb;
   vec3 s2=texture2D(picture,uv+dir*11.0).rgb;
   bloom+=min(max(s1-1.18,vec3(0.)),vec3(1.5))*.68+min(max(s2-1.26,vec3(0.)),vec3(1.5))*.32;
 }
 vec3 streak=vec3(0.);
 for(int i=1;i<=5;i++){
   vec2 offset=vec2(.00060*float(i*i)/view.x,0.);
   vec3 l=texture2D(picture,uv-offset).rgb;
   vec3 r=texture2D(picture,uv+offset).rgb;
   streak+=min(max(l-1.28,vec3(0.)),vec3(1.3))+min(max(r-1.28,vec3(0.)),vec3(1.3));
 }
 color+=bloom*(.048+.024*filmLook)+streak*(.024+.018*filmLook)+vec3(1.,.68,.32)*(.16+.06*filmLook)*pow(toward,38.);
 }
 // ACES Filmic tone mapping + gritty Ryse/cover.webp shadows & scorched amber highlights (restrained lift for enemy readability).
 color=filmic(color*1.12);
 float lum=dot(color,vec3(.299,.587,.114));
 vec3 shadowTint=vec3(.88,.92,1.02);
 vec3 highTint=vec3(1.06,.98,.89);
 color*=mix(shadowTint,highTint,smoothstep(.08,.68,lum));
 // Cinematic S-curve keeping deep mood while preserving mid-dark character detail.
 color=mix(color,color*color*(3.-2.*color),.16+.10*filmLook);
 color=mix(color,vec3(dot(color,vec3(.28,.62,.10))),.12+.08*filmLook);
 float vig=dot(v-.5,v-.5);
 color*=1.0-(.48+.24*filmLook)*vig;
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(.011+.014*filmLook)*(noise-.5);
}`;
export function cinema(renderer, camera, scene, software) {
  const hdr = !!renderer.extensions.get('EXT_color_buffer_float');
  const rt = new T.WebGLRenderTarget(1, 1, {
    type: hdr ? T.HalfFloatType : T.UnsignedByteType,
    depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType),
  });
  const values = {
    picture: rt.texture,
    zbuffer: rt.depthTexture,
    nearZ: camera.near,
    farZ: camera.far,
    focus: 1,
    aperture: 0,
    clock: 0,
    rush: 0,
    filmLook: 0,
    fxTier: software ? 0 : 2,
    pixel: new T.Vector2(),
    view: new T.Vector4(1, 1, 0, 0),
    eye: camera.position,
    invProj: camera.projectionMatrixInverse,
    cam: camera.matrixWorld,
  };
  const uniforms = Object.fromEntries(Object.entries(values).map(([k, value]) => [k, { value }]));
  const screen = new T.Scene(),
    lens = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  screen.add(
    new T.Mesh(
      new T.PlaneGeometry(2, 2),
      new T.ShaderMaterial({
        uniforms,
        defines: { AO: software ? 4 : 9, TAPS: software ? 8 : 24, STEPS: software ? 4 : 10 },
        vertexShader: 'varying vec2 uvScreen;void main(){uvScreen=uv;gl_Position=vec4(position.xy,0.,1.);}',
        fragmentShader: fragment,
        depthTest: false,
        depthWrite: false,
      }),
    ),
  );
  const size = new T.Vector2();
  function render(t) {
    if (uniforms.fxTier.value < 0.5) {
      renderer.setRenderTarget(null);
      renderer.toneMapping = T.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      renderer.render(scene, camera);
      renderer.userData = renderer.userData || {};
      renderer.userData.sceneCalls = renderer.info.render.calls;
      renderer.userData.sceneTriangles = renderer.info.render.triangles;
      return;
    }
    renderer.toneMapping = T.NoToneMapping;
    renderer.getDrawingBufferSize(size);
    if (size.x !== rt.width || size.y !== rt.height) rt.setSize(size.x, size.y);
    uniforms.pixel.value.set(1 / size.x, 1 / size.y);
    uniforms.clock.value = t;
    uniforms.rush.value = camera.userData.rush || 0;
    uniforms.filmLook.value = window.bloodSandsFilmLook ? 1 : 0;
    uniforms.focus.value = camera.userData.shot?.focus ?? 6.0;
    // Keep gameplay crisp and sharp; reserve bokeh for intro cinematic shots.
    const rawAperture = camera.userData.shot?.aperture ?? 0.04;
    uniforms.aperture.value = rawAperture * (size.y / 720 / values.view.y);
    renderer.setRenderTarget(rt);
    renderer.render(scene, camera);
    renderer.userData = renderer.userData || {};
    renderer.userData.sceneCalls = renderer.info.render.calls;
    renderer.userData.sceneTriangles = renderer.info.render.triangles;
    renderer.setRenderTarget(null);
    renderer.render(screen, lens);
  }
  // Overscan each tile for continuous bokeh and flare across tile borders.
  async function still(t, progress) {
    const result = document.createElement('canvas');
    result.width = 7680;
    result.height = 4320;
    const c = result.getContext('2d'),
      ratio = renderer.getPixelRatio(),
      prev = renderer.getSize(new T.Vector2()),
      aspect = camera.aspect,
      fov = camera.fov;
    if (!c) throw Error('Image size exceeds canvas limits');
    const pad = 128,
      w = 1920,
      h = 1080,
      W = w + pad * 2,
      H = h + pad * 2;
    try {
      renderer.setDrawingBufferSize(W, H, 1);
      if (aspect < 1.29) camera.fov -= Math.min(43, (1.29 - aspect) * 47);
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 4; i++) {
          progress(1 + j * 4 + i);
          await new Promise(requestAnimationFrame);
          const x = i * w - pad,
            y = j * h - pad;
          camera.setViewOffset(7680, 4320, x, y, W, H);
          values.view.set(W / 7680, H / 4320, x / 7680, 1 - (y + H) / 4320);
          render(t);
          c.drawImage(renderer.domElement, pad, pad, w, h, i * w, j * h, w, h);
        }
      const blob = await new Promise((resolve) => result.toBlob(resolve, 'image/jpeg', 0.97));
      if (!blob) throw Error('Frame encoding failed');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'Blood-Sands-8K.jpg';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    } finally {
      values.view.set(1, 1, 0, 0);
      camera.clearViewOffset();
      camera.aspect = aspect;
      camera.fov = fov;
      camera.updateProjectionMatrix();
      renderer.setDrawingBufferSize(prev.x, prev.y, ratio);
      render(t);
    }
  }
  function setTier(tier) {
    uniforms.fxTier.value = tier;
  }
  return { render, still, setTier };
}
