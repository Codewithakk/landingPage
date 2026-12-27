import { useState } from 'react';
import SplitText from '../components/SplitText';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import { CLOSING, CONTACT, CATEGORIES } from '../data/content';
import { validateContact } from '../../shared/validateContact.js';

const EMPTY = { name: '', email: '', interest: '', message: '', company_website: '' };

/**
 * Closing call to action with an enquiry form. Posts to /api/contact (serverless function, see /api);
 * if the API is unreachable (e.g. static hosting) it falls back to opening the visitor's email client.
 */
export default function Closing() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState('idle');

  const set = (k) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [k]: value }));
    if (errors[k]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[k];
        return next;
      });
    }
  };

  const onBlur = (k) => () => {
    if (!form[k]) return;
    const v = validateContact(form);
    setErrors((prev) => {
      const next = { ...prev };
      if (v.errors[k]) next[k] = v.errors[k];
      else delete next[k];
      return next;
    });
  };

  const submit = async (e) => {
    e.preventDefault();
    const v = validateContact(form);
    setErrors(v.errors);
    if (!v.ok) { setState('idle'); return; }
    setState('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) { setState('sent'); setForm(EMPTY); return; }
      if (res.status === 400 && data.errors) { setErrors(data.errors); setState('idle'); return; }
      throw new Error('unavailable');
    } catch {
      const subject = encodeURIComponent(`Enquiry${form.interest ? ` · ${form.interest}` : ''}`);
      const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`);
      window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
      setState('fallback');
    }
  };

  const field = (k, label, props = {}, Tag = 'input') => (
    <div className={`field ${errors[k] ? 'has-error' : ''}`}>
      <label htmlFor={`f-${k}`}>{label}</label>
      <Tag
        id={`f-${k}`}
        name={k}
        value={form[k]}
        onChange={set(k)}
        onBlur={onBlur(k)}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `e-${k}` : undefined}
        {...props}
      />
      {errors[k] && <span className="field__error" id={`e-${k}`}>{errors[k]}</span>}
    </div>
  );

  return (
    <section className="section closing" id="contact" aria-labelledby="contact-title">
      <div className="closing__bg" aria-hidden="true" />
      <div className="container closing__grid">
        <div className="closing__copy">
          <Reveal as="p" className="eyebrow">Get in touch</Reveal>
          <SplitText as="h2" id="contact-title" text={CLOSING.title} className="closing__title" />
          <Reveal as="p" className="lead" delay={150}>{CLOSING.text}</Reveal>
          <Reveal as="ul" className="closing__contacts" delay={250}>
            <li><Icon name="mail" /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li><Icon name="pin" /><span>{CONTACT.address}</span></li>
          </Reveal>
        </div>
        <Reveal as="form" className="contact-form" onSubmit={submit} noValidate delay={150} aria-label="Enquiry form">
          {state === 'sent' ? (
            <div className="contact-form__done" role="status">
              <h3>Thank you.</h3>
              <p>Your message has been received. The group team will be in touch.</p>
              <button type="button" className="btn btn--ghost" onClick={() => setState('idle')}>
                <span className="btn__label">Send another message</span>
              </button>
            </div>
          ) : (
            <>
              <div className="contact-form__row">
                {field('name', 'Name', { autoComplete: 'name', placeholder: 'Your full name', required: true })}
                {field('email', 'Email', { type: 'email', autoComplete: 'email', placeholder: 'you@company.com', required: true })}
              </div>
              {field('interest', 'Area of interest', {
                children: [
                  <option key="" value="">General enquiry</option>,
                  ...CATEGORIES.map((c) => <option key={c.id} value={c.title}>{c.title}</option>),
                ],
              }, 'select')}
              {field('message', 'Message', { rows: 4, placeholder: 'How can we help you?', required: true }, 'textarea')}
              <div className="hp" aria-hidden="true">
                <label htmlFor="f-website">Website</label>
                <input id="f-website" name="company_website" tabIndex={-1} autoComplete="off" value={form.company_website} onChange={set('company_website')} />
              </div>
              <button type="submit" className="btn btn--primary" disabled={state === 'sending'} aria-busy={state === 'sending'}>
                <span className="btn__label">{state === 'sending' ? 'Sending…' : 'Send enquiry'}</span>
                <Icon name="arrow" size={18} className="btn__arrow" />
              </button>
              <p className="contact-form__status" role="status" aria-live="polite">
                {state === 'fallback' && 'Our form service is not available here, so your email app was opened with your message.'}
              </p>
            </>
          )}
        </Reveal>
      </div>
    </section>
  );
}
