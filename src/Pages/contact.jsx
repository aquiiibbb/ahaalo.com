import React, { useState, useRef, useEffect } from "react";
import usePageMeta from "../hooks/usePageMeta";
import { SITE, FORM } from "../config/site";
import "./contact.css";

/* Inline SVG icons (consistent look on every device) */
const CheckIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
);

const AlertIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5v5M12 16.2v.1" />
  </svg>
);

const EMPTY_FORM = {
  fullName: "",
  email: "",
  phone: "",
  hotelName: "",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v) {
  const errors = {};
  if (v.fullName.trim().length < 2) errors.fullName = "Please enter your full name.";
  if (!EMAIL_RE.test(v.email.trim())) errors.email = "Please enter a valid email address.";
  const digits = v.phone.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) errors.phone = "Please enter a valid phone number.";
  if (v.hotelName.trim().length < 2) errors.hotelName = "Please enter your property name.";
  if (v.message.length > 2000) errors.message = "Please keep your message under 2000 characters.";
  return errors;
}

function Contact() {
  usePageMeta({
    title: "Contact us | Book a free demo",
    description: "Tell us about your property and an A Haalo hotel software specialist will get back to you with a free personalised demo.",
    path: "/contact",
  });

  const [formState, setFormState] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");
  const honeypotRef = useRef(null);
  const successTimer = useRef(null);

  useEffect(() => () => clearTimeout(successTimer.current), []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const showSuccess = () => {
    setFormState(EMPTY_FORM);
    setErrors({});
    setStatus("success");
    clearTimeout(successTimer.current);
    successTimer.current = setTimeout(() => setStatus("idle"), 5000);
  };

  const send = async () => {
    // Spam bots fill the hidden field; humans never see it. Pretend success and send nothing.
    if (honeypotRef.current && honeypotRef.current.value) {
      showSuccess();
      return;
    }

    if (!FORM.accessKey && !import.meta.env.VITE_FORM_ENDPOINT) {
      setErrorMsg("The contact form is not connected yet. Please email us directly.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    setErrorMsg("");

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    try {
      const res = await fetch(FORM.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: FORM.accessKey,
          subject: `New enquiry from ${formState.fullName.trim()} (${formState.hotelName.trim()})`,
          from_name: "A Haalo website",
          fullName: formState.fullName.trim(),
          email: formState.email.trim(),
          phone: formState.phone.trim(),
          hotelName: formState.hotelName.trim(),
          message: formState.message.trim(),
        }),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) {
        throw new Error(data.message || "Request failed");
      }
      showSuccess();
    } catch (err) {
      setErrorMsg(
        err.name === "AbortError"
          ? "The request timed out. Please check your connection and try again."
          : "We could not send your message. Please try again."
      );
      setStatus("error");
    } finally {
      clearTimeout(timeout);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (status === "sending") return;
    const found = validate(formState);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      e.currentTarget.elements[first]?.focus();
      return;
    }
    send();
  };

  const sending = status === "sending";
  const fieldProps = (name) => ({
    name,
    value: formState[name],
    onChange: handleChange,
    disabled: sending,
    "aria-invalid": errors[name] ? "true" : undefined,
    "aria-describedby": errors[name] ? `err-${name}` : undefined,
  });
  const fieldError = (name) =>
    errors[name] ? <small className="ct-field-error" id={`err-${name}`}>{errors[name]}</small> : null;

  const contactMethods = [
    {
      label: "Sales & demo",
      lines: SITE.salesPhones.map((p) => ({ text: p.label, href: `tel:${p.tel}` })),
      note: "Mon-Sat, 9AM - 8PM",
    },
    {
      label: "Email",
      lines: [{ text: SITE.supportEmail, href: `mailto:${SITE.supportEmail}` }],
      note: "Reply within 24-48 hours",
    },
    {
      label: "WhatsApp",
      lines: [{ text: "Chat with us", href: SITE.whatsapp, external: true }],
      note: "Instant response",
    },
  ];

  return (
    <main className="page contact-page">
      <section className="ct-lux">
        <div className="ct-lux-form">
          <h1 className="ct-title">
            Contact <span>Us</span>
          </h1>
          <p className="ct-lead">Leave your details and we will get back to you as soon as we can.</p>

          {status === "success" && (
            <div className="ct-success" role="status">
              <CheckIcon />
              Thank you! Our hospitality consultant will contact you within 30 minutes.
            </div>
          )}

          {status === "error" && (
            <div className="ct-error" role="alert">
              <AlertIcon />
              <div>
                <p>{errorMsg}</p>
                <div className="ct-error-actions">
                  <button type="button" className="ct-retry" onClick={send}>Try again</button>
                  <a href={`mailto:${SITE.supportEmail}`}>or email {SITE.supportEmail}</a>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="ct-form" noValidate aria-busy={sending}>
            {/* Honeypot: hidden from people, bots tend to fill it */}
            <div className="ct-hp" aria-hidden="true">
              <label>
                Leave this field empty
                <input type="text" name="website" tabIndex={-1} autoComplete="off" ref={honeypotRef} />
              </label>
            </div>

            <label className="ct-field">
              <span className="ct-sr">Name</span>
              <input type="text" required autoComplete="name" placeholder="Name" {...fieldProps("fullName")} />
              {fieldError("fullName")}
            </label>
            <label className="ct-field">
              <span className="ct-sr">Email</span>
              <input type="email" required autoComplete="email" placeholder="Email" {...fieldProps("email")} />
              {fieldError("email")}
            </label>
            <label className="ct-field">
              <span className="ct-sr">Phone</span>
              <input type="tel" required autoComplete="tel" placeholder="Phone" {...fieldProps("phone")} />
              {fieldError("phone")}
            </label>
            <label className="ct-field">
              <span className="ct-sr">Hotel / Property Name</span>
              <input type="text" required autoComplete="organization" placeholder="Hotel / Property Name" {...fieldProps("hotelName")} />
              {fieldError("hotelName")}
            </label>
            <label className="ct-field">
              <span className="ct-sr">How can we help?</span>
              <textarea rows="2" maxLength={2000} placeholder="How can we help?" {...fieldProps("message")} />
              {fieldError("message")}
            </label>

            <button type="submit" className="ct-submit" disabled={sending}>
              {sending ? "Sending" : "Submit"}
            </button>
          </form>
        </div>

        <aside className="ct-lux-info">
          <div className="ct-info-inner">
            <p className="ct-kicker">Reach us directly</p>
            <h2 className="ct-info-title">
              We would love to <em>hear from you</em>
            </h2>

            <ul className="ct-list">
              {contactMethods.map((m) => (
                <li key={m.label} className="ct-item">
                  <span className="ct-item-label">{m.label}</span>
                  <span className="ct-item-body">
                    {m.lines.map((l) => (
                      <a
                        key={l.text}
                        href={l.href}
                        className="ct-item-link"
                        target={l.external ? "_blank" : undefined}
                        rel={l.external ? "noreferrer" : undefined}
                      >
                        {l.text}
                        <ArrowIcon />
                      </a>
                    ))}
                    <small>{m.note}</small>
                  </span>
                </li>
              ))}
              <li className="ct-item">
                <span className="ct-item-label">Office</span>
                <span className="ct-item-body">
                  <span className="ct-item-text">{SITE.address}</span>
                </span>
              </li>
            </ul>

            <p className="ct-promise">
              <CheckIcon /> Free personalised demo &nbsp;&middot;&nbsp; Callback within 30 minutes
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
}

export default Contact;
