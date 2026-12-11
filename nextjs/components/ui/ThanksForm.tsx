'use client';

import { useState, type FormEvent, type ReactNode } from 'react';

/**
 * A form that only checks its fields and shows the thank-you line: nothing is sent anywhere yet.
 * To receive the data, post `new FormData(form)` to your service inside submit(), or remove the form.
 * The status line is rendered after `children` (the fields and button).
 */
export default function ThanksForm({ className, action, sent, statusClass, children }: {
  className: string;
  action: string;
  sent: string;
  statusClass: string;
  children: ReactNode;
}) {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setStatus(sent);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className={className} action={action} data-sent={sent} onSubmit={submit}>
      {children}
      <p className={statusClass} role="status" aria-live="polite">{status}</p>
    </form>
  );
}
