import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const validate = () => {
    const found = {};
    if (!form.name.trim()) found.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) found.email = "Enter a valid email address.";
    if (form.message.trim().length < 10) found.message = "Write at least 10 characters.";
    return found;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const found = validate();
    setErrors(found);

    if (Object.keys(found).length === 0) {
      // No server is connected in this demo, so we only show a confirmation.
      setSent(true);
      setForm({ name: "", email: "", message: "" });
    }
  };

  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="container contact">
        <div>
          <h2 id="contact-title">Contact the web team</h2>
          <p>Need a page, a fix or a new idea built? Send us a message.</p>

          {/* Lazy loaded image: the browser downloads it only when it is near the screen */}
          <img
            src="/assets/campaign.svg"
            alt="Sketch of a dashboard with a rising line chart"
            width="640"
            height="400"
            loading="lazy"
            decoding="async"
            className="contact__image"
          />
        </div>

        <form onSubmit={handleSubmit} noValidate className="form">
          <div className="field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && <p className="error" id="name-error">{errors.name}</p>}
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && <p className="error" id="email-error">{errors.email}</p>}
          </div>

          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              value={form.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
            />
            {errors.message && <p className="error" id="message-error">{errors.message}</p>}
          </div>

          <button type="submit" className="btn btn--primary">
            Send message
          </button>

          {/* role="status" makes screen readers announce this message */}
          <p className="success" role="status">
            {sent ? "Message sent. The web team will reply soon." : ""}
          </p>
        </form>
      </div>
    </section>
  );
}

export default Contact;
