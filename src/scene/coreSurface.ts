import { Color, MeshBasicMaterial, Vector2, type Texture } from "three";

/** Illuminate the printed traces using the existing board texture and draw call. */
export function coreSurface(texture: Texture, tint: number) {
  const material = new MeshBasicMaterial({map:texture,transparent:true,alphaTest:.3});
  const uniforms = {
    uWave: {value:-1},
    uProbe: {value:new Vector2(.5,.5)},
    uProbePhase: {value:1},
    uInspection: {value:0},
    uTraceTint: {value:new Color(tint)},
  };
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms,uniforms);
    shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `
      #include <common>
      uniform float uWave, uInspection, uProbePhase;
      uniform vec2 uProbe;
      uniform vec3 uTraceTint;
    `).replace("#include <map_fragment>", `
      #include <map_fragment>
      vec2 center = abs(vMapUv - 0.5);
      float squareRadius = max(center.x, center.y);
      float wave = 1.0 - smoothstep(0.008, 0.070, abs(squareRadius - uWave));
      float distanceToProbe = distance(vMapUv, uProbe);
      float light = 1.0 - smoothstep(0.01, 0.32, distanceToProbe);
      float traces = smoothstep(0.025, 0.32, dot(diffuseColor.rgb, vec3(0.21, 0.72, 0.07)));
      diffuseColor.rgb += uTraceTint * (wave * 0.46 + light * uInspection * 0.40) * (0.08 + traces);
      // The ring expands in board space, so it follows the angled PCB surface.
      float radius = mix(0.022, 0.24, uProbePhase);
      float band = abs(distanceToProbe - radius);
      float ring = 1.0 - smoothstep(0.003, 0.013, band);
      float halo = 1.0 - smoothstep(0.0, 0.036, band);
      float centerLight = 1.0 - smoothstep(0.0, 0.024, distanceToProbe);
      float envelope = 1.0 - smoothstep(0.45, 1.0, uProbePhase);
      diffuseColor.rgb += uTraceTint * envelope * (ring * (0.48 + traces * 0.52) + halo * 0.12 + centerLight * 0.72);
    `);
  };
  return {material, uniforms};
}
