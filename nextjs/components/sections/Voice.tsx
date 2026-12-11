import type { CSSProperties } from 'react';

/** voice: a customer quote beside a photo and a rotating burst */
export default function Voice() {
  return (
    <section id="voice" data-8b-section="voice">
      <div className="voice__media">
        <figure className="voice__photo m-photo" data-8b-motion="drop" style={{ '--drop-rotate-to': "0deg" } as CSSProperties} data-8b-enter="92%">
          <img src="https://images.unsplash.com/photo-1742210667338-5e503bcb0ea1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bWFuJTIwcHJvZmlsZSUyMG9yYW5nZXxlbnwxfDJ8fHwxNzkxMzIyMDE4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=510&q=60" alt="Silhouette of a man in profile against a red-orange wall" width="5321" height="5736" loading="lazy" />
        </figure>
        {" "}
        <svg className="voice__burst" data-loop="" viewBox="0 0 64 64" aria-hidden="true">
          <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M32 4v16M32 44v16M4 32h16M44 32h16M12 12l11 11M41 41l11 11M52 12 41 23M23 41 12 52M19 6l6 15M39 43l6 15M58 19l-15 6M21 39 6 45M45 6l-6 15M25 43l-6 15M58 45l-15-6M21 25 6 19" />
          </g>
        </svg>
      </div>
      <blockquote className="voice__quote">
        <p className="m-text-7" data-8b-motion="fill" data-8b-split="words">“The colour still hits after three winters. It is the coat strangers stop me in the street to ask about, and it has never once looked tired.”</p>
        <footer className="voice__who m-text-4">Mara V., Lisbon</footer>
      </blockquote>
    </section>
  );
}
