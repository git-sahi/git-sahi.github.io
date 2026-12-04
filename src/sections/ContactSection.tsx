import type { FormEvent } from 'react';
import { siteContent } from '../data/siteContent';
import { publicAsset } from '../utils/publicAsset';

function gmailComposeUrl(
  recipient: string,
  fields: { subject?: string; body?: string } = {},
) {
  const params = new URLSearchParams({ view: 'cm', fs: '1', to: recipient });
  if (fields.subject) params.set('su', fields.subject);
  if (fields.body) params.set('body', fields.body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function ContactSection() {
  function openEmailDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();
    window.location.assign(
      gmailComposeUrl(siteContent.contactEmail, {
        subject: `Portfolio message from ${name}`,
        body: `From: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    );
  }

  return (
    <section aria-labelledby="contact-title" className="contact-section" id="contact">
      <div aria-hidden="true" className="contact-art-slot">
        <img alt="" src={publicAsset('images/flowers/contact-lily.svg')} />
      </div>
      <div className="contact-copy">
        <h2 id="contact-title">Contact</h2>
        <p className="contact-introduction">
          Have a question or want to get in touch? Send me a message.
        </p>
        <p className="contact-delivery-note">
          Send Message opens a Gmail draft addressed to{' '}
          <a href={gmailComposeUrl(siteContent.contactEmail)}>{siteContent.contactEmail}</a>. Review and send it in Gmail.
        </p>

        <form className="contact-form" onSubmit={openEmailDraft}>
          <label htmlFor="contact-name">Name</label>
          <input autoComplete="name" id="contact-name" name="name" required />

          <label htmlFor="contact-email">Email</label>
          <input autoComplete="email" id="contact-email" name="email" required type="email" />

          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" required rows={5} />

          <button className="button button-primary contact-submit" type="submit">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
