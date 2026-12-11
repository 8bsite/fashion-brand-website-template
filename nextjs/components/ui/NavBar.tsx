'use client';

import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useBagCount } from './bag';

const SHEET_LINKS = [
  { href: '#collections', label: 'Collections' },
  { href: '#index', label: 'Index' },
  { href: '#studio', label: 'Studio' },
  { href: '#contact', label: 'Contact' }
];

/** The whole nav: it hides on scroll down, shows the bag counter and opens the full-screen menu sheet. */
export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const count = useBagCount();
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  const change = (next: boolean) => {
    flushSync(() => setOpen(next)); // the sheet must be shown before it can take focus
    if (next) { window.motionKit?.wheel?.stop(); closeButton.current?.focus(); }
    else { window.motionKit?.wheel?.start(); menuButton.current?.focus(); }
  };

  // Hide on scroll down, show on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > last + 2 && y > 160) setHidden(true);
      else if (y < last - 2 || y <= 160) setHidden(false);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Escape closes the open sheet.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        window.motionKit?.wheel?.start();
        menuButton.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header id="nav" data-8b-section="navigation" className={hidden ? 'is-hidden' : undefined}>
      <div className="nav__bar l-wrap">
        <a className="nav__logo" href="#opening" aria-label="OUTRE, back to the top">
          {" "}
          <svg viewBox="0 0 30 22" aria-hidden="true">
            <path d="M0 0h13l-6 11h6L7 22H0l6-11H0z M17 0h13l-6 11h6l-6 11h-7l6-11h-6z" fill="currentColor" />
          </svg>
          {" "}
          <span>OUTRE</span>
          {" "}
        </a>
        {" "}
        <nav aria-label="Main">
          <ul className="nav__links" data-8b-items=":scope > li">
            <li>
              <a className="m-link" href="#collections">Collections</a>
            </li>
            <li>
              <a className="m-link" href="#studio">Studio</a>
            </li>
            <li>
              <a className="m-link" href="#contact">Contact</a>
            </li>
          </ul>
        </nav>
        <div className="nav__tools">
          <a className="m-icon" href="#index">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M15.5 15.5 21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="u-sr">Browse the index</span>
          </a>
          {" "}
          <a className="m-icon" href="#collections">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 8h14l-1.2 12H6.2z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span className="u-sr">Bag, items:</span>
            <span className="nav__count" aria-live="polite">{count}</span>
          </a>
          {" "}
          <button className="m-icon nav__menu" type="button" aria-expanded={open} aria-controls="nav-sheet" ref={menuButton} onClick={() => change(true)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="u-sr">Open menu</span>
          </button>
        </div>
      </div>
      <div
        className={open ? 'nav__sheet is-open' : 'nav__sheet'}
        id="nav-sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        onClick={event => { if ((event.target as Element).closest('a')) change(false); }}
      >
        <button className="m-icon nav__close" type="button" ref={closeButton} onClick={() => change(false)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="u-sr">Close menu</span>
        </button>
        {" "}
        <ul data-8b-items=":scope > li">
          {SHEET_LINKS.map(link => (
            <li key={link.href}>
              <a className="m-link-2" href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <p className="m-text-4">Cut in Antwerp since 2019</p>
      </div>
    </header>
  );
}
