import type { CSSProperties } from 'react';

/** studio: a photo of the cutting room beside a statement and three facts on hairlines */
export default function Studio() {
  return (
    <section id="studio" data-8b-section="studio">
      <figure className="studio__photo m-photo" data-8b-motion="drop" style={{ '--drop-rotate-to': "-2deg" } as CSSProperties} data-8b-enter="92%">
        <img src="https://images.unsplash.com/photo-1684259499086-93cb3e555803?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGZhYnJpYyUyMGN1dHRpbmclMjBzZXdpbmclMjBzdHVkaW98ZW58MXwwfHx8MTc5MTMyMjAyM3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=60" alt="Machinists at long sewing tables covered in cut red fabric panels" width="2979" height="2389" loading="lazy" />
      </figure>
      <div className="studio__text">
        <h2 className="studio__title m-text-7" data-8b-motion="fill" data-8b-split="words">One cutting room in Antwerp, where surplus rolls become panels and panels become coats.</h2>
        <p className="m-text">Eleven people cut, join and finish every OUTRE piece by hand. We buy the ends of rolls other houses leave behind, so each run is short and no two seasons look the same.</p>
        <ul className="studio__facts" data-8b-items=":scope > li">
          <li className="studio__fact">
            <span className="studio__rule" data-8b-motion="rule" data-8b-enter="94%" />
            <h3 className="m-text-4">Surplus first</h3>
            <p className="m-text-5">Panels come from end-of-roll fabric bought from Belgian and Italian mills.</p>
          </li>
          <li className="studio__fact">
            <span className="studio__rule" data-8b-motion="rule" data-8b-enter="94%" />
            <h3 className="m-text-4">Taped seams</h3>
            <p className="m-text-5">Every outer seam is taped and stitched twice, so shells stay dry and panels stay put.</p>
          </li>
          <li className="studio__fact">
            <span className="studio__rule" data-8b-motion="rule" data-8b-enter="94%" />
            <h3 className="m-text-4">Repairs for life</h3>
            <p className="m-text-5">Send any piece back and we replace a worn panel with one from the current season.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
