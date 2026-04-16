import { useState } from 'react';

export function Venn1() {
  const [hovered, setHovered] = useState(null);

  const tips = {
    r1: "design: product, interaction, visual craft. how things feel and behave. i do this every day at cred.",
    r2: "code: logic, systems, algorithms. my shaders, my iOS apps, my github repos.",
    r3: "art: expression without a brief. making something to see what happens. no metric, no user.",
    rc: "software art: all three at once. code that expresses something. design with no client. art that runs and sometimes fails.",
    default: "hover a circle"
  };

  const getTip = () => tips[hovered] || tips.default;

  return (
    <div className="venn-wrap">
      <svg viewBox="0 0 460 240">
        <ellipse className={`vring ${hovered === 'r1' ? 'lit' : ''}`} cx="175" cy="124" rx="126" ry="98" fill="#c49010" 
          onMouseEnter={() => setHovered('r1')} onMouseLeave={() => setHovered(null)} />
        <ellipse className={`vring ${hovered === 'r2' ? 'lit' : ''}`} cx="285" cy="124" rx="126" ry="98" fill="#186060" 
          onMouseEnter={() => setHovered('r2')} onMouseLeave={() => setHovered(null)} />
        <ellipse className={`vring ${hovered === 'r3' ? 'lit' : ''}`} cx="230" cy="97" rx="102" ry="83" fill="#6030a0" 
          onMouseEnter={() => setHovered('r3')} onMouseLeave={() => setHovered(null)} />
        <g className={`vcenter ${hovered === 'rc' ? 'lit' : ''}`} onMouseEnter={() => setHovered('rc')} onMouseLeave={() => setHovered(null)}>
          <ellipse cx="230" cy="113" rx="43" ry="33" fill="#1a1510" />
        </g>
        <text x="80" y="204" fontFamily="'EB Garamond',Georgia,serif" fontSize="16" fill="#7a6010" fontWeight="600" pointerEvents="none">design</text>
        <text x="334" y="204" fontFamily="'EB Garamond',Georgia,serif" fontSize="16" fill="#186060" fontWeight="600" pointerEvents="none">code</text>
        <text x="199" y="27" fontFamily="'EB Garamond',Georgia,serif" fontSize="16" fill="#6030a0" fontWeight="600" pointerEvents="none">art</text>
        <text x="230" y="109" textAnchor="middle" fontFamily="'EB Garamond',Georgia,serif" fontSize="12" fill="#f6f3ed" fontWeight="600" pointerEvents="none">software</text>
        <text x="230" y="124" textAnchor="middle" fontFamily="'EB Garamond',Georgia,serif" fontSize="12" fill="#f6f3ed" fontWeight="600" pointerEvents="none">art</text>
      </svg>
      <div className="vtip">{getTip()}</div>
    </div>
  );
}

export function Venn2() {
  const [hovered, setHovered] = useState(null);

  const tips = {
    rh: "human side: what to make, why it matters, what feels right. taste is not computable.",
    ra: "AI side: code from a description. 50 variations in seconds. no ego about which one survives.",
    rw: "where the work happens. the prompt as brief. the output as handoff. the redirect as design direction.",
    default: "hover to explore each side"
  };

  const getTip = () => tips[hovered] || tips.default;

  return (
    <div className="venn-wrap">
      <svg viewBox="0 0 460 210">
        <ellipse className={`vring ${hovered === 'rh' ? 'lit' : ''}`} cx="175" cy="113" rx="118" ry="86" fill="#186080" 
          onMouseEnter={() => setHovered('rh')} onMouseLeave={() => setHovered(null)} />
        <ellipse className={`vring ${hovered === 'ra' ? 'lit' : ''}`} cx="285" cy="113" rx="118" ry="86" fill="#903020" 
          onMouseEnter={() => setHovered('ra')} onMouseLeave={() => setHovered(null)} />
        <g className={`vcenter ${hovered === 'rw' ? 'lit' : ''}`} onMouseEnter={() => setHovered('rw')} onMouseLeave={() => setHovered(null)}>
          <ellipse cx="230" cy="113" rx="39" ry="57" fill="#1a1510" />
        </g>
        <text x="60" y="48" fontFamily="'EB Garamond',Georgia,serif" fontSize="16" fill="#186080" fontWeight="600" pointerEvents="none">human</text>
        <text x="57" y="65" fontFamily="'JetBrains Mono',monospace" fontSize="11" fill="#8a7a60" pointerEvents="none">intent, taste</text>
        <text x="314" y="48" fontFamily="'EB Garamond',Georgia,serif" fontSize="16" fill="#903020" fontWeight="600" pointerEvents="none">AI</text>
        <text x="300" y="65" fontFamily="'JetBrains Mono',monospace" fontSize="11" fill="#8a7a60" pointerEvents="none">speed, code</text>
        <text x="230" y="108" textAnchor="middle" fontFamily="'EB Garamond',Georgia,serif" fontSize="12" fill="#f6f3ed" fontWeight="600" pointerEvents="none">the</text>
        <text x="230" y="124" textAnchor="middle" fontFamily="'EB Garamond',Georgia,serif" fontSize="12" fill="#f6f3ed" fontWeight="600" pointerEvents="none">work</text>
      </svg>
      <div className="vtip">{getTip()}</div>
    </div>
  );
}

