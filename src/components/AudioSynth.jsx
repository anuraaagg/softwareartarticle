import { useState, useRef, useEffect } from 'react';

export function AudioSynth() {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  
  const [svH, setSvH] = useState(3);
  const [svF, setSvF] = useState(180);
  const [svD, setSvD] = useState(0.3);
  const [svPlaying, setSvPlaying] = useState(false);
  
  const audioCtxRef = useRef(null);
  const oscsRef = useRef([]);
  const svHRef = useRef(svH);
  const svDRef = useRef(svD);
  const svtRef = useRef(0);

  useEffect(() => { svHRef.current = svH; }, [svH]);
  useEffect(() => { svDRef.current = svD; }, [svD]);

  const drawSV = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const svc = canvas.getContext('2d');
    if (!svc) return;

    canvas.width = canvas.offsetWidth;
    // ensure height from style/prop matches
    canvas.height = 140; 
    const W = canvas.width, H = canvas.height;
    
    svc.fillStyle = '#080604'; 
    svc.fillRect(0, 0, W, H);
    
    // center line
    svc.strokeStyle = 'rgba(200,160,60,0.1)'; 
    svc.lineWidth = 1;
    svc.beginPath(); 
    svc.moveTo(0, H/2); 
    svc.lineTo(W, H/2); 
    svc.stroke();
    
    const hCount = svHRef.current;
    const detuneSpread = svDRef.current;
    const t = svtRef.current;

    // draw each harmonic faintly
    for (let h = hCount; h >= 1; h--) {
      const amp = 1 / h;
      const alpha = 0.12 + (h === 1 ? 0.3 : 0);
      svc.strokeStyle = `rgba(200,160,60,${alpha})`; 
      svc.lineWidth = 1;
      svc.beginPath();
      
      for (let px = 0; px < W; px++) {
        const x = px / W;
        const detuneShift = (h - 1) * detuneSpread * 0.4;
        const y = amp * Math.sin(2 * Math.PI * x * 5 + t * h * 0.9 + detuneShift * x * 4);
        const py = H / 2 + y * (H * 0.34);
        px === 0 ? svc.moveTo(px, py) : svc.lineTo(px, py);
      }
      svc.stroke();
    }
    
    // draw composite
    svc.strokeStyle = '#d4a840'; 
    svc.lineWidth = 2;
    svc.beginPath();
    for (let px = 0; px < W; px++) {
      const x = px / W;
      let y = 0;
      for (let h = 1; h <= hCount; h++) {
        const detuneShift = (h - 1) * detuneSpread * 0.4;
        y += (1/h) * Math.sin(2 * Math.PI * x * 5 + t * h * 0.9 + detuneShift * x * 4);
      }
      y /= (hCount * 0.85);
      const py = H / 2 + y * (H * 0.34);
      px === 0 ? svc.moveTo(px, py) : svc.lineTo(px, py);
    }
    svc.stroke();
    
    svtRef.current += 0.022;
    rafRef.current = requestAnimationFrame(drawSV);
  };

  useEffect(() => {
    rafRef.current = requestAnimationFrame(drawSV);
    return () => {
      cancelAnimationFrame(rafRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        oscsRef.current.forEach(({ o }) => {
          try { o.stop(); } catch(e) {}
        });
        audioCtxRef.current.close();
      }
    };
  }, []);

  const rebuildOscs = () => {
    oscsRef.current.forEach(({ o }) => { try { o.stop(); } catch(e) {} });
    oscsRef.current = [];
    if (!svPlaying || !audioCtxRef.current) return;
    
    const master = audioCtxRef.current.createGain(); 
    master.gain.value = 0.07; 
    master.connect(audioCtxRef.current.destination);
    
    for (let h = 1; h <= svH; h++) {
      const o = audioCtxRef.current.createOscillator();
      const g = audioCtxRef.current.createGain(); 
      g.gain.value = (1/h) * 0.9;
      o.type = 'sine';
      o.frequency.value = svF * h * (1 + (h-1) * svD * 0.018);
      o.connect(g); 
      g.connect(master); 
      o.start();
      oscsRef.current.push({ o });
    }
  };

  useEffect(() => {
    rebuildOscs();
  }, [svH, svF, svD, svPlaying]);

  const togglePlay = () => {
    if (svPlaying) {
      setSvPlaying(false);
    } else {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }
      setSvPlaying(true);
    }
  };

  return (
    <div className="sv-wrap">
      <canvas ref={canvasRef} className="sv" height="140"></canvas>
      <div className="sv-ctrls">
        <button 
          className={`sv-btn ${svPlaying ? 'on' : ''}`} 
          onClick={togglePlay}
        >
          {svPlaying ? 'stop' : 'play'}
        </button>
        <div className="ctl" style={{flex: 1}}>
          <label>harmonics <span>{svH}</span></label>
          <input type="range" min="1" max="8" step="1" value={svH} onChange={(e) => setSvH(Number(e.target.value))} />
        </div>
        <div className="ctl" style={{flex: 1}}>
          <label>base tone <span>{svF} hz</span></label>
          <input type="range" min="60" max="500" step="5" value={svF} onChange={(e) => setSvF(Number(e.target.value))} />
        </div>
        <div className="ctl" style={{flex: 1}}>
          <label>spread <span>{svD.toFixed(2)}</span></label>
          <input type="range" min="0" max="1" step="0.05" value={svD} onChange={(e) => setSvD(Number(e.target.value))} />
        </div>
      </div>
    </div>
  );
}
