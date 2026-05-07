import { motion } from "framer-motion";
import { useState } from "react";
import { FiMail, FiGithub, FiLinkedin, FiSend } from "react-icons/fi";
import InteractiveTilt from "./InteractiveTilt";

const contacts = [
  {
    title: "Email",
    display: "Send an email",
    href: "mailto:kishan.098chauhan@gmail.com",
    icon: FiMail,
  },
  {
    title: "GitHub",
    display: "Open GitHub profile",
    href: "https://github.com/kisnn22",
    icon: FiGithub,
  },
  {
    title: "LinkedIn",
    display: "Open LinkedIn profile",
    href: "https://linkedin.com/in/kishan-chauhan-a77758292",
    icon: FiLinkedin,
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [statusMessage, setStatusMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage("");

    const { name, email, subject, message } = formData;
    const missingFields = [];

    if (!name.trim()) missingFields.push("name");
    if (!email.trim()) missingFields.push("email");
    if (!subject.trim()) missingFields.push("subject");

    if (missingFields.length > 0) {
      const fieldList = missingFields.join(", ");
      const alertMessage = `Please fill in the following required field${missingFields.length > 1 ? "s" : ""}: ${fieldList}.`;
      alert(alertMessage);
      setStatusMessage(alertMessage);
      return;
    }

    setIsSending(true);

    try {
      const payload = {
        name,
        email,
        subject: subject.trim() || "Portfolio Inquiry",
        message,
        _replyto: email,
        _subject: subject.trim() || "Portfolio Inquiry",
        _captcha: "false",
      };

      const response = await fetch("https://formsubmit.co/ajax/kishan.098chauhan@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatusMessage("Message sent successfully. Thank you — I will get back to you soon.");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatusMessage("Unable to send the message right now. Please try again in a moment.");
      }
    } catch {
      setStatusMessage("Unable to send the message right now. Please try again in a moment.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="relative px-6 py-24 sm:px-10 lg:px-16">
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-4xl font-bold text-white md:text-5xl lg:text-6xl">Contact</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300 leading-relaxed">
            I’m available for full-stack development work, product teams, and business-focused web applications.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <InteractiveTilt
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="rounded-[32px] border border-white/10 bg-[#071730]/75 p-8 shadow-2xl shadow-slate-950/20 backdrop-blur-xl"
            maxTilt={8}
          >
            <p className="text-sm uppercase tracking-[0.28em] text-sky-300">Contact Details</p>
            <div className="mt-8 space-y-4">
              {contacts.map((item) => (
                <InteractiveTilt
                  as="a"
                  key={item.title}
                  href={item.href}
                  target={item.title !== "Email" ? "_blank" : "_self"}
                  rel={item.title !== "Email" ? "noopener noreferrer" : undefined}
                  whileHover={{ y: -4 }}
                  className="group flex items-center gap-4 rounded-3xl border border-cyan-500/15 bg-[#020917]/80 px-5 py-4 text-sm text-slate-200 transition hover:border-cyan-300/30 hover:bg-cyan-500/10"
                  maxTilt={6}
                >
                  <item.icon size={18} className="text-cyan-300" />
                  <div>
                    <p className="font-semibold text-white">{item.title}</p>
                    <p className="text-slate-400">{item.display}</p>
                  </div>
                </InteractiveTilt>
              ))}
            </div>
          </InteractiveTilt>

          <InteractiveTilt
            as="form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            whileHover={{ y: -8 }}
            className="rounded-[32px] border border-cyan-500/15 bg-[#071730]/80 p-8 shadow-2xl shadow-sky-500/10 backdrop-blur-xl"
            maxTilt={8}
          >
            <p className="text-sm uppercase tracking-[0.28em] text-sky-300">Contact Form</p>
            <h3 className="mt-4 text-3xl font-bold text-white">Contact Me</h3>
            <p className="mt-3 text-slate-300 leading-relaxed">Use the form below to share details about your project, timeline, or product vision.</p>

            <div className="mt-8 grid gap-4">
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="input-glass"
              />
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                type="email"
                className="input-glass"
              />
              <input
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject"
                className="input-glass"
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                rows={5}
                className="input-glass resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 via-violet-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition-all duration-300 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70"
            >
              <FiSend size={18} /> {isSending ? "Sending..." : "Contact Me"}
            </button>
            {statusMessage && (
              <p className="mt-4 text-sm text-slate-300">{statusMessage}</p>
            )}
          </InteractiveTilt>
        </div>
      </div>
    </section>
  );
}