export function Venn3() {
  const [hovered, setHovered] = useState(null);

  const tips = {
    w1: "metal shaders: generative visuals on GPU. warpfbm, ripplesdf, slowripple. the closest thing i make to pure software art right now.",
    w2: "iOS craft: interaction as material. spring physics, haptics, render loops. where software art meets a product that ships.",
    w3: "retro OS: beos, nextstep, irix. interfaces that had a point of view. software as a designed object with personality.",
    w4: "generative ambient: the same sine wave logic that warps a shader also warps a tone. sound and vision from the same place.",
    default: "hover each circle"
  };

  const getTip = () => tips[hovered] || tips.default;

  return (
    <div className="wv-wrap">
      <svg viewBox="0 0 540 285">
        <ellipse className={`wring ${hovered === 'w1' ? 'lit' : ''}`} cx="193" cy="146" rx="124" ry="92" fill="#c49010" 
          onMouseEnter={() => setHovered('w1')} onMouseLeave={() => setHovered(null)} />
        <ellipse className={`wring ${hovered === 'w2' ? 'lit' : ''}`} cx="343" cy="146" rx="124" ry="92" fill="#186080" 
          onMouseEnter={() => setHovered('w2')} onMouseLeave={() => setHovered(null)} />
        <ellipse className={`wring ${hovered === 'w3' ? 'lit' : ''}`} cx="193" cy="162" rx="102" ry="84" fill="#6030a0" 
          onMouseEnter={() => setHovered('w3')} onMouseLeave={() => setHovered(null)} />
        <ellipse className={`wring ${hovered === 'w4' ? 'lit' : ''}`} cx="343" cy="162" rx="102" ry="84" fill="#186040" 
          onMouseEnter={() => setHovered('w4')} onMouseLeave={() => setHovered(null)} />
        <ellipse cx="268" cy="153" rx="46" ry="35" fill="#1a1510" opacity=".9" pointerEvents="none" />
        <text x="268" y="149" textAnchor="middle" fontFamily="'EB Garamond',Georgia,serif" fontSize="12" fill="#f6f3ed" fontWeight="600" pointerEvents="none">software</text>
        <text x="268" y="165" textAnchor="middle" fontFamily="'EB Garamond',Georgia,serif" fontSize="12" fill="#f6f3ed" fontWeight="600" pointerEvents="none">art</text>
        <text x="62" y="256" fontFamily="'EB Garamond',Georgia,serif" fontSize="14" fill="#a08018" fontWeight="600" pointerEvents="none">metal shaders</text>
        <text x="356" y="256" fontFamily="'EB Garamond',Georgia,serif" fontSize="14" fill="#186080" fontWeight="600" pointerEvents="none">iOS craft</text>
        <text x="30" y="106" fontFamily="'EB Garamond',Georgia,serif" fontSize="14" fill="#6030a0" fontWeight="600" pointerEvents="none">retro OS</text>
        <text x="390" y="106" fontFamily="'EB Garamond',Georgia,serif" fontSize="14" fill="#186040" fontWeight="600" pointerEvents="none">generative</text>
        <text x="390" y="124" fontFamily="'EB Garamond',Georgia,serif" fontSize="14" fill="#186040" fontWeight="600" pointerEvents="none">ambient</text>
      </svg>
      <div className="vtip" style={{maxWidth: 520, width: '100%'}}>{getTip()}</div>
    </div>
  );
}
