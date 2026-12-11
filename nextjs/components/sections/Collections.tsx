import type { CSSProperties } from 'react';
import AddToBag from '@/components/ui/AddToBag';

/** collections: a statement and four looks with name, price and Add to bag, dealt from a pile behind a giant word (animation: scene:deal) */
export default function Collections() {
  return (
    <section id="collections" data-8b-section="collections">
      <div className="col__head">
        <p className="col__cap m-text-4">The edit<br />Autumn – Winter 2026</p>
        <h2 className="col__statement m-text-3" data-8b-motion="fill" data-8b-split="words">Four looks built from one season of colour, made to swap, stack and wear every single day.</h2>
      </div>
      <div className="col__stage">
        <p className="col__word m-text-2" aria-hidden="true" style={{ '--len': "6" } as CSSProperties}>Colour</p>
        <ul className="col__looks" data-8b-items=":scope > li">
          <li className="col__look" style={{ '--collections-li-col-look-rotate-4-from': "-9deg" } as CSSProperties}>
            <figure className="col__photo m-photo">
              <img src="https://images.unsplash.com/photo-1759430954379-81c2c1d908ee?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8eWVsbG93JTIwYmFja2dyb3VuZCUyMHBvcnRyYWl0JTIwZmFzaGlvbnxlbnwxfDF8fHwxNzkxMzIyMDA5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=350&q=60" alt="Model in a sheer orange and pink layered top sitting on a chair against yellow" width="3840" height="5760" loading="lazy" />
            </figure>
            <div className="col__meta">
              <h3 className="m-text-4">Marigold sheer layer</h3>
              <p className="m-text-8">€ 145</p>
            </div>
            {" "}
            <AddToBag done="Added to bag" />
          </li>
          <li className="col__look" style={{ '--collections-li-col-look-rotate-4-from': "6deg" } as CSSProperties}>
            <figure className="col__photo m-photo">
              <img src="https://images.unsplash.com/photo-1727953332323-0c27ca507182?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Ymx1ZSUyMGJhY2tncm91bmQlMjBwb3J0cmFpdCUyMG1hbnxlbnwxfDF8fHwxNzkxMzIyMDEyfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=330&q=60" alt="Young man in a plaid overshirt and orange tee against a clear blue sky" width="3724" height="4966" loading="lazy" />
            </figure>
            <div className="col__meta">
              <h3 className="m-text-4">Glacier overshirt</h3>
              <p className="m-text-8">€ 180</p>
            </div>
            {" "}
            <AddToBag done="Added to bag" />
          </li>
          <li className="col__look" style={{ '--collections-li-col-look-rotate-4-from': "-4deg" } as CSSProperties}>
            <figure className="col__photo m-photo">
              <img src="https://images.unsplash.com/photo-1779099979994-dbea2d038df8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mjh8fHBpbmslMjBiYWNrZ3JvdW5kJTIwZmFzaGlvbnxlbnwxfDF8fHwxNzkxMzIyMDE1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=320&q=60" alt="Woman in a lilac faux fur coat with her hands behind her head against pink" width="3370" height="5055" loading="lazy" />
            </figure>
            <div className="col__meta">
              <h3 className="m-text-4">Peony faux fur</h3>
              <p className="m-text-8">€ 340</p>
            </div>
            {" "}
            <AddToBag done="Added to bag" />
          </li>
          <li className="col__look" style={{ '--collections-li-col-look-rotate-4-from': "10deg" } as CSSProperties}>
            <figure className="col__photo m-photo">
              <img src="https://images.unsplash.com/photo-1621296825543-6ee0cd988907?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8b3JhbmdlJTIwYmFja2dyb3VuZCUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTEzMjIwMTN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=350&q=60" alt="Smiling woman in a black polka dot blouse against an orange wall" width="3650" height="4901" loading="lazy" />
            </figure>
            <div className="col__meta">
              <h3 className="m-text-4">Signal dot blouse</h3>
              <p className="m-text-8">€ 120</p>
            </div>
            {" "}
            <AddToBag done="Added to bag" />
          </li>
        </ul>
      </div>
    </section>
  );
}
