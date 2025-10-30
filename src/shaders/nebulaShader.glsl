// nebulaShader.glsl
precision mediump float;

uniform float uTime;
uniform vec2 uResolution;

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  vec2 center = uv - 0.5;

  float r = length(center) * 2.0;
  float angle = atan(center.y, center.x);
  float glow = 0.3 + 0.2 * sin(angle * 5.0 + uTime * 0.2);

  vec3 color = mix(
    vec3(0.0, 0.2, 0.4),    // deep space blue
    vec3(0.4, 0.0, 0.6),    // purple
    glow
  );

  color = mix(color, vec3(0.0, 0.9, 1.0), r * 0.8); // cyan outer glow

  gl_FragColor = vec4(color, 1.0);
}
