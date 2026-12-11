'use client';

import { useEffect, useRef, useState } from 'react';
import { addToBag } from './bag';

/** The Add to bag button of a look: counts in the nav badge and shows the done text for 1.8 seconds. */
export default function AddToBag({ done }: { done: string }) {
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const click = () => {
    addToBag();
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1800);
  };
  return (
    <button className="col__add m-btn-2" type="button" data-done={done} onClick={click}>
      <span className="m-btn-2__label">{added ? done : 'Add to bag'}</span>
    </button>
  );
}
