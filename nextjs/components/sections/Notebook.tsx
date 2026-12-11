import type { CSSProperties } from 'react';

/** notebook: a heading and six street photos that float up from different depths around it (animation: scene:notebook) */
export default function Notebook() {
  return (
    <section id="notebook" data-8b-section="notebook">
      <h2 className="nb__title m-text-2"><span className="nb__line" style={{ '--len': "6" } as CSSProperties}>Street</span> <span className="nb__line" style={{ '--len': "8" } as CSSProperties}>Notebook</span></h2>
      <p className="nb__note m-text-5">How you wear it. Tag your stack with #wearoutre and we pin the best ones here every Friday.</p>
      <ul className="nb__shots" data-8b-items=":scope > li" data-8b-fixed="6">
        <li className="nb__shot" style={{ '--notebook-depth': "1.4", '--notebook-li-nb-shot-scale-from': "1.04", '--notebook-li-nb-shot-rotate-from': "-16.8deg" } as CSSProperties}>
          <figure className="m-photo">
            <img src="https://images.unsplash.com/flagged/photo-1578521887311-3a7aff0f17f6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHN0cmVldCUyMHN0eWxlJTIwY29sb3JmdWwlMjBvdXRmaXR8ZW58MXwyfHx8MTc5MTMyMjAyNHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=270&q=60" alt="Man in a yellow jacket and beanie sitting on steps in light blue jeans" width="3732" height="3732" loading="lazy" />
          </figure>
        </li>
        <li className="nb__shot" style={{ '--notebook-depth': "0.6", '--notebook-li-nb-shot-scale-from': "0.76", '--notebook-li-nb-shot-rotate-from': "7.2deg" } as CSSProperties}>
          <figure className="m-photo">
            <img src="https://images.unsplash.com/photo-1573727726579-10ce410611ec?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8c3RyZWV0JTIwc3R5bGUlMjBjb2xvcmZ1bCUyMG91dGZpdHxlbnwxfDJ8fHwxNzkxMzIyMDI0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=150&q=60" alt="Woman in a pink and red rain jacket inside a green climbing frame" width="3456" height="3784" loading="lazy" />
          </figure>
        </li>
        <li className="nb__shot" style={{ '--notebook-depth': "1", '--notebook-li-nb-shot-scale-from': "0.9", '--notebook-li-nb-shot-rotate-from': "-12deg" } as CSSProperties}>
          <figure className="m-photo">
            <img src="https://images.unsplash.com/photo-1627910002384-990a96e6b699?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c3RyZWV0JTIwc3R5bGUlMjBjb2xvcmZ1bCUyMG91dGZpdHxlbnwxfDJ8fHwxNzkxMzIyMDI0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=190&q=60" alt="Woman in a bright patterned dress raising her arms under a cloudy sky" width="4096" height="4096" loading="lazy" />
          </figure>
        </li>
        <li className="nb__shot" style={{ '--notebook-depth': "1.7", '--notebook-li-nb-shot-scale-from': "1.145", '--notebook-li-nb-shot-rotate-from': "20.4deg" } as CSSProperties}>
          <figure className="m-photo">
            <img src="https://images.unsplash.com/photo-1566534547522-43d6b76d5b84?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8c3RyZWV0JTIwc3R5bGUlMjBjb2xvcmZ1bCUyMG91dGZpdHxlbnwxfDJ8fHwxNzkxMzIyMDI0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=330&q=60" alt="Woman in a red coat and scarf beside a carved red door" width="3520" height="3286" loading="lazy" />
          </figure>
        </li>
        <li className="nb__shot" style={{ '--notebook-depth': "0.5", '--notebook-li-nb-shot-scale-from': "0.725", '--notebook-li-nb-shot-rotate-from': "-6deg" } as CSSProperties}>
          <figure className="m-photo">
            <img src="https://images.unsplash.com/photo-1585060665475-40e80a80892c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHN0cmVldCUyMHN0eWxlJTIwY29sb3JmdWwlMjBvdXRmaXR8ZW58MXwyfHx8MTc5MTMyMjAyNHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=150&q=60" alt="Man in a teal jacket and white trousers holding a basketball on a court" width="4447" height="4447" loading="lazy" />
          </figure>
        </li>
        <li className="nb__shot" style={{ '--notebook-depth': "0.8", '--notebook-li-nb-shot-scale-from': "0.83", '--notebook-li-nb-shot-rotate-from': "9.6deg" } as CSSProperties}>
          <figure className="m-photo">
            <img src="https://images.unsplash.com/photo-1614332193209-0a22c41fa08f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fHN0cmVldCUyMHN0eWxlJTIwY29sb3JmdWwlMjBvdXRmaXR8ZW58MXwyfHx8MTc5MTMyMjAyNHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=170&q=60" alt="Man in a red and white track jacket and mirrored sunglasses behind yellow bars" width="3620" height="3620" loading="lazy" />
          </figure>
        </li>
      </ul>
    </section>
  );
}
