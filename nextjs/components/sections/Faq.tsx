/** faq: five questions as native details beside a heading and a contact link */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="faq__side">
        <h2 className="m-text-7">Before you order</h2>
        <p className="m-text-5">Sizing, delivery and the repair service in short. Anything else, the cutting room answers within two working days.</p>
        {" "}
        <a className="m-link" href="#contact">Ask the cutting room</a>
      </div>
      <div className="faq__list" data-8b-items=":scope > details">
        <details className="faq__item">
          <summary><span className="faq__rule" data-8b-motion="rule" data-8b-enter="94%" />How do the sizes run?</summary>
          <p className="faq__answer m-text">Shells are cut roomy so a knit and a mid layer fit underneath. If you wear them alone, take one size down; every product page lists the garment's own measurements.</p>
        </details>
        <details className="faq__item">
          <summary><span className="faq__rule" data-8b-motion="rule" data-8b-enter="94%" />Where do you deliver and how fast?</summary>
          <p className="faq__answer m-text">Across the EU, the UK, Korea and the US. Orders leave Antwerp within two working days and arrive in two to six more, with tracking from the moment they leave.</p>
        </details>
        <details className="faq__item">
          <summary><span className="faq__rule" data-8b-motion="rule" data-8b-enter="94%" />Can I return a piece?</summary>
          <p className="faq__answer m-text">Yes, within thirty days, unworn and with its tags. Returns inside the EU are free; we refund to the original payment method once the parcel reaches us.</p>
        </details>
        <details className="faq__item">
          <summary><span className="faq__rule" data-8b-motion="rule" data-8b-enter="94%" />How does the repair service work?</summary>
          <p className="faq__answer m-text">Book a repair in your account, post the piece to the cutting room and we replace any worn or torn panel with one cut from the current season. You pay only the return postage.</p>
        </details>
        <details className="faq__item">
          <summary><span className="faq__rule" data-8b-motion="rule" data-8b-enter="94%" />How should I wash colour panels?</summary>
          <p className="faq__answer m-text">Zip it closed, turn it inside out and wash at thirty degrees with similar colours. Dry flat; the padding recovers its loft after a few minutes in a dryer on low.</p>
        </details>
      </div>
    </section>
  );
}
