import * as T from 'three';
import baked from './production/baked.json';
const cache = new Map();
export function geometry(name) {
  if (cache.has(name)) return cache.get(name);
  const [p, indices] = baked[name],
    g = new T.BufferGeometry();
  g.setAttribute(
    'position',
    new T.Float32BufferAttribute(
      p.map((k) => k * 0.0001),
      3,
    ),
  );
  g.setIndex(indices);
  g.computeVertexNormals();
  const uv = [];
  for (let i = 0; i < p.length; i += 3) uv.push(0.5 + p[i] * 0.00034, 0.5 + p[i + 1] * 0.00034);
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  cache.set(name, g);
  return g;
}

// The two baked channels in each cell hold diffuse sky exposure at foot and shoulder height.
const exposure = new T.DataTexture(Uint8Array.from(baked.visibility), 33, 33, T.RGFormat);
exposure.magFilter = exposure.minFilter = T.LinearFilter;
exposure.unpackAlignment = 1;
exposure.needsUpdate = true;
export function lightField(material) {
  const edit = material.onBeforeCompile;
  const key = material.customProgramCacheKey();
  material.customProgramCacheKey = () => key + '-sky3-aaa';
  material.onBeforeCompile = (s, r) => {
    edit.call(material, s, r);
    s.uniforms.skyAccess = { value: exposure };
    s.vertexShader =
      'varying vec3 arenaPos;\n' +
      s.vertexShader.replace(
        '#include <project_vertex>',
        `
   #include <project_vertex>
   vec4 arenaLocal=vec4(transformed,1.);
   #ifdef USE_INSTANCING
    arenaLocal=instanceMatrix*arenaLocal;
   #endif
   arenaPos=(modelMatrix*arenaLocal).xyz;
  `,
      );
    s.fragmentShader =
      'varying vec3 arenaPos; uniform sampler2D skyAccess;\n' +
      s.fragmentShader.replace(
        '#include <lights_fragment_end>',
        `
    #include <lights_fragment_end>
    vec2 access=texture2D(skyAccess,arenaPos.xz/33.+.5).rg;
    float skyLight=mix(access.x,access.y,smoothstep(.05,1.6,arenaPos.y));
    float high=smoothstep(4.2,11.5,arenaPos.y);
    // Dramatic low-angle Colosseum outer-wall shadow sweeping across ~45% of the arena floor & lower tiers.
    vec2 sunXZ=normalize(vec2(-18.,-16.));
    float wallProj=dot(arenaPos.xz,sunXZ);
    // Sweeping curved Colosseum rim shadow + arch light slits
    vec2 castAt=arenaPos.xz-vec2(18.,16.)*(15.4-arenaPos.y)/10.8;
    float span=atan(castAt.x,castAt.y)*32.;
    float gap=smoothstep(-.48,.58,-cos(span));
    float rimShadow=smoothstep(14.5,21.5,length(castAt));
    float diagShadow=smoothstep(-5.5,3.5,wallProj-arenaPos.y*0.65);
    float inShadow=clamp(max(rimShadow,diagShadow*0.85),0.,1.);
    float sunlit=mix(1.,.28+.28*gap,inShadow);
    sunlit=mix(sunlit,.76+.24*gap,high);
    // Moody cool charcoal-slate shadow fill vs scorching late-afternoon golden indirect bounce (lifted so enemies stay legible).
    vec3 coolShadow=vec3(.48,.53,.64);
    vec3 warmSky=vec3(1.16,1.02,.86);
    vec3 fill=mix(coolShadow,warmSky,clamp(skyLight*0.85+.18*high,0.,1.));
    float sandBounce=smoothstep(2.4,0.,arenaPos.y)*clamp(skyLight,0.,1.)*sunlit;
    fill+=vec3(.18,.10,.038)*sandBounce;
    reflectedLight.indirectDiffuse*=fill;
    reflectedLight.indirectSpecular*=mix(vec3(.38,.46,.62),vec3(1.18,1.06,.92),clamp(skyLight+.22*high,0.,1.));
    reflectedLight.directDiffuse*=sunlit;
    reflectedLight.directSpecular*=sunlit;
   `,
      );
  };
  return material;
}

// Animated contacts. Joint-to-joint projected shadows also work on devices without depth shadows.
export function shadowRig(scene, mask, software) {
  const material = new T.MeshBasicMaterial({
    map: mask,
    transparent: true,
    depthWrite: false,
    opacity: 0.92,
    color: 0x0b0708,
  });
  const patches = new T.InstancedMesh(new T.PlaneGeometry(), material, 768);
  patches.frustumCulled = false;
  patches.renderOrder = 1;
  scene.add(patches);
  const o = new T.Object3D(),
    v = new T.Vector3(),
    w = new T.Vector3();
  o.rotation.order = 'YXZ';
  const ground = (x, z, width, depth, yaw) => {
    if (patches.count >= 768) return;
    o.position.set(x, 0.012, z);
    o.rotation.set(-Math.PI / 2, yaw, 0);
    o.scale.set(width, depth, 1);
    o.updateMatrix();
    patches.setMatrixAt(patches.count++, o.matrix);
  };
  return (actors) => {
    patches.count = 0;
    for (const a of actors) {
      if (!a.root.visible) continue;
      if (a.glb) {
        a.root.getWorldPosition(v);
        const rad = a.glb.isBrute ? 1.48 : a.glb.isHero ? 1.32 : 1.06;
        ground(v.x, v.z, rad, rad * 1.15, a.root.rotation.y);
        continue;
      }
      if (!software) continue;
      a.body.getWorldPosition(v);
      ground(v.x, v.z, 1.3, 1.3, 0);
      for (const { knee } of a.legs) {
        knee.getWorldPosition(w);
        ground(w.x, w.z, 0.45, 0.45, 0);
      }
    }
    patches.instanceMatrix.needsUpdate = true;
  };
}
