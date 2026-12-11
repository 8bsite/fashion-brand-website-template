/** index: a category list of four rows with a tilted photo preview that follows the active row (animation: scene:index) */
export default function Index() {
  return (
    <section id="index" data-8b-section="index">
      <div className="idx__side">
        <p className="m-text-4">Index</p>
        <p className="m-badge">48 pieces in stock</p>
      </div>
      <div className="idx__body">
        <ol className="idx__rows" data-8b-items=":scope > li">
          <li className="idx__row is-active">
            <a className="idx__link m-link-2" href="#collections">Outerwear</a>
          </li>
          <li className="idx__row">
            <a className="idx__link m-link-2" href="#collections">Knitwear</a>
          </li>
          <li className="idx__row">
            <a className="idx__link m-link-2" href="#collections">Accessories</a>
          </li>
          <li className="idx__row">
            <a className="idx__link m-link-2" href="#collections">Archive sale</a>
          </li>
        </ol>
        <div className="idx__preview" aria-hidden="true" data-8b-items=":scope > figure">
          <figure className="idx__shot m-photo">
            <img src="https://images.unsplash.com/photo-1674478969244-a8bbf5e06624?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y29sb3JmdWwlMjBwdWZmZXIlMjBqYWNrZXQlMjBtb2RlbCUyMHN0dWRpb3xlbnwxfDF8fHwxNzkxMzIxOTg1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="" width="3072" height="4608" loading="lazy" />
          </figure>
          <figure className="idx__shot m-photo">
            <img src="https://images.unsplash.com/photo-1764697908240-715428ea91cf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fGtuaXQlMjBzd2VhdGVyJTIwbW9kZWx8ZW58MXwxfHx8MTc5MTMyMjAxOXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="" width="2730" height="4096" loading="lazy" />
          </figure>
          <figure className="idx__shot m-photo">
            <img src="https://images.unsplash.com/photo-1732613842479-4ff0c5031f25?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8ZmFzaGlvbiUyMGFjY2Vzc29yaWVzJTIwc3VuZ2xhc3NlcyUyMGJhZ3xlbnwxfDF8fHwxNzkxMzIyMDIxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="" width="4000" height="5328" loading="lazy" />
          </figure>
          <figure className="idx__shot m-photo">
            <img src="https://images.unsplash.com/photo-1695251143250-75f02ec05e40?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y29sb3JmdWwlMjBwdWZmZXIlMjBqYWNrZXQlMjBtb2RlbCUyMHN0dWRpb3xlbnwxfDF8fHwxNzkxMzIxOTg1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="" width="5464" height="8192" loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  );
}
