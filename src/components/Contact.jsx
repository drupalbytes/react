import React, { useState } from "react";
import {
  BsEnvelopeFill,
  BsTelephoneFill,
  BsGeoAltFill,
  BsChevronRight,
  BsGithub,
  BsLinkedin,
  BsInstagram,
  BsYoutube,
  BsCheckCircleFill,
  BsXCircleFill,
} from "react-icons/bs";

const contactDetails = [
  {
    icon: <BsEnvelopeFill className="text-primary text-lg" />,
    label: "Email",
    value: "smith.ranjan07@gmail.com",
    href: "mailto:smith.ranjan07@gmail.com",
  },
  {
    icon: <BsTelephoneFill className="text-cyanAccent text-lg" />,
    label: "Phone",
    value: "+91 9709599398",
    href: "tel:+919709599398",
  },
  {
    icon: <BsGeoAltFill className="text-emerald-400 text-lg" />,
    label: "Location",
    value: "Jagat Apartment, Near Patna Zoo, Bihar, India",
    href: null,
  },
];

const socials = [
  { icon: <BsGithub size={18} />, href: "https://github.com/drupalbytes", label: "GitHub" },
  { icon: <BsLinkedin size={18} />, href: "https://in.linkedin.com/in/ranjan07", label: "LinkedIn" },
  { icon: <BsInstagram size={18} />, href: "https://www.instagram.com/smithranjan07", label: "Instagram" },
  { icon: <BsYoutube size={18} />, href: "https://www.youtube.com/@smithranjan07", label: "YouTube" },
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ loading: false });
  const [modal, setModal] = useState({ open: false, type: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true });
    try {
      const res = await fetch("https://formspree.io/f/mojykgwv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setFormData({ name: "", email: "", message: "" });
        setModal({ open: true, type: "success", message: "Message sent successfully! I'll get back to you soon." });
      } else {
        throw new Error();
      }
    } catch {
      setModal({ open: true, type: "error", message: "Something went wrong. Please try again later." });
    } finally {
      setStatus({ loading: false });
    }
  };

  return (
    <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Consistent Section Title with Side Gradient Lines */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-4 mb-2">
          <span className="h-[2px] w-10 sm:w-16 bg-gradient-to-r from-transparent to-primary rounded-full"></span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Contact Me</h2>
          <span className="h-[2px] w-10 sm:w-16 bg-gradient-to-l from-transparent to-primary rounded-full"></span>
        </div>
        <p className="text-gray-400">Have a project in mind? Let&apos;s talk.</p>
      </div>

      {/* Main Contact Card */}
      <div className="bg-cardBg border border-gray-800/80 rounded-3xl p-6 sm:p-10 md:p-12 shadow-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left: Info & Socials */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              {contactDetails.map((item, idx) => (
                <div key={idx} className="flex items-start gap-4 group">
                  <div className="p-3 rounded-xl bg-darkBg border border-gray-800/80 group-hover:border-primary/50 transition-colors shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-gray-400 mb-0.5">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-white font-medium hover:text-primary transition-colors break-all"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-white font-medium leading-relaxed">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-gray-800/80">
              <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-4">
                Find Me On
              </p>
              <div className="flex gap-3">
                {socials.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="p-3 bg-darkBg text-gray-300 rounded-xl hover:bg-primary hover:text-white transition-all border border-gray-700/70 hover:-translate-y-0.5"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  name="name"
                  type="text"
                  placeholder="Your Name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-darkBg border border-gray-700/70 rounded-xl py-3.5 px-5 text-white placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 transition-all"
                />
                <input
                  name="email"
                  type="email"
                  placeholder="Your Email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-darkBg border border-gray-700/70 rounded-xl py-3.5 px-5 text-white placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 transition-all"
                />
              </div>
              <textarea
                name="message"
                rows="5"
                placeholder="Tell me about your project..."
                required
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-darkBg border border-gray-700/70 rounded-xl py-3.5 px-5 text-white placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 transition-all resize-none"
              />
              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  disabled={status.loading}
                  className="contact-submit w-full sm:w-auto justify-center bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-60 text-white px-8 py-3.5 rounded-xl transition-all flex items-center gap-2 font-semibold shadow-lg shadow-purple-500/20"
                >
                  {status.loading ? "Sending..." : "Send Message"}
                  <BsChevronRight />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Success/Error Modal */}
      {modal.open && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50 p-4 backdrop-blur-sm">
          <div className="bg-cardBg border border-gray-800/80 rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl">
            <div className="flex justify-center mb-4">
              {modal.type === "success" ? (
                <BsCheckCircleFill className="text-emerald-400 text-5xl" />
              ) : (
                <BsXCircleFill className="text-rose-400 text-5xl" />
              )}
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">
              {modal.type === "success" ? "Success!" : "Oops!"}
            </h3>
            <p className="text-gray-400 mb-6 text-sm leading-relaxed">{modal.message}</p>
            <button
              onClick={() => setModal({ ...modal, open: false })}
              className="contact-submit w-full bg-primary text-white py-3 rounded-xl font-semibold hover:bg-purple-600 transition-all"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Contact;