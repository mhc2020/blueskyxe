import { useState } from "react";
import RevealSection from "./RevealSection";

const ContactSection = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
    setStatus("");
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (!form.email.trim() && !form.phone.trim()) {
      newErrors.contact = "Provide at least email or phone.";
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      setStatus("");
      return;
    }

    console.log("Contact form submitted:", form);
    setStatus("Thanks! We’ll get back to you soon.");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <RevealSection id="contact" className="mt-16 scroll-mt-24">
      <div className="grid gap-8 rounded-3xl bg-slate-900/80 p-6 shadow-soft sm:grid-cols-[1.1fr,1fr] sm:p-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-50 sm:text-3xl">
            Contact the Builder
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            Ready to start your project or have questions? Share a few details
            and we’ll reach out soon.
          </p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-200">
                Name *
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-50 outline-none transition focus:border-primary focus:ring-1 focus:ring-primary"
                placeholder="Your full name"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-200">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-50 outline-none transition focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-200">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-50 outline-none transition focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
            </div>
            {errors.contact && (
              <p className="text-xs text-rose-400">{errors.contact}</p>
            )}

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-200">
                Message (optional)
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={4}
                className="w-full rounded-xl border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-50 outline-none transition focus:border-primary focus:ring-1 focus:ring-primary"
                placeholder="Tell us about your project..."
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-soft transition hover:bg-primary-dark"
            >
              Submit
            </button>

            {status && (
              <p className="text-xs font-medium text-emerald-400">{status}</p>
            )}
          </form>
        </div>

        <div className="space-y-4 rounded-2xl bg-gradient-to-br from-primary/20 via-slate-900 to-slate-950 p-4 text-sm text-slate-100">
          <h3 className="text-sm font-semibold text-slate-50">
            Why build with us?
          </h3>
          <ul className="space-y-2 text-xs text-slate-200">
            <li>• Transparent timelines and budgets.</li>
            <li>• High-quality materials and craftsmanship.</li>
            <li>• Personalized design and regular progress updates.</li>
            <li>• Local team with deep community roots.</li>
          </ul>
          <div className="mt-4 text-xs text-slate-300">
            <p>Office: 123 Builders Lane, Regina, SK</p>
            <p>Phone: (306) 555-0123</p>
            <p>Email: hello@skylinebuilders.ca</p>
          </div>
        </div>
      </div>
    </RevealSection>
  );
};
export default ContactSection;
