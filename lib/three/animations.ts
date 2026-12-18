import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─── Mây và Sóng (Cloud & Wave) easing ───────────────────────────────────────
export const EASING = {
  wave: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
  silk: "cubic-bezier(0.77, 0, 0.175, 1)",
  water: "cubic-bezier(0.4, 0, 0.2, 1)",
} as const;

// ─── Scroll-triggered model assembly animation ────────────────────────────────
// Furniture pieces start displaced/rotated and assemble as user scrolls.
export function setupAssemblyAnimation(
  parts: THREE.Object3D[],
  trigger: string | HTMLElement,
  options: { stagger?: number; duration?: number } = {}
) {
  const { stagger = 0.05, duration = 1.2 } = options;

  // Store original positions — assembly targets
  const targets = parts.map((part) => ({
    x: part.position.x,
    y: part.position.y,
    z: part.position.z,
    rx: part.rotation.x,
    ry: part.rotation.y,
    rz: part.rotation.z,
  }));

  // Scatter parts in exploded view initially
  parts.forEach((part, i) => {
    const angle = (i / parts.length) * Math.PI * 2;
    const radius = 2 + Math.random() * 1.5;
    part.position.set(
      Math.cos(angle) * radius,
      (Math.random() - 0.5) * 3,
      Math.sin(angle) * radius
    );
    part.rotation.set(
      Math.random() * Math.PI,
      Math.random() * Math.PI,
      Math.random() * Math.PI
    );
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger,
      start: "top 80%",
      end: "center 40%",
      scrub: 1.5,
    },
  });

  parts.forEach((part, i) => {
    tl.to(
      part.position,
      { x: targets[i].x, y: targets[i].y, z: targets[i].z, duration, ease: "power3.out" },
      i * stagger
    ).to(
      part.rotation,
      { x: targets[i].rx, y: targets[i].ry, z: targets[i].rz, duration, ease: "power3.out" },
      i * stagger
    );
  });

  return tl;
}

// ─── Exploded view animation (mối nối — joinery reveal) ──────────────────────
export function setupExplodedView(
  parts: THREE.Object3D[],
  trigger: string | HTMLElement,
  explodeRadius = 0.6
) {
  const origins = parts.map((p) => p.position.clone());

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger,
      start: "top center",
      end: "bottom center",
      scrub: 2,
    },
  });

  // Phase 1: explode outward
  parts.forEach((part, i) => {
    const dir = origins[i].clone().normalize();
    tl.to(
      part.position,
      {
        x: origins[i].x + dir.x * explodeRadius,
        y: origins[i].y + dir.y * explodeRadius + 0.1 * i,
        z: origins[i].z + dir.z * explodeRadius,
        duration: 1,
        ease: "power2.inOut",
      },
      0
    );
  });

  // Phase 2: reassemble
  parts.forEach((part, i) => {
    tl.to(
      part.position,
      {
        x: origins[i].x,
        y: origins[i].y,
        z: origins[i].z,
        duration: 1,
        ease: "power2.inOut",
      },
      1.5
    );
  });

  return tl;
}

// ─── Macro camera push (wood grain / joinery close-up) ───────────────────────
export function setupMacroCamera(
  camera: THREE.PerspectiveCamera,
  trigger: string | HTMLElement,
  targetFov = 15,          // zoom in to ~15° for macro feel
  targetZ = 0.4
) {
  const startFov = camera.fov;
  const startZ = camera.position.z;

  return gsap.timeline({
    scrollTrigger: {
      trigger,
      start: "top center",
      end: "bottom top",
      scrub: 2,
    },
  })
    .to(camera, { fov: targetFov, duration: 1, ease: "power2.inOut", onUpdate: () => camera.updateProjectionMatrix() })
    .to(camera.position, { z: targetZ, duration: 1, ease: "power2.inOut" }, 0)
    .to(camera, { fov: startFov, duration: 1, ease: "power2.inOut", onUpdate: () => camera.updateProjectionMatrix() })
    .to(camera.position, { z: startZ, duration: 1, ease: "power2.inOut" }, 1.5);
}

// ─── Ambient float animation (Ma — breathing negative space) ─────────────────
export function setupAmbientFloat(
  object: THREE.Object3D,
  options: { amplitude?: number; period?: number } = {}
) {
  const { amplitude = 0.06, period = 4 } = options;

  return gsap.to(object.position, {
    y: `+=${amplitude}`,
    duration: period / 2,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
  });
}

// ─── Ink wash reveal shader material ─────────────────────────────────────────
export function createInkRevealMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uProgress: { value: 0 },
      uColor: { value: new THREE.Color("#1A1A1A") },
      uAccent: { value: new THREE.Color("#4A7C6F") },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uProgress;
      uniform vec3 uColor;
      uniform vec3 uAccent;
      varying vec2 vUv;

      // Soft noise for ink wash edge
      float random(vec2 st) {
        return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453);
      }

      void main() {
        float noise = random(vUv * 10.0) * 0.08;
        float reveal = smoothstep(uProgress - 0.15 - noise, uProgress + noise, vUv.y);
        vec3 color = mix(uAccent, uColor, reveal);
        float alpha = smoothstep(0.0, 0.05, uProgress) * reveal;
        gl_FragColor = vec4(color, alpha);
      }
    `,
    transparent: true,
  });
}
