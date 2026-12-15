import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { contact, site } from '../content';
import { Stripes } from '../components/Stripes';

type Status = 'idle' | 'sending' | 'sent' | 'mail' | 'error';

const statusText: Record<Status, string> = {
  idle: '',
  sending: 'Sending…',
  sent: 'Thank you — your message has been sent.',
  mail: 'Your email app should now open with the message ready to send.',
  error: `Sorry, that didn’t go through. Please email us at ${site.email}.`,
};

export function ContactForm({ topic }: { topic: string }) {
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  useEffect(() => {
    if (topic) setMessage(`I’d like to find out more about: ${topic}\n\n`);
  }, [topic]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '');
    const email = String(data.get('email') ?? '');

    if (!site.formEndpoint) {
      const subject = encodeURIComponent(`Website message from ${name}`);
      const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      setStatus('mail');
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setMessage('');
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section className="panel panel--green" data-route="contact" data-section="contact">
      <div className="message-head">
        <h2 className="title reveal">{contact.formTitle}</h2>
        <div className="message-head__aside">
          <Stripes
            direction="row"
            tone="red"
            reverse
            className="title-bar__stripes title-bar__stripes--end"
          />
          <p className="prose prose--wide">{contact.formBody}</p>
        </div>
      </div>

      <form className="form reveal" onSubmit={handleSubmit}>
        <label className="field">
          <span>Name</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label className="field">
          <span>Email address</span>
          <input name="email" type="email" autoComplete="email" inputMode="email" required />
        </label>
        <label className="field">
          <span>Leave a message</span>
          <textarea
            name="message"
            rows={3}
            required
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
        </label>
        <button type="submit" className="form__submit" disabled={status === 'sending'}>
          Submit
        </button>
        <p className="form__status" role="status">
          {statusText[status]}
        </p>
        <p className="form__note">{contact.formNote}</p>
      </form>
    </section>
  );
}
