import { Venn1, Venn2, Venn3 } from './components/VennDiagrams';
import { Timeline } from './components/Timeline';
import { ConceptsGrid } from './components/ConceptsGrid';
import { AuthorshipSlider } from './components/AuthorshipSlider';
import { ShaderSteps } from './components/ShaderSteps';
import { MainShader } from './components/MainShader';
import { AudioSynth } from './components/AudioSynth';

function App() {
  return (
    <div className="page">
      <span className="kicker">software art / anurag / radiofun</span>
      <h1>software art<br/>and why i care</h1>
      <p className="byline">april 2026 / bengaluru</p>

      <p>i am a product designer. i also build shaders, iOS apps, weird little experiments. and lately i have been making music. for a long time these felt like different things. they are not. they circle the same idea.</p>
      <p>that idea has a name: <strong>software art</strong>.</p>

      <hr />
      <span className="kicker">01 / what it is</span>
      <h2>where design, code, and art overlap</h2>

      <p>most software is invisible, a means to an end. software art is the opposite. the code itself is the material, the subject, the thing you are looking at.</p>

      <Venn1 />

      <p>not "art made with software." the software <em>is</em> the material. like clay for a sculptor. the loops, the randomness, the glitch — all of it is the texture of the work.</p>

      <hr />
      <span className="kicker">02 / a short history</span>
      <h2>started with plotters and curiosity</h2>

      <p>artists got access to early computers and did something strange. they did not try to be useful.</p>

      <Timeline />

      <hr />
      <span className="kicker">03 / core ideas</span>
      <h2>what software art keeps circling</h2>

      <ConceptsGrid />

      <hr />
      <span className="kicker">04 / AI arrived</span>
      <h2>the authorship question got harder</h2>

      <p>software art always asked: if you write a rule that generates 10,000 images, did you make them? AI made that impossible to ignore. the rule can now write itself.</p>

      <AuthorshipSlider />

      <div className="pull">AI is the best tool for exploring a creative idea quickly. it does not know what is worth exploring. that part is still yours.</div>

      <Venn2 />

      <hr />
      <span className="kicker">05 / software art, live</span>
      <h2>every pixel only knows its own x and y</h2>

      <p>a fragment shader runs once per pixel, simultaneously, across every pixel on screen. it receives one piece of information: where on the screen it is. from that single coordinate it has to compute its own colour. nothing else. no memory of what the pixel next to it is doing.</p>
      <p>watch how complexity builds from almost nothing. click each step:</p>

      <ShaderSteps />

      <p>that last one is <strong>warpfbm</strong> — domain warping using fractional brownian motion. it is running as a real WebGL fragment shader, same logic as the Metal version on my github. move your cursor over it.</p>

      <MainShader />

      <p className="live-hint" style={{marginTop: '.6rem'}}>the cursor becomes an attractor. the field bends toward it.</p>

      <hr />
      <span className="kicker">06 / sound and vision</span>
      <h2>the same math that makes a shader makes a sound</h2>

      <p>i have started making music. generative ambient, slow-moving, influenced by Burial, Arca, Joe Hisaishi. and i keep noticing something: the logic that warps a shader is not so different from the logic that warps a tone.</p>
      <p>a sine wave layered on itself at different frequencies and phases is additive synthesis. it is also exactly how fbm works. the same algorithm, a different sense organ. press play:</p>

      <AudioSynth />

      <p>i do not know yet if the music comes first or the visual. maybe they come from the same place — an algorithm that just chooses which sense to reach.</p>

      <hr />
      <span className="kicker">07 / my practice</span>
      <h2>where all of this lives</h2>

      <Venn3 />

      <p>i build most of this by writing prompts in Cursor and Claude, reading the output like a design handoff. the intent is mine. the code is collaborative. the interesting outputs are the ones i did not fully plan for.</p>

      <footer>
        <p>written in one sitting. probably still figuring this out. that is fine.</p>
        <span className="fn">fonts: EB Garamond (body) + JetBrains Mono (labels, kickers, code)</span>
      </footer>
    </div>
  );
}

export default App;
