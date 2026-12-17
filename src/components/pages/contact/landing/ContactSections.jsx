import { useState } from "react";
import PillButton from "../../../ui/pill-button/PillButton";
import pill from "../../../ui/pill-button/pill-button.module.css";
import Reveal from "../../../ui/reveal/Reveal";
import shared from "../../home/home-shared.module.css";
import { pad } from "../../services/landing/servicesUtils";
import ContactCaptcha from "../contact-form/captcha/ContactCaptcha";
import { useContactFormLogic } from "../contact-form/utils/useContactFormLogic";
import styles from "./contact.module.css";

/* Contact page body (redesign): a row of quick-contact tiles (email, phone,
   office, book a call), then one card with what happens next beside the
   message form.
   Sending, the captcha, validation, and the daily limit are the existing
   contact form's (contact-form/utils, contact-form/captcha).
   Copy: data/pages/contact/ContactPageData.jsx (page) */

const ICONS = {
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 6.5l8.5 6 8.5-6" />
    </>
  ),
  phone: (
    <path d="M5 3.5h3.2l1.6 4.2-2.1 1.3a11 11 0 0 0 5.3 5.3l1.3-2.1 4.2 1.6V17a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 3 5.7 2 2 0 0 1 5 3.5z" />
  ),
  pin: (
    <>
      <path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  LinkedIn: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10.5V17M8 7.5v.01M12 17v-6.5M12 13.5c0-1.7 1.1-3 2.6-3s2.4 1 2.4 3V17" />
    </>
  ),
  Facebook: (
    <path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5l.5-3.5h-3V9a.5.5 0 0 1 .5-.5z" />
  ),
  Instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17 7v.01" />
    </>
  ),
  WhatsApp: (
    <>
      <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19l-4 1z" />
      <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1a4 4 0 0 1-2-2l1-1-1-2L9 9.5z" />
    </>
  ),
};

const Icon = ({ name }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {ICONS[name]}
  </svg>
);

/* Field wrapper: label, control, and its error message */
function Field({ id, label, error, children }) {
  return (
    <div className={`${styles.field} ${error ? styles.fieldError : ""}`}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function ContactForm({ data }) {
  const logic = useContactFormLogic(data.interests);
  const { formData, errors } = logic;
  const [emailFocused, setEmailFocused] = useState(false);

  const invalid = (name) =>
    errors?.[name]
      ? { "aria-invalid": true, "aria-describedby": `contact-${name}-error` }
      : {};

  return (
    <form onSubmit={logic.handleSubmit} noValidate className={styles.form}>
      <div className={styles.formHead}>
        <h2 className={styles.formTitle}>{data.title}</h2>
        <p className={`${shared.muted} ${styles.formText}`}>{data.text}</p>
      </div>

      <fieldset className={styles.interests}>
        <legend className={styles.label}>{data.interestsLabel}</legend>
        <div className={styles.chips}>
          {data.interests.map((interest) => {
            const on = logic.selectedInterest === interest;
            return (
              <button
                key={interest}
                type="button"
                aria-pressed={on}
                onClick={() => logic.setSelectedInterest(interest)}
                className={`${styles.chip} ${on ? styles.chipOn : ""}`}
              >
                {interest}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className={styles.row}>
        <Field id="contact-name" label="Name" error={errors?.name}>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={formData?.name ?? ""}
            onChange={logic.handleInputChange}
            className={styles.input}
            {...invalid("name")}
          />
        </Field>

        {/* The email field keeps the existing form's set-up: its name is
            "padding" (the message template reads it under that name) and its
            empty-state hint is an image. */}
        <Field id="contact-padding" label="Email" error={errors?.padding}>
          <div className={styles.emailWrap}>
            <input
              id="contact-padding"
              name="padding"
              type="text"
              inputMode="email"
              value={formData?.padding ?? ""}
              onChange={logic.handleInputChange}
              onFocus={() => setEmailFocused(true)}
              onBlur={() => setEmailFocused(false)}
              className={styles.input}
              {...invalid("padding")}
            />
            {!(formData?.padding ?? "") && !emailFocused && (
              <img
                src="/images/pages/sensitive-information/email_field.png"
                alt=""
                width={120}
                height={18}
                aria-hidden="true"
                draggable={false}
                className={styles.emailHint}
              />
            )}
          </div>
        </Field>
      </div>

      <Field id="contact-message" label="Message" error={errors?.message}>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder="What can we help with?"
          value={formData?.message ?? ""}
          onChange={logic.handleInputChange}
          className={`${styles.input} ${styles.textarea}`}
          {...invalid("message")}
        />
      </Field>

      <div className={styles.captcha}>
        <ContactCaptcha
          key={logic.captchaKey}
          onSuccess={logic.setCaptchaToken}
        />
      </div>

      <button
        type="submit"
        disabled={logic.loading}
        className={`${pill.btn} ${pill.lg} ${styles.submit}`}
      >
        {logic.loading ? data.sending : data.submit}
        <span className={pill.ar} aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </button>
    </form>
  );
}

export function ContactBody({ data }) {
  const { direct, call, next } = data;

  return (
    <section className={`${shared.wrap} ${styles.body}`}>
      {/* Quick contact: email, phone, office, and booking a call */}
      <Reveal as="ul" stagger className={styles.tiles}>
        {direct.items.map((item) => (
          <li key={item.label} className={styles.tile}>
            <span className={styles.ico}>
              <Icon name={item.icon} />
            </span>
            <p className={styles.tileLabel}>{item.label}</p>
            <div className={styles.tileValue}>{item.value}</div>
            <p className={styles.tileNote}>{item.note}</p>
          </li>
        ))}
        <li className={`${styles.tile} ${styles.tileCall}`}>
          <p className={styles.tileTitle}>{call.title}</p>
          <p className={styles.tileText}>{call.text}</p>
          <PillButton href={call.cta.href} className={styles.tileBtn}>
            {call.cta.label}
          </PillButton>
        </li>
      </Reveal>

      {/* One card: what happens next on the left, the form on the right */}
      <Reveal from="zoom" className={styles.board}>
        <div className={styles.side}>
          <h2 className={styles.sideTitle}>{next.title}</h2>
          <ol className={styles.timeline}>
            {next.steps.map((step, i) => (
              <li key={step.title} className={styles.step}>
                <span className={styles.stepNum}>{pad(i + 1)}</span>
                <div>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={`${shared.muted} ${styles.stepText}`}>
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className={styles.follow}>
            <p className={styles.followLabel}>Follow us</p>
            <ul className={styles.socials}>
              {direct.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className={styles.social}
                  >
                    <Icon name={s.label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.formSide}>
          <ContactForm data={data.form} />
        </div>
      </Reveal>
    </section>
  );
}
