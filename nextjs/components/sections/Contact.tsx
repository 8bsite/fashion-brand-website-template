import ThanksForm from '@/components/ui/ThanksForm';

/** contact: three store cards (Antwerp, Lisbon, Seoul) and a message form (animation: scene:stores) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <h2 className="ct__title m-text-3">Come and try a stack on, or write to the cutting room</h2>
      <ol className="ct__stores" data-8b-items=":scope > li">
        <li className="ct__store">
          <h3 className="ct__city m-text-6">Antwerp</h3>
          <p className="ct__addr m-text-5">1 Example Street, 2000 Antwerp<br />Tuesday to Saturday, 11:00–19:00</p>
          <a data-8b-placeholder="phone" className="m-link" href="tel:+3230000000">+32 3 000 00 00</a>
        </li>
        <li className="ct__store">
          <h3 className="ct__city m-text-6">Lisbon</h3>
          <p className="ct__addr m-text-5">Rua de Exemplo 1, 1200-000 Lisbon<br />Monday to Saturday, 12:00–20:00</p>
          <a data-8b-placeholder="phone" className="m-link" href="tel:+351210000000">+351 21 000 00 00</a>
        </li>
        <li className="ct__store">
          <h3 className="ct__city m-text-6">Seoul</h3>
          <p className="ct__addr m-text-5">1 Example-ro, Gangnam-gu<br />Every day, 11:00–20:00</p>
          <a data-8b-placeholder="phone" className="m-link" href="tel:+8220000000">+82 2 000 0000</a>
        </li>
      </ol>
      <ThanksForm className="ct__form" action="#contact" sent="Thank you. The cutting room replies within two working days." statusClass="ct__status m-text-5">
        <label className="m-field">
          <span className="m-field__label">Name</span>
          <input className="m-field__input" type="text" name="name" autoComplete="name" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Email</span>
          <input className="m-field__input" type="email" name="email" autoComplete="email" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Message</span>
          <textarea className="m-field__input" name="message" rows={3} required />
        </label>
        {" "}
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Send message</span>
        </button>
        {" "}
      </ThanksForm>
    </section>
  );
}
