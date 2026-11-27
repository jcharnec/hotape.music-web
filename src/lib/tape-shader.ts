import { Renderer, Program, Mesh, Triangle, Texture } from 'ogl';
import { BPM, isReducedMotion } from './tempo';
import { createMonochromePlaceholder, type PhotoPreset } from './placeholder-photo';

export interface TapeShaderOptions {
  container: HTMLElement;
  imageSrc?: string;
  preset?: PhotoPreset;
  onModeChange?: (mode: 'webgl' | 'fallback') => void;
}

export interface TapeShaderController {
  setPreset: (preset: PhotoPreset) => void;
  setAudioBass: (bass: number) => void;
  setPlaying: (playing: boolean) => void;
  syncReducedMotion: () => void;
  destroy: () => void;
}

const VERTEX = /* glsl */ `
  attribute vec2 uv;
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

// Magnetic tape shader: crushed monochrome contrast, fine 6-8% grain,
// subtle wow & flutter (no VHS RGB split), and a low-contrast 132 BPM light sweep.
const FRAGMENT = /* glsl */ `
  precision highp float;

  uniform sampler2D tMap;
  uniform float uTime;
  uniform float uBeatPhase;
  uniform float uBass;
  uniform vec2 uResolution;
  uniform float uGrain;
  uniform float uLightsMix;

  varying vec2 vUv;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  void main() {
    vec2 uv = vUv;

    // Subtle magnetic tape wow & flutter (low-frequency tension drift)
    float wow = sin(uTime * 1.35) * 0.0018 + sin(uTime * 0.47) * 0.0012;
    float flutter = sin(uv.y * 18.0 + uTime * 9.0) * 0.00055 * (1.0 + uBass * 1.4);
    uv.x += wow + flutter;
    uv.y += cos(uTime * 0.9) * 0.0008;

    // Clamp UVs cleanly
    vec2 sampleUv = clamp(uv, 0.001, 0.999);
    vec3 tex = texture2D(tMap, sampleUv).rgb;

    // Monochrome luminance with crushed blacks
    float luma = dot(tex, vec3(0.299, 0.587, 0.114));
    luma = smoothstep(0.05, 0.92, luma);

    // 6 soft, feathered vertical light columns breathing on the 138 BPM bar
    float colPos = uv.x * 6.0;
    float colIdx = floor(colPos);
    float colLocal = fract(colPos);
    float colSoft = pow(sin(colLocal * 3.14159265), 2.2);
    float colVert = pow(clamp(vUv.y, 0.0, 1.0), 1.8);

    float beat = uBeatPhase * 6.2831853;
    float colPulse = 0.15 + 0.85 * pow(0.5 + 0.5 * sin(beat * 0.25 + colIdx * 1.1), 2.0);
    float columns = colSoft * colVert * colPulse * (0.14 + uBass * 0.06);

    // Subtle 138 BPM bar light sweep
    float sweepPos = fract(uBeatPhase * 0.25);
    float dist = abs(vUv.x - sweepPos);
    float sweep = exp(-dist * dist * 14.0) * (0.04 + uBass * 0.06);

    float combined = luma * 0.25 + (columns + sweep) * uLightsMix;

    // Fine animated grain (6-8% opacity)
    float n = hash12(floor(vUv * uResolution) + fract(uTime * 24.0) * 100.0) - 0.5;
    combined += n * uGrain;

    // Map to warm off-white (#E8E6E1) over tape black (#0A0A0A)
    vec3 black = vec3(0.039, 0.039, 0.039);
    vec3 offWhite = vec3(0.910, 0.902, 0.882);
    vec3 color = mix(black, offWhite, clamp(combined, 0.0, 1.0));

    gl_FragColor = vec4(color, 1.0);
  }
