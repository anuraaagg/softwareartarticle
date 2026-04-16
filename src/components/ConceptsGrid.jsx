import { useState } from 'react';

const cItems = [
  {title:"glitch as form",sub:"error is material",body:"when a program fails interestingly, it shows you the seams. rosa menkman called this the aesthetics of failure. jodi built entire websites out of broken browsers. what looks wrong is the material talking."},
  {title:"code as material",sub:"not tool, substance",body:"not code as a tool that produces a thing. code as clay. the loops, the randomness, the logic are the texture of the work itself. you shape the behaviour, not just the output."},
  {title:"who made this",sub:"authorship is strange",body:"if you write a rule that generates 10,000 images, did you make all of them? add AI and the question multiplies. software art has been wrestling with this for 60 years."},
  {title:"behaviour over object",sub:"it runs, it changes",body:"a painting is fixed. software runs. it responds to input, changes over time, fails differently each run. the work is not a static object. it is an ongoing process."}
];

export function ConceptsGrid() {
  const [activeIdx, setActiveIdx] = useState(null);

  const toggle = (idx) => {
    if (activeIdx === idx) {
      setActiveIdx(null);
    } else {
      setActiveIdx(idx);
    }
  };

  return (
    <>
      <div className="cg">
        {cItems.map((c, i) => (
          <div 
            key={i} 
            className={`cc ${activeIdx === i ? 'on' : ''}`}
            onClick={() => toggle(i)}
          >
            <div className="ct">{c.title}</div>
            <div className="cs">{c.sub}</div>
          </div>
        ))}
      </div>
      <div className={`cd ${activeIdx !== null ? 'vis' : ''}`}>
        {activeIdx !== null && (
          <>
            <strong>{cItems[activeIdx].title}</strong><br/><br/>
            {cItems[activeIdx].body}
          </>
        )}
      </div>
    </>
  );
}
