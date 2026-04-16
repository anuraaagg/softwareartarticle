import { useState, useEffect } from 'react';

const authSteps = [
  {r:[0,15],s:"a human writes every line. the code is a direct expression of hand and intent.",n:"like a painter holding the brush"},
  {r:[16,35],s:"a human writes the rules. a system generates the output. whose work is it?",n:"vera molnar, 1960s plotter drawings"},
  {r:[36,50],s:"the artist writes the seed. the algorithm explores the space. something in between.",n:"generative art territory"},
  {r:[51,70],s:"AI writes the code from a description. the human authors the intent and direction.",n:"my current workflow with cursor and claude"},
  {r:[71,85],s:"the AI improvises freely. the human curates, redirects, selects. director, not maker.",n:"where it gets genuinely strange"},
  {r:[86,100],s:"fully autonomous generation. the author is the model, its training data, the internet.",n:"software art's oldest question, amplified"}
];

export function AuthorshipSlider() {
  const [val, setVal] = useState(20);
  const [currentStep, setCurrentStep] = useState(authSteps[1]);

  useEffect(() => {
    const s = authSteps.find(x => val >= x.r[0] && val <= x.r[1]);
    if (s) setCurrentStep(s);
  }, [val]);

  return (
    <div className="spec">
      <div className="spec-ends">
        <span>pure human</span>
        <span>pure machine</span>
      </div>
      <input 
        type="range" 
        min="0" 
        max="100" 
        value={val} 
        onChange={(e) => setVal(Number(e.target.value))} 
        style={{width: '100%', marginTop: '.3rem', accentColor: 'var(--ink)', cursor: 'pointer'}}
      />
      <div className="spec-out">{currentStep.s}</div>
      <div className="spec-sub">{currentStep.n}</div>
    </div>
  );
}
