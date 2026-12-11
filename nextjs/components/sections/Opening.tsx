import type { CSSProperties } from 'react';

/** opening: two screens: a giant two-line title with a portrait panel and corner captions, then a brand statement over a brand row and two stacked photo cards (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="hero">
        <div className="hero__stage">
          <div className="hero__grid" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="hero__intro">
            <div className="hero__thumb" data-loop="">
              <img src="https://images.unsplash.com/photo-1588061418870-723edb8cc7ee?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8ZmFzaGlvbiUyMHBvcnRyYWl0JTIwcGluayUyMHllbGxvdyUyMGJhY2tncm91bmR8ZW58MXwyfHx8MTc5MTMyMTk4N3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=100&q=60" alt="Model in a pink and blue shell jacket against a painted orange wall" width="3006" height="3006" />
            </div>
            <p className="m-text-4">Worn loud,<br />made to last</p>
          </div>
          <div className="hero__aside">
            <p className="m-text-5">From quiet base layers to loud outer shells, every piece is cut from colour panels made to be mixed, stacked and kept.</p>
            {" "}
            <a className="m-btn" href="#collections">
              <span className="m-btn__label">Shop the edit</span>
            </a>
          </div>
          <p className="hero__kicker m-text-4">Autumn – Winter 2026</p>
          <div className="hero__type hero__type--fill">
            <h1 className="hero__title m-text-2">
              <span className="hero__rise"><span className="hero__line" data-line="1" style={{ '--len': "8" } as CSSProperties}>Fearless</span> <span className="hero__line" data-line="2" style={{ '--len': "6" } as CSSProperties}>Layers</span></span>
            </h1>
          </div>
          <figure className="hero__panel">
            <div className="hero__shade" />
            <div className="hero__frame">
              <img className="hero__img" data-loop="" src="https://images.unsplash.com/photo-1587584867790-cf443d163e87?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y29sb3JmdWwlMjBwdWZmZXIlMjBqYWNrZXQlMjBtb2RlbCUyMHN0dWRpb3xlbnwxfDF8fHwxNzkxMzIxOTg1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=510&q=60" alt="Model in a pink puffer jacket and black cat-eye sunglasses against a yellow wall" width="2588" height="3882" fetchPriority="high" />
            </div>
          </figure>
          <div className="hero__ghost" aria-hidden="true">
            <div className="hero__type">
              <p className="hero__title m-text-2">
                <span className="hero__rise"><span className="hero__line" data-line="1" style={{ '--len': "8" } as CSSProperties}>Fearless</span> <span className="hero__line" data-line="2" style={{ '--len': "6" } as CSSProperties}>Layers</span></span>
              </p>
            </div>
          </div>
          <p className="hero__corner hero__corner--l m-text-4">Stack the colour.<br />Wear it your way.</p>
          <p className="hero__corner hero__corner--r m-text-4"># Outerwear<br />(2026)</p>
        </div>
      </div>
      <div className="about">
        <div className="about__frame" aria-hidden="true" />
        <h2 className="about__statement m-text-3" data-8b-split="words">We are an Antwerp label cutting bold colour into pieces you will keep wearing for years.</h2>
        <div className="about__middle">
          <div className="about__row" aria-hidden="true">
            <span className="about__track m-text-2" style={{ '--len': "15" } as CSSProperties}># Outre # Outre</span>
            <span className="about__lens">
              <span className="about__track m-text-2" style={{ '--len': "15" } as CSSProperties}># Outre # Outre</span>
            </span>
          </div>
          <div className="about__stack">
            <figure className="about__card about__card--back m-photo">
              <img src="https://images.unsplash.com/photo-1585408641691-2500a721af54?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHllbGxvdyUyMGJhY2tncm91bmQlMjBwb3J0cmFpdCUyMGZhc2hpb258ZW58MXwxfHx8MTc5MTMyMjAwOXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=330&q=60" alt="Model with white eyeliner in a chunky yellow knit against deep blue" width="3648" height="5472" loading="lazy" />
            </figure>
            <figure className="about__card about__card--front m-photo">
              <img src="https://images.unsplash.com/photo-1783715209395-33682fcebb19?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fG9yYW5nZSUyMGJhY2tncm91bmQlMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxMzIyMDEzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=310&q=60" alt="Smiling man in a white tee with crossed arms against a red wall" width="3308" height="4135" loading="lazy" />
            </figure>
          </div>
        </div>
        <p className="about__note m-text-5">Started at one cutting table in 2019, OUTRE joins surplus colour panels into outerwear that outlives its season, and repairs every piece it sells.</p>
      </div>
    </section>
  );
}