`;

function isLowEndDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (conn?.saveData) return true;
  if (typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2) {
    return true;
  }
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  if (typeof mem === 'number' && mem <= 2) return true;
  return false;
}

export function mountTapeShader(options: TapeShaderOptions): TapeShaderController {
  const { container, onModeChange } = options;
  let currentPreset: PhotoPreset = options.preset ?? 'mixer';
  let audioBass = 0;
  let targetLights = 0;
  let currentLights = 0;
  let rafId: number | null = null;
  let isVisible = true;
  let destroyed = false;

  // Fallback canvas element (used for reduced motion, low-end, or no WebGL)
  const fallbackCanvas = document.createElement('canvas');
  fallbackCanvas.className = 'hero-fallback-canvas';
  fallbackCanvas.setAttribute('aria-hidden', 'true');

  let renderer: Renderer | null = null;
  let program: Program | null = null;
  let mesh: Mesh | null = null;
  let texture: Texture | null = null;
  let glCanvas: HTMLCanvasElement | null = null;

  const drawFallback = () => {
    const w = Math.max(container.clientWidth || 1280, 640);
    const h = Math.max(container.clientHeight || 720, 480);
    fallbackCanvas.width = w;
    fallbackCanvas.height = h;
    const ctx = fallbackCanvas.getContext('2d');
    if (!ctx) return;

    const grad = ctx.createRadialGradient(w * 0.5, h * 0.45, w * 0.05, w * 0.5, h * 0.5, w * 0.65);
    grad.addColorStop(0, '#161616');
    grad.addColorStop(1, '#080808');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  };

  const stopLoop = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  const initWebGL = () => {
    if (renderer || destroyed) return;
    try {
      renderer = new Renderer({
        alpha: false,
        antialias: false,
        dpr: Math.min(window.devicePixelRatio || 1, 1.5),
      });
      const gl = renderer.gl;
      glCanvas = gl.canvas;
      glCanvas.className = 'hero-gl-canvas';
      glCanvas.setAttribute('aria-hidden', 'true');

      const source = document.createElement('canvas');
      source.width = 512;
      source.height = 512;
      const sctx = source.getContext('2d');
      if (sctx) {
        const g = sctx.createRadialGradient(256, 220, 24, 256, 256, 320);
        g.addColorStop(0, '#1B1B1B');
        g.addColorStop(1, '#080808');
        sctx.fillStyle = g;
        sctx.fillRect(0, 0, 512, 512);
      }
      texture = new Texture(gl, {
        image: source,
        generateMipmaps: false,
        minFilter: gl.LINEAR,
        magFilter: gl.LINEAR,
      });

      const geometry = new Triangle(gl);
      program = new Program(gl, {
        vertex: VERTEX,
        fragment: FRAGMENT,
        uniforms: {
          tMap: { value: texture },
          uTime: { value: 0 },
          uBeatPhase: { value: 0 },
          uBass: { value: 0 },
          uResolution: { value: [container.clientWidth || 1280, container.clientHeight || 720] },
          uGrain: { value: 0.075 },
          uLightsMix: { value: 0 },
        },
      });
      mesh = new Mesh(gl, { geometry, program });
      resize();
    } catch {
      renderer = null;
    }
  };

  const resize = () => {
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    if (renderer && program) {
      renderer.setSize(w, h);
      program.uniforms.uResolution.value = [w, h];
    } else {
      drawFallback();
    }
  };

  const renderFrame = (nowMs: number) => {
    if (destroyed || !isVisible || isReducedMotion()) {
      rafId = null;
      return;
    }
    if (renderer && mesh && program) {
      const tSec = nowMs * 0.001;
      const beatsPerSec = BPM / 60;
      currentLights += (targetLights - currentLights) * 0.08;
      program.uniforms.uTime.value = tSec;
      program.uniforms.uBeatPhase.value = tSec * beatsPerSec;
      program.uniforms.uBass.value = audioBass;
      program.uniforms.uLightsMix.value = currentLights;
      // Smooth decay for external bass/kick values
      audioBass *= 0.88;
      renderer.render({ scene: mesh });
    }
    rafId = requestAnimationFrame(renderFrame);
  };

  const syncMode = () => {
    stopLoop();
    const useFallback = isReducedMotion() || isLowEndDevice();

    if (useFallback) {
      if (glCanvas && glCanvas.parentElement === container) {
        container.removeChild(glCanvas);
      }
      if (fallbackCanvas.parentElement !== container) {
        container.appendChild(fallbackCanvas);
      }
      drawFallback();
      onModeChange?.('fallback');
      return;
    }

    initWebGL();
    if (renderer && glCanvas) {
      if (fallbackCanvas.parentElement === container) {
        container.removeChild(fallbackCanvas);
      }
      if (glCanvas.parentElement !== container) {
        container.appendChild(glCanvas);
      }
      onModeChange?.('webgl');
      if (isVisible && rafId === null) {
        rafId = requestAnimationFrame(renderFrame);
      }
    } else {
      if (fallbackCanvas.parentElement !== container) {
        container.appendChild(fallbackCanvas);
      }
      drawFallback();
      onModeChange?.('fallback');
    }
  };

  const io = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      isVisible = Boolean(entry?.isIntersecting);
      if (isVisible && !isReducedMotion() && renderer && rafId === null) {
        rafId = requestAnimationFrame(renderFrame);
      } else if (!isVisible) {
        stopLoop();
      }
    },
    { threshold: 0.01 },
  );
  io.observe(container);

  window.addEventListener('resize', resize, { passive: true });
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const onMqChange = () => syncMode();
  mq.addEventListener('change', onMqChange);

  syncMode();

  return {
    setPreset(preset: PhotoPreset) {
      currentPreset = preset;
      if (texture && renderer) {
        texture.image = createMonochromePlaceholder(1280, 800, preset);
        texture.needsUpdate = true;
      }
      if (fallbackCanvas.parentElement === container) {
        drawFallback();
      }
    },
    setAudioBass(bass: number) {
      audioBass = Math.max(audioBass, Math.min(1, bass));
    },
    setPlaying(playing: boolean) {
      targetLights = playing ? 1 : 0;
    },
    syncReducedMotion() {
      syncMode();
    },
    destroy() {
      destroyed = true;
      stopLoop();
      io.disconnect();
      window.removeEventListener('resize', resize);
      mq.removeEventListener('change', onMqChange);
      if (glCanvas && glCanvas.parentElement === container) {
        container.removeChild(glCanvas);
      }
      if (fallbackCanvas.parentElement === container) {
        container.removeChild(fallbackCanvas);
      }
    },
  };
}
