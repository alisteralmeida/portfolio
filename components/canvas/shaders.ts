/**
 * GLSL for the Signal Field — an instanced point grid displaced into
 * flowing waves with a rising "growth ridge", charged by scroll and
 * disturbed by the cursor. One draw call.
 */

export const signalVertex = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;   // 0..1 hero scroll progress — charges the field
  uniform vec2  uMouse;    // cursor projected onto the field plane
  uniform float uSize;
  attribute float aRand;   // per-point variation
  varying float vHeight;
  varying float vDepth;
  varying float vGlow;

  void main() {
    vec3 pos = position;
    float t = uTime * 0.55;

    // Layered travelling waves — "data in motion".
    float amp = 0.45 + uScroll * 0.9;
    float w = 0.0;
    w += sin(pos.x * 1.9 + t)               * 0.22;
    w += sin(pos.z * 2.6 - t * 0.7)         * 0.16;
    w += sin((pos.x + pos.z) * 1.3 + t * 1.4) * 0.12;
    w += sin(pos.x * 4.7 - t * 0.3) * sin(pos.z * 3.9 + t * 0.5) * 0.08;
    pos.y += w * amp;

    // Rising growth curve: the field climbs toward +x.
    pos.y += smoothstep(-3.0, 3.0, pos.x) * (0.5 + uScroll * 0.6);

    // Cursor: a magnetic swell with a tight falloff.
    float d = distance(pos.xz, uMouse);
    float push = exp(-d * d * 1.4);
    pos.y += push * 0.35;
    vGlow = push;

    vHeight = pos.y;
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
    // uSize carries devicePixelRatio; ~4px near, ~1.5px far.
    gl_PointSize = uSize * (0.8 + 0.7 * aRand + push * 1.5) * (16.0 / vDepth);
  }
`;

export const signalFragment = /* glsl */ `
  precision highp float;
  uniform vec3 uColorA;  // accent gold
  uniform vec3 uColorB;  // deep gold
  varying float vHeight;
  varying float vDepth;
  varying float vGlow;

  void main() {
    // Round sprite with soft edge.
    float r = length(gl_PointCoord - 0.5);
    float alpha = smoothstep(0.5, 0.12, r);
    if (alpha < 0.01) discard;

    // Higher points burn brighter gold; depth fades into the dark.
    vec3 col = mix(uColorB, uColorA, smoothstep(-0.4, 1.4, vHeight));
    col += vGlow * 0.4;
    float fog = smoothstep(12.0, 4.0, vDepth);
    gl_FragColor = vec4(col, alpha * (0.08 + 0.5 * fog));
  }
`;
