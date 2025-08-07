import { useEffect, useRef, useCallback, useMemo } from "react";
import { Renderer, Program, Mesh, Triangle, Color } from "ogl";

const vertexShader = `
attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const fragmentShader = `
precision highp float;

uniform float iTime;
uniform vec3 iResolution;
uniform vec3 uColor;
uniform float uAmplitude;
uniform float uDistance;
uniform vec2 uMouse;

#define PI 3.1415926538

const int u_line_count = 28;
const float u_line_width = 6.0;
const float u_line_blur = 8.0;

float Perlin2D(vec2 P) {
    vec2 Pi = floor(P);
    vec4 Pf_Pfmin1 = P.xyxy - vec4(Pi, Pi + 1.0);
    vec4 Pt = vec4(Pi.xy, Pi.xy + 1.0);
    Pt = Pt - floor(Pt * (1.0 / 71.0)) * 71.0;
    Pt += vec2(26.0, 161.0).xyxy;
    Pt *= Pt;
    Pt = Pt.xzxz * Pt.yyww;
    vec4 hash_x = fract(Pt * (1.0 / 951.135664));
    vec4 hash_y = fract(Pt * (1.0 / 642.949883));
    vec4 grad_x = hash_x - 0.49999;
    vec4 grad_y = hash_y - 0.49999;
    vec4 grad_results = inversesqrt(grad_x * grad_x + grad_y * grad_y)
        * (grad_x * Pf_Pfmin1.xzxz + grad_y * Pf_Pfmin1.yyww);
    grad_results *= 1.4142135623730950;
    vec2 blend = Pf_Pfmin1.xy * Pf_Pfmin1.xy * Pf_Pfmin1.xy
               * (Pf_Pfmin1.xy * (Pf_Pfmin1.xy * 6.0 - 15.0) + 10.0);
    vec4 blend2 = vec4(blend, vec2(1.0 - blend));
    return dot(grad_results, blend2.zxzx * blend2.wwyy);
}

float pixel(float count, vec2 resolution) {
    return (1.0 / max(resolution.x, resolution.y)) * count;
}

float lineFn(vec2 st, float width, float perc, float offset, vec2 mouse, float time, float amplitude, float distance) {
    float split_offset = (perc * 0.35);
    float split_point = 0.12 + split_offset;

    float amplitude_normal = smoothstep(split_point, 0.65, st.x);
    float amplitude_strength = 0.6;
    float finalAmplitude = amplitude_normal * amplitude_strength
                           * amplitude * (1.0 + (mouse.y - 0.5) * 0.3);

    float time_scaled = time / 12.0 + (mouse.x - 0.5) * 0.8;
    float blur = smoothstep(split_point, split_point + 0.04, st.x) * perc;

    float xnoise = mix(
        Perlin2D(vec2(time_scaled * 0.8, st.x + perc) * 2.2),
        Perlin2D(vec2(time_scaled * 0.6, st.x + time_scaled) * 3.2) / 1.3,
        st.x * 0.4
    );

    float y = 0.5 + (perc - 0.5) * distance + xnoise / 2.2 * finalAmplitude;

    float line_start = smoothstep(
        y + (width / 2.0) + (u_line_blur * pixel(1.0, iResolution.xy) * blur),
        y,
        st.y
    );

    float line_end = smoothstep(
        y,
        y - (width / 2.0) - (u_line_blur * pixel(1.0, iResolution.xy) * blur),
        st.y
    );

    return clamp(
        (line_start - line_end) * (1.0 - smoothstep(0.0, 0.9, pow(perc, 0.4))),
        0.0,
        1.0
    );
}

void mainImage(out vec4 fragColor, in vec2 fragCoord) {
    vec2 uv = fragCoord / iResolution.xy;

    float line_strength = 1.0;
    for (int i = 0; i < u_line_count; i++) {
        float p = float(i) / float(u_line_count);
        line_strength *= (1.0 - lineFn(
            uv,
            u_line_width * pixel(1.0, iResolution.xy) * (1.0 - p * 0.3),
            p,
            (PI * 0.8) * p,
            uMouse,
            iTime,
            uAmplitude,
            uDistance
        ));
    }

    float colorVal = 1.0 - line_strength;
    vec3 finalColor = uColor * colorVal * (0.8 + 0.4 * sin(iTime * 0.5));
    fragColor = vec4(finalColor, colorVal * 0.9);
}

