import { useState, useRef, useEffect } from 'react';

const STEP_SHADERS = [
`precision mediump float;
uniform vec2 res;
void main(){
  vec2 uv=gl_FragCoord.xy/res;
  gl_FragColor=vec4(uv.x,uv.y,0.4,1.0);
}`,
`precision mediump float;
uniform vec2 res;
uniform float t;
void main(){
  vec2 uv=gl_FragCoord.xy/res;
  float v=sin(uv.x*18.0)*0.5+0.5;
  gl_FragColor=vec4(v*0.9,v*0.7,v*0.45,1.0);
}`,
`precision mediump float;
uniform vec2 res;
uniform float t;
float fbm(vec2 p){
  float v=sin(p.x*2.3+t)*sin(p.y*1.7+t*0.7);
  v+=sin(p.x*4.6+p.y*2.3+t*1.3)*0.5;
  v+=sin((p.x+p.y)*9.2+t*0.5)*0.25;
  v+=sin(p.x*8.9-p.y*3.4+t*0.8)*0.125;
  return v/1.875;
}
void main(){
  vec2 uv=gl_FragCoord.xy/res*3.5;
  float v=fbm(uv)*0.5+0.5;
  gl_FragColor=vec4(v*0.9,v*0.72,v*0.44,1.0);
}`,
`precision mediump float;
uniform vec2 res;
uniform float t;
float fbm(vec2 p){
  float v=sin(p.x*2.3+t)*sin(p.y*1.7+t*0.7);
  v+=sin(p.x*4.6+p.y*2.3+t*1.3)*0.5;
  v+=sin((p.x+p.y)*9.2+t*0.5)*0.25;
  v+=sin(p.x*8.9-p.y*3.4+t*0.8)*0.125;
  return v/1.875;
}
void main(){
  vec2 uv=gl_FragCoord.xy/res*3.0;
  float q=fbm(uv);
  float v=(fbm(uv+q+1.7)+1.0)*0.5;
  vec3 col=mix(vec3(0.06,0.04,0.02),vec3(0.9,0.72,0.44),v);
  gl_FragColor=vec4(col,1.0);
}`
];

const STEP_INFO = [
  { label:"01 / UV", desc:"every pixel receives its screen position as a 2D coordinate — <code>uv.x</code> runs left to right, <code>uv.y</code> bottom to top. that is all it knows. from here, everything is math." },
  { label:"02 / sine", desc:"run <code>sin(uv.x * 18.0)</code> across the x axis. one sine wave, mapped to brightness. this is the simplest possible shader: one function, one output." },
  { label:"03 / FBM", desc:"layer four sine waves at different frequencies and speeds — fractional brownian motion. each layer is half the amplitude of the previous. complexity from repetition." },
  { label:"04 / warp", desc:"use the FBM value to offset the coordinates before sampling FBM again. the field warps itself. this is <strong>domain warping</strong> — the core of warpfbm." }
];

export function ShaderSteps() {
  const [stepIdx, setStepIdx] = useState(0);
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return;

    const vs = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vs, `attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}`);
    gl.compileShader(vs);
    
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);

    const progs = STEP_SHADERS.map(src => {
      const fs = gl.createShader(gl.FRAGMENT_SHADER);
      gl.shaderSource(fs, src);
      gl.compileShader(fs);
      const prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      const a = gl.getAttribLocation(prog, 'a');
      return { prog, a };
    });

    let st = 0;
    
    const loop = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = canvas.offsetWidth;
      const h = 260; // Hardcode base height to prevent dpr multiplication loop
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
         canvas.width = w * dpr;
         canvas.height = h * dpr;
      }
      
      gl.viewport(0, 0, canvas.width, canvas.height);
      
      // Because stepIdx is trapped in closure if we don't handle it carefully,
      // it's best to read the latest from data attribute on canvas or ref, 
      // but wait, we need to pick the prog. 
      // We can use a ref for the idx to avoid constant re-compilations of the loop.
      const currentIdx = parseInt(canvas.dataset.idx || '0', 10);
      const { prog, a } = progs[currentIdx];
      
      gl.useProgram(prog);
      gl.enableVertexAttribArray(a);
      gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      
      const rLoc = gl.getUniformLocation(prog, 'res');
      const tLoc = gl.getUniformLocation(prog, 't');
      if (rLoc) gl.uniform2f(rLoc, canvas.width, canvas.height);
      if (tLoc) gl.uniform1f(tLoc, st);
      
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      st += 0.008;
      rafRef.current = requestAnimationFrame(loop);
    };
    
    loop();

    return () => {
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div className="steps">
      <div className="step-nav">
        {STEP_INFO.map((s, i) => (
          <button 
            key={i} 
            className={`step-btn ${stepIdx === i ? 'on' : ''}`}
            onClick={() => setStepIdx(i)}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div className="live" style={{ marginTop: 0 }}>
        <canvas ref={canvasRef} data-idx={stepIdx} height="260"></canvas>
        <div className="live-label">{STEP_INFO[stepIdx].label}</div>
      </div>
      <div 
        className="step-desc" 
        dangerouslySetInnerHTML={{ __html: STEP_INFO[stepIdx].desc }} 
      />
    </div>
  );
}
