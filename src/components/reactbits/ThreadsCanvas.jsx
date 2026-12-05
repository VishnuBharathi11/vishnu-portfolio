import { useEffect, useRef } from "react";
import { Renderer, Program, Mesh, Triangle, Vec2 } from "ogl";

const vertex = `
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const fragment = `
  precision highp float;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  varying vec2 vUv;

  void main() {
    vec2 uv = gl_FragCoord.xy / uResolution.xy;
    float aspect = uResolution.x / uResolution.y;
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 m = (uMouse - 0.5) * vec2(aspect, 1.0);

    float dist = length(p - m);
    float mousePull = exp(-dist * 3.2) * 0.14;

    // Base Alabaster (#F8FAFC)
    vec3 bg = vec3(0.973, 0.980, 0.988);
    vec3 cobalt = vec3(0.145, 0.388, 0.922);
    vec3 slate = vec3(0.796, 0.835, 0.882);

    float lineAcc = 0.0;
    for (float i = 0.0; i < 7.0; i++) {
      float offset = (i - 3.0) * 0.11;
      float wave = sin(p.x * 3.2 + uTime * 0.65 + i * 0.8) * 0.075
                 + cos(p.x * 1.8 - uTime * 0.4 + i) * 0.045
                 + mousePull * sin(p.x * 6.0 + uTime);
      float d = abs(p.y - offset - wave);
      float thickness = 0.0022;
      lineAcc += smoothstep(thickness, 0.0, d) * (0.35 + 0.1 * i);
    }

    vec3 threadColor = mix(slate, cobalt, clamp(mousePull * 5.0 + 0.25, 0.0, 1.0));
    vec3 finalColor = mix(bg, threadColor, clamp(lineAcc, 0.0, 0.75));
    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

export default function ThreadsCanvas() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderer = new Renderer({ dpr: Math.min(window.devicePixelRatio, 2), alpha: true });
    const gl = renderer.gl;
    container.appendChild(gl.canvas);

    const geometry = new Triangle(gl);
    const mouse = new Vec2(0.5, 0.5);
    const targetMouse = new Vec2(0.5, 0.5);

    const program = new Program(gl, {
      vertex,
      fragment,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: new Vec2(container.clientWidth, container.clientHeight) },
        uMouse: { value: mouse },
      },
    });

    const mesh = new Mesh(gl, { geometry, program });

    const handleResize = () => {
      if (!container) return;
      renderer.setSize(container.clientWidth, container.clientHeight);
      program.uniforms.uResolution.value.set(container.clientWidth, container.clientHeight);
    };

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      targetMouse.set(
        (e.clientX - rect.left) / rect.width,
        1.0 - (e.clientY - rect.top) / rect.height
      );
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    handleResize();

    let animId;
    const update = (t) => {
      animId = requestAnimationFrame(update);
      mouse.x += (targetMouse.x - mouse.x) * 0.06;
      mouse.y += (targetMouse.y - mouse.y) * 0.06;
      program.uniforms.uTime.value = t * 0.001;
      renderer.render({ scene: mesh });
    };
    animId = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      if (gl.canvas.parentNode === container) {
        container.removeChild(gl.canvas);
      }
    };
  }, []);

  return <div ref={containerRef} className="pointer-events-none absolute inset-0 z-0" />;
}