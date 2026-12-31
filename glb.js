import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { asset } from './asset';

const loader = new GLTFLoader();
loader.setMeshoptDecoder(MeshoptDecoder);

const cache = new Map();

export function loadGLB(name) {
  if (!cache.has(name)) {
    const p = MeshoptDecoder.ready.then(() => loader.loadAsync(asset(name)));
    cache.set(name, p);
  }
  return cache.get(name);
}

const ALL_GLBS = [
  'hero-gladiator.glb',
  'zombie-rotten.glb',
  'zombie-rotten-lod1.glb',
  'zombie-rotten-lod2.glb',
  'zombie-brute.glb',
  'prop-bust.glb',
  'prop-lantern.glb',
  'prop-boulder.glb',
];

let preloadPromise = null;
export function preloadGLBs(onProgress) {
  if (!preloadPromise) {
    let done = 0;
    const total = ALL_GLBS.length;
    preloadPromise = Promise.all(
      ALL_GLBS.map((f) =>
        loadGLB(f)
          .then((res) => {
            done++;
            if (onProgress) onProgress(done, total, f);
            return res;
          })
          .catch((err) => {
            done++;
            console.warn('GLB preload warning (' + f + '):', err);
            if (onProgress) onProgress(done, total, f);
          }),
      ),
    );
    if (typeof window !== 'undefined') window.__bloodSandsGLBsReady = preloadPromise;
  }
  return preloadPromise;
}