void main() {
    mainImage(gl_FragColor, gl_FragCoord.xy);
}
`;

const Threads = ({
    color = [1, 1, 1],
    amplitude = 1,
    distance = 0,
    enableMouseInteraction = false,
    ...rest
}) => {
    const containerRef = useRef(null);
    const animationFrameId = useRef();
    const rendererRef = useRef(null);
    const lastTime = useRef(0);
    const isVisible = useRef(true);

    // Memoize color to prevent unnecessary updates
    const colorValue = useMemo(() => new Color(...color), [color]);

    // Intersection observer for performance optimization
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                isVisible.current = entry.isIntersecting;
            },
            { threshold: 0.1 }
        );

        if (containerRef.current) {
            observer.observe(containerRef.current);
        }

        return () => observer.disconnect();
    }, []);

    // Throttled resize handler
    const handleResize = useCallback(() => {
        if (!rendererRef.current || !containerRef.current) return;
        
        const { clientWidth, clientHeight } = containerRef.current;
        const renderer = rendererRef.current.renderer;
        const program = rendererRef.current.program;
        
        renderer.setSize(clientWidth, clientHeight);
        program.uniforms.iResolution.value.r = clientWidth;
        program.uniforms.iResolution.value.g = clientHeight;
        program.uniforms.iResolution.value.b = clientWidth / clientHeight;
    }, []);

    useEffect(() => {
        if (!containerRef.current) return;
        const container = containerRef.current;

        const renderer = new Renderer({ 
            alpha: true,
            antialias: false, // Disable for better performance
            powerPreference: "high-performance"
        });
        const gl = renderer.gl;
        gl.clearColor(0, 0, 0, 0);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        container.appendChild(gl.canvas);

        const geometry = new Triangle(gl);
        const program = new Program(gl, {
            vertex: vertexShader,
            fragment: fragmentShader,
            uniforms: {
                iTime: { value: 0 },
                iResolution: {
                    value: new Color(
                        gl.canvas.width,
                        gl.canvas.height,
                        gl.canvas.width / gl.canvas.height
                    ),
                },
                uColor: { value: colorValue },
                uAmplitude: { value: amplitude },
                uDistance: { value: distance },
                uMouse: { value: new Float32Array([0.5, 0.5]) },
            },
        });

        const mesh = new Mesh(gl, { geometry, program });
        
        // Store references for cleanup
        rendererRef.current = { renderer, program, mesh };

        // Throttled resize listener
        let resizeTimeout;
        const throttledResize = () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(handleResize, 100);
        };
        
        window.addEventListener("resize", throttledResize);
        handleResize();

        let currentMouse = [0.5, 0.5];
        let targetMouse = [0.5, 0.5];

        const handleMouseMove = useCallback((e) => {
            const rect = container.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = 1.0 - (e.clientY - rect.top) / rect.height;
            targetMouse = [x, y];
        }, []);

        const handleMouseLeave = useCallback(() => {
            targetMouse = [0.5, 0.5];
        }, []);

        if (enableMouseInteraction) {
            container.addEventListener("mousemove", handleMouseMove, { passive: true });
            container.addEventListener("mouseleave", handleMouseLeave, { passive: true });
        }

        function update(t) {
            // Skip rendering if not visible or if frame rate is too low
            if (!isVisible.current || (t - lastTime.current < 16)) {
                animationFrameId.current = requestAnimationFrame(update);
                return;
            }
            lastTime.current = t;

            if (enableMouseInteraction) {
                const smoothing = 0.08;
                currentMouse[0] += smoothing * (targetMouse[0] - currentMouse[0]);
                currentMouse[1] += smoothing * (targetMouse[1] - currentMouse[1]);
                program.uniforms.uMouse.value[0] = currentMouse[0];
                program.uniforms.uMouse.value[1] = currentMouse[1];
            }
            
            program.uniforms.iTime.value = t * 0.0008; // Slightly slower animation

            renderer.render({ scene: mesh });
            animationFrameId.current = requestAnimationFrame(update);
        }
        animationFrameId.current = requestAnimationFrame(update);

        return () => {
            if (animationFrameId.current) {
                cancelAnimationFrame(animationFrameId.current);
            }
            clearTimeout(resizeTimeout);
            window.removeEventListener("resize", throttledResize);

            if (enableMouseInteraction) {
                container.removeEventListener("mousemove", handleMouseMove);
                container.removeEventListener("mouseleave", handleMouseLeave);
            }
            
            if (container.contains(gl.canvas)) {
                container.removeChild(gl.canvas);
            }
            
            // Properly dispose of WebGL resources
            const ext = gl.getExtension("WEBGL_lose_context");
            if (ext) ext.loseContext();
            
            rendererRef.current = null;
        };
    }, [colorValue, amplitude, distance, enableMouseInteraction, handleResize]);

    return (
        <div 
            ref={containerRef} 
            className="w-full h-full relative" 
            style={{ willChange: "transform" }}
            {...rest} 
        />
    );
};

export default Threads;
