import React, { useEffect, useRef } from 'react';

interface RefractiveShaderCanvasProps {
  accentRgb: [number, number, number];
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// Bespoke architectural fluted-glass & optical caustic GLSL shader (Zero purple AI gradients)
const FRAGMENT_SHADER = `
  precision mediump float;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform vec3 u_accent;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
    vec2 m = (u_mouse - 0.5) * vec2(u_resolution.x / min(u_resolution.x, u_resolution.y), 1.0);

    // Fluted architectural glass vertical ribs
    float fluteFreq = 38.0;
    float flutePhase = sin(p.x * fluteFreq + sin(u_time * 0.35 + p.y * 2.0) * 0.8);
    vec2 refracted = p + vec2(flutePhase * 0.018, cos(p.x * 14.0 + u_time * 0.25) * 0.012);

    // Cursor proximity optical lens bend
    float distToMouse = length(refracted - m);
    float lensPull = exp(-distToMouse * 3.4);
    refracted -= normalize(refracted - m + 0.0001) * lensPull * 0.085;

    // Caustic wave interference
    float t = u_time * 0.28;
    float wave1 = sin(refracted.x * 5.2 - refracted.y * 3.4 + t);
    float wave2 = cos(refracted.x * 3.8 + refracted.y * 4.6 - t * 1.15 + noise(refracted * 3.2) * 2.2);
    float caustic = pow(max(0.0, 1.0 - abs(wave1 + wave2 * 0.85)), 4.5);

    // Base deep obsidian tone (#08080A)
    vec3 baseObsidian = vec3(0.031, 0.031, 0.039);
    vec3 warmTitanium = vec3(0.14, 0.135, 0.125);

    // Subtle fluted specular sheen
    float ribHighlight = smoothstep(0.75, 1.0, flutePhase) * 0.045;

    vec3 col = baseObsidian;
    col += warmTitanium * (noise(refracted * 2.4 + t * 0.2) * 0.28 + ribHighlight);
    col += u_accent * caustic * (0.26 + lensPull * 0.52);
    col += vec3(0.96, 0.93, 0.88) * pow(caustic, 2.4) * 0.18;

    // Cursor caustic halo
    col += u_accent * exp(-distToMouse * 5.5) * 0.16;

    // Vignette framing
    float vig = smoothstep(1.35, 0.25, length(uv - 0.5));
    col *= mix(0.55, 1.0, vig);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export const RefractiveShaderCanvas: React.FC<RefractiveShaderCanvasProps> = ({ accentRgb }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetAccentRef = useRef<[number, number, number]>(accentRgb);
  const currentAccentRef = useRef<[number, number, number]>([...accentRgb]);

  useEffect(() => {
    targetAccentRef.current = accentRgb;
  }, [accentRgb]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
    let rafId = 0;

    let mouseX = 0.65;
    let mouseY = 0.52;
    let smoothX = 0.65;
    let smoothY = 0.52;

    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      mouseX = (e.clientX - rect.left) / rect.width;
      mouseY = 1.0 - (e.clientY - rect.top) / rect.height;
    };
    window.addEventListener('mousemove', onPointerMove, { passive: true });

    // Graceful Canvas 2D fallback if WebGL is disabled
    if (!gl) {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const start = performance.now();
      const drawFallback = (now: number) => {
        const w = (canvas.width = canvas.clientWidth);
        const h = (canvas.height = canvas.clientHeight);
        const t = (now - start) * 0.001;
        smoothX += (mouseX - smoothX) * 0.08;
        smoothY += (1 - mouseY - smoothY) * 0.08;

        ctx.fillStyle = '#08080A';
        ctx.fillRect(0, 0, w, h);

        const [r, g, b] = targetAccentRef.current.map((v) => Math.round(v * 255));
        const grad = ctx.createRadialGradient(
          w * smoothX,
          h * smoothY,
          10,
          w * smoothX,
          h * smoothY,
          Math.max(w, h) * 0.52
        );
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.22)`);
        grad.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, 0.05)`);
        grad.addColorStop(1, 'rgba(8, 8, 10, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Fluted vertical lines
        ctx.strokeStyle = 'rgba(244, 240, 232, 0.035)';
        const step = 24;
        for (let x = 0; x < w; x += step) {
          const offset = Math.sin(t + x * 0.02) * 3;
          ctx.beginPath();
          ctx.moveTo(x + offset, 0);
          ctx.lineTo(x - offset, h);
          ctx.stroke();
        }
        rafId = requestAnimationFrame(drawFallback);
      };
      rafId = requestAnimationFrame(drawFallback);
      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('mousemove', onPointerMove);
      };
    }

    const compile = (type: number, src: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, 'u_resolution');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const mouseLoc = gl.getUniformLocation(program, 'u_mouse');
    const accentLoc = gl.getUniformLocation(program, 'u_accent');

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.floor(canvas.clientWidth * dpr);
      const height = Math.floor(canvas.clientHeight * dpr);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };
    resize();
    window.addEventListener('resize', resize);

    const startTime = performance.now();
    const render = (now: number) => {
      resize();
      const elapsed = (now - startTime) * 0.001;
      smoothX += (mouseX - smoothX) * 0.06;
      smoothY += (mouseY - smoothY) * 0.06;

      // Smoothly interpolate accent RGB when user switches industry archetype
      const cur = currentAccentRef.current;
      const tgt = targetAccentRef.current;
      cur[0] += (tgt[0] - cur[0]) * 0.08;
      cur[1] += (tgt[1] - cur[1]) * 0.08;
      cur[2] += (tgt[2] - cur[2]) * 0.08;

      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform2f(mouseLoc, smoothX, smoothY);
      gl.uniform3f(accentLoc, cur[0], cur[1], cur[2]);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        display: 'block',
        pointerEvents: 'none',
      }}
    />
  );
};

