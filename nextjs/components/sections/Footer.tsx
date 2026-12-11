import type { CSSProperties } from 'react';
import ThanksForm from '@/components/ui/ThanksForm';

/** footer: newsletter sign-up, three link columns, a hairline, a large wordmark, copyright with the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft__top">
        <ThanksForm className="ft__news" action="#footer" sent="You are on the list. The next drop lands in your inbox first." statusClass="ft__status m-text-8">
          <h2 className="m-text-7">First look at every drop</h2>
          <div className="ft__row">
            <label className="m-field">
              <span className="m-field__label">Email</span>
              <input className="m-field__input" type="email" name="email" autoComplete="email" required />
            </label>
            {" "}
            <button className="m-btn-2" type="submit">
              <span className="m-btn-2__label">Sign up</span>
            </button>
          </div>
        </ThanksForm>
        <nav className="ft__cols" aria-label="Footer">
          <ul data-8b-items=":scope > li">
            <li>
              <a className="m-link" href="#collections">Collections</a>
            </li>
            <li>
              <a className="m-link" href="#index">Index</a>
            </li>
            <li>
              <a className="m-link" href="#arrivals">New arrivals</a>
            </li>
            <li>
              <a className="m-link" href="#palette">Season colours</a>
            </li>
          </ul>
          <ul data-8b-items=":scope > li">
            <li>
              <a className="m-link" href="#studio">Studio</a>
            </li>
            <li>
              <a className="m-link" href="#faq">Delivery and returns</a>
            </li>
            <li>
              <a className="m-link" href="#contact">Stores</a>
            </li>
            <li>
              <a data-8b-placeholder="email" className="m-link" href="mailto:studio@outre.example">studio@outre.example</a>
            </li>
          </ul>
          <ul data-8b-items=":scope > li">
            <li>
              <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-link" href="https://www.tiktok.com/">TikTok</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-link" href="https://www.pinterest.com/">Pinterest</a>
            </li>
          </ul>
        </nav>
      </div>
      {" "}
      <span className="ft__rule" data-8b-motion="rule" data-8b-enter="94%" />
      {" "}
      <p className="ft__mark m-text-2" aria-hidden="true" style={{ '--len': "5" } as CSSProperties}>Outre</p>
      <div className="ft__legal">
        <p className="m-text-8">© 2026 OUTRE, Antwerp · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <p className="m-text-8">Cut from surplus rolls. Repaired for life.</p>
      </div>
    </footer>
  );
}
