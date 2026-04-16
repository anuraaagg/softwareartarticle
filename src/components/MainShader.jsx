import { useState, useRef, useEffect } from 'react';

const MAIN_FRAG = `
precision mediump float;
uniform vec2 res;
uniform float t;
uniform vec2 mouse;
uniform float sc;
uniform float wa;
uniform int pal;

float fbm(vec2 p){
  float v=sin(p.x*2.3+t)*sin(p.y*1.7+t*0.7);
  v+=sin(p.x*4.6+p.y*2.3+t*1.3)*0.5;
  v+=sin((p.x+p.y)*9.2+t*0.5)*0.25;
  v+=sin(p.x*8.9-p.y*3.4+t*0.8)*0.125;
  return v/1.875;
}

void main(){
  vec2 uv=(gl_FragCoord.xy/res)*sc;
  vec2 m=mouse*sc;
  float dist=length(uv-m);
  float attract=wa*exp(-dist*dist*0.4);
  float q=fbm(uv)+attract;
  float r=fbm(uv+vec2(q,q)*0.9+1.7);
  float v=(r+1.0)*0.5;
  vec3 col;
  if(pal==0) col=mix(vec3(0.05,0.03,0.01),vec3(0.95,0.74,0.42),v);
  else if(pal==1) col=mix(vec3(0.01,0.06,0.02),vec3(0.38,0.92,0.42),v);
  else col=mix(vec3(0.01,0.03,0.10),vec3(0.32,0.62,0.98),v);
  gl_FragColor=vec4(col,1.0);
}`;

export function MainShader() {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  const [sc, setSc] = useState(3.0);
  const [sp, setSp] = useState(0.4);
  const [wa, setWa] = useState(1.0);
  const [pal, setPal] = useState(0);

  // Mouse tracking
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const scRef = useRef(sc);
  const spRef = useRef(sp);
  const waRef = useRef(wa);
  const palRef = useRef(pal);

  useEffect(() => { scRef.current = sc; }, [sc]);
  useEffect(() => { spRef.current = sp; }, [sp]);
  useEffect(() => { waRef.current = wa; }, [wa]);
  useEffect(() => { palRef.current = pal; }, [pal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return;

    const vs = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vs, `attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}`);
    gl.compileShader(vs);

    const fs = gl.createShader(gl.FRAGMENT_SHADER);
    gl.shaderSource(fs, MAIN_FRAG);
    gl.compileShader(fs);

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);

    const a = gl.getAttribLocation(prog, 'a');
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);

    const updateMouse = (e, isTouch = false) => {
      const r = canvas.getBoundingClientRect();
      const clientX = isTouch ? e.touches[0].clientX : e.clientX;
      const clientY = isTouch ? e.touches[0].clientY : e.clientY;
      mouseRef.current.x = (clientX - r.left) / r.width;
      mouseRef.current.y = 1.0 - ((clientY - r.top) / r.height);
    };

    const handleMouseMove = (e) => updateMouse(e, false);
    const handleTouchMove = (e) => {
      e.preventDefault();
      updateMouse(e, true);
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('touchmove', handleTouchMove, { passive: false });

    let mt = 0;
    const loop = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = canvas.offsetWidth;
      const h = 320; // Hardcode base height to prevent dpr multiplication loop
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
         canvas.width = w * dpr;
         canvas.height = h * dpr;
      }

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(prog);

      gl.enableVertexAttribArray(a);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);

      const locs = {
        res: gl.getUniformLocation(prog, 'res'),
        t: gl.getUniformLocation(prog, 't'),
        mouse: gl.getUniformLocation(prog, 'mouse'),
        sc: gl.getUniformLocation(prog, 'sc'),
        wa: gl.getUniformLocation(prog, 'wa'),
        pal: gl.getUniformLocation(prog, 'pal')
      };

      if (locs.res) gl.uniform2f(locs.res, canvas.width, canvas.height);
      if (locs.t) gl.uniform1f(locs.t, mt);
      if (locs.mouse) gl.uniform2f(locs.mouse, mouseRef.current.x, mouseRef.current.y);
      if (locs.sc) gl.uniform1f(locs.sc, scRef.current);
      if (locs.wa) gl.uniform1f(locs.wa, waRef.current);
      if (locs.pal) gl.uniform1i(locs.pal, palRef.current);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      mt += spRef.current * 0.012;
      rafRef.current = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(rafRef.current);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  const palettes = ['warm', 'green', 'blue'];

  return (
    <>
      <div className="live">
        <canvas ref={canvasRef} height="320"></canvas>
        <div className="live-label">warpfbm — move cursor to warp</div>
      </div>
      <div className="ctl-row">
        <div className="ctl">
          <label>scale <span>{sc.toFixed(2)}</span></label>
          <input type="range" min="1" max="8" step="0.25" value={sc} onChange={(e) => setSc(Number(e.target.value))} />
        </div>
        <div className="ctl">
          <label>speed <span>{sp.toFixed(2)}</span></label>
          <input type="range" min="0.05" max="1.5" step="0.05" value={sp} onChange={(e) => setSp(Number(e.target.value))} />
        </div>
        <div className="ctl">
          <label>warp amt <span>{wa.toFixed(1)}</span></label>
          <input type="range" min="0" max="3" step="0.1" value={wa} onChange={(e) => setWa(Number(e.target.value))} />
        </div>
        <div className="ctl">
          <label>palette <span>{palettes[pal]}</span></label>
          <input type="range" min="0" max="2" step="1" value={pal} onChange={(e) => setPal(Number(e.target.value))} />
        </div>
      </div>
    </>
  );
}
