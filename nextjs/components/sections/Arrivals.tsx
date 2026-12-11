import type { CSSProperties } from 'react';

/** arrivals: a wide cobalt photo with a giant title and a shop arrow, with a short offer line below (animation: scene:shutter) */
export default function Arrivals() {
  return (
    <section id="arrivals" data-8b-section="arrivals">
      <div className="arr__stage">
        <figure className="arr__photo">
          <img src="https://images.unsplash.com/photo-1598284060998-d6518483687a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Ymx1ZSUyMGZhc2hpb24lMjBwb3J0cmFpdCUyMHN1bmdsYXNzZXN8ZW58MXwwfHx8MTc5MTMyMTk5MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1460&q=60" alt="Man in a pale blue shirt and round blue sunglasses raising one arm against a cobalt sky" width="4288" height="2848" loading="lazy" />
        </figure>
        {" "}
        <a className="arr__shop m-icon" href="#collections">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="u-sr">Shop new arrivals</span>
        </a>
        {" "}
        <h2 className="arr__title m-text-2" style={{ '--len': "11" } as CSSProperties}>Just landed</h2>
      </div>
      <div className="arr__foot">
        <p className="m-text-5">Twelve new pieces in cobalt, glacier and signal red, cut this month from the last rolls of the season.</p>
        {" "}
        <a className="m-link" href="#collections">See every new piece</a>
      </div>
    </section>
  );
}
