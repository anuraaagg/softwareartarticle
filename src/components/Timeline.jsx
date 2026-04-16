import { useState } from 'react';

const tlItems = [
  {era:"1960s",name:"plotters",body:"vera molnar and manfred mohr program early computers to draw geometric variations. nobody asked them to. they wanted to see what came out."},
  {era:"1970-80s",name:"code art",body:"harold cohen builds AARON, a program that draws original images. the question of authorship surfaces for the first time."},
  {era:"1994-01",name:"net art",body:"jodi makes browsers malfunction as art. olia lialina publishes a love story as a website. the network is both canvas and gallery."},
  {era:"2000s",name:"generative",body:"processing (reas and fry) democratises code art. artists make their algorithms public. software art enters festivals, then galleries."},
  {era:"now",name:"AI era",body:"the tool can write itself. prompts become the medium. the authorship question that software art always asked got much harder to answer."}
];

export function Timeline() {
  const [activeIdx, setActiveIdx] = useState(null);

  return (
    <>
      <div className="tl-row">
        {tlItems.map((item, idx) => (
          <div 
            key={idx} 
            className={`tl-item ${activeIdx === idx ? 'on' : ''}`}
            onClick={() => setActiveIdx(idx)}
          >
            <div className="tl-dot"></div>
            <div className="tl-era">
              {item.era}<br/>{item.name}
            </div>
          </div>
        ))}
      </div>
      <div className="tl-detail" style={{ display: activeIdx !== null ? 'block' : 'none' }}>
        <span className="tl-tag">
          {activeIdx !== null ? `${tlItems[activeIdx].era} / ${tlItems[activeIdx].name}` : ''}
        </span>
        <p>{activeIdx !== null ? tlItems[activeIdx].body : ''}</p>
      </div>
    </>
  );
}
