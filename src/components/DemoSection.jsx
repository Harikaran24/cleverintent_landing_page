import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE_CONFIG } from '../data/site';
import { Reveal } from './MotionPrimitives';

const ERROR_MESSAGES = {
  name: 'Please tell us your name.',
  phone: 'Please add a WhatsApp number we can reply on.',
  org: 'Please add your organisation name.',
  ind: 'Please choose your industry.',
};

export default function DemoSection({ data }) {
  const [values, setValues] = useState({
    name: '',
    phone: '',
    org: '',
    ind: data.defaultIndustry || '',
    msg: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedText, setSubmittedText] = useState('');

  const nameRef = useRef(null);
  const phoneRef = useRef(null);
  const orgRef = useRef(null);
  const indRef = useRef(null);
  const waLinkRef = useRef(null);

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      ind: data.defaultIndustry || '',
    }));
    setErrors({});
    setSubmittedText('');
  }, [data.defaultIndustry]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const refs = { name: nameRef, phone: phoneRef, org: orgRef, ind: indRef };
    const nextErrors = {};
    let firstInvalidKey = null;

    ['name', 'phone', 'org', 'ind'].forEach((key) => {
      const trimmed = values[key].trim();
      let msg = trimmed ? '' : ERROR_MESSAGES[key];
      if (key === 'phone' && trimmed && trimmed.replace(/\D/g, '').length < 10) {
        msg = 'Please enter a full phone number.';
      }
      if (msg) {
        nextErrors[key] = msg;
        if (!firstInvalidKey) firstInvalidKey = key;
      }
    });

    setErrors(nextErrors);
    if (firstInvalidKey) {
      refs[firstInvalidKey]?.current?.focus();
      return;
    }

    const name = values.name.trim();
    const phone = values.phone.trim();
    const org = values.org.trim();
    const ind = values.ind.trim();
    const msg = values.msg.trim();

    const text =
      `Hi CleverIntent, I would like a demo.\n` +
      `Name: ${name}\n` +
      `WhatsApp: ${phone}\n` +
      `Organisation: ${org}\n` +
      `Industry: ${ind}` +
      (msg ? `\nNote: ${msg}` : '');

    setSubmittedText(text);
    requestAnimationFrame(() => {
      waLinkRef.current?.focus();
    });
  };

  const handleEdit = () => {
    setSubmittedText('');
    requestAnimationFrame(() => {
      nameRef.current?.focus();
    });
  };

  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
    submittedText
  )}`;

  return (
    <section className="band dark" id="demo">
      <div className="wrap">
        <Reveal className="demo-shell split">
          <div>
            <span className="eyebrow">
              <span className="pulse-dot" />
              WhatsApp +91 98855 66566
            </span>
            <h2 style={{ marginTop: 14 }}>{data.heading}</h2>
            <p className="lead" style={{ marginTop: 14 }}>
              {data.lead}
            </p>
            <div className="demo-channels">
              <a
                className="demo-chip"
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp {SITE_CONFIG.whatsappDisplay}
              </a>
              <a
                className="demo-chip"
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </div>
          </div>

          <div>
            <AnimatePresence mode="wait">
              {!submittedText ? (
                <motion.form
                  key="form"
                  className="demo-form"
                  id="demoForm"
                  noValidate
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="row2">
                    <div>
                      <label htmlFor="f-name">Your name</label>
                      <input
                        ref={nameRef}
                        id="f-name"
                        name="name"
                        autoComplete="name"
                        required
                        value={values.name}
                        onChange={handleChange}
                      />
                      <p className="err" id="e-name" role="alert">
                        {errors.name || ''}
                      </p>
                    </div>

                    <div>
                      <label htmlFor="f-phone">WhatsApp number</label>
                      <input
                        ref={phoneRef}
                        id="f-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        inputMode="tel"
                        required
                        value={values.phone}
                        onChange={handleChange}
                      />
                      <p className="err" id="e-phone" role="alert">
                        {errors.phone || ''}
                      </p>
                    </div>
                  </div>

                  <div className="row2">
                    <div>
                      <label htmlFor="f-org">Organisation</label>
                      <input
                        ref={orgRef}
                        id="f-org"
                        name="org"
                        autoComplete="organization"
                        required
                        value={values.org}
                        onChange={handleChange}
                      />
                      <p className="err" id="e-org" role="alert">
                        {errors.org || ''}
                      </p>
                    </div>

                    <div>
                      <label htmlFor="f-ind">Industry</label>
                      <select
                        ref={indRef}
                        id="f-ind"
                        name="ind"
                        required
                        value={values.ind}
                        onChange={handleChange}
                      >
                        <option value="">Choose one</option>
                        {SITE_CONFIG.industries.map((ind) => (
                          <option key={ind} value={ind}>
                            {ind}
                          </option>
                        ))}
                      </select>
                      <p className="err" id="e-ind" role="alert">
                        {errors.ind || ''}
                      </p>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="f-msg">Anything we should know? (optional)</label>
                    <textarea
                      id="f-msg"
                      name="msg"
                      value={values.msg}
                      onChange={handleChange}
                    />
                  </div>

                  <button className="btn mint" type="submit" style={{ justifySelf: 'start' }}>
                    Continue on WhatsApp
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="done"
                  className="done"
                  id="done"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3>Almost done</h3>
                  <pre id="summary">{submittedText}</pre>
                  <a
                    ref={waLinkRef}
                    className="btn mint"
                    id="waLink"
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open WhatsApp to send
                  </a>
                  <p className="done-edit">
                    <button type="button" id="editBtn" onClick={handleEdit}>
                      Edit details
                    </button>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
