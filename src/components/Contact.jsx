import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Instagram, Youtube, Facebook, ArrowUpRight, Send, Check, Phone } from "lucide-react";
import Reveal from "./Reveal";
import { PROFILE } from "../data/content";
import { TikTokIcon } from "./icons/TikTokIcon";

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent( 
      form.subject || `Collaboration inquiry from ${form.name}`
    );
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const inputClass =
    "w-full bg-charcoal/50 border border-charcoal-border px-4 py-3.5 text-sm text-ivory placeholder:text-smoke/60 focus:border-wine-light/50 outline-none transition-colors duration-300";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="text-[11px] uppercase tracking-[0.2em] text-smoke block mb-2">
            Name
          </label>
          <input id="name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder="Your name" className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className="text-[11px] uppercase tracking-[0.2em] text-smoke block mb-2">
            Email
          </label>
          <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="you@brand.com" className={inputClass} />
        </div>
      </div>
      <div>
        <label htmlFor="subject" className="text-[11px] uppercase tracking-[0.2em] text-smoke block mb-2">
          Subject
        </label>
        <input id="subject" name="subject" type="text" value={form.subject} onChange={handleChange} placeholder="Brand collaboration / Vehicle review / Promotion" className={inputClass} />
      </div>
      <div>
        <label htmlFor="message" className="text-[11px] uppercase tracking-[0.2em] text-smoke block mb-2">
          Message
        </label>
        <textarea id="message" name="message" required rows={5} value={form.message} onChange={handleChange} placeholder="Tell me about your brand and what you have in mind..." className={`${inputClass} resize-none`} />
      </div>
      <motion.button
        type="submit"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-wine-light text-void text-[12px] uppercase tracking-[0.2em] px-7 py-4 hover:bg-ivory transition-colors duration-300"
      >
        {sent ? (
          <>
            <Check size={15} /> Opening your email app
          </>
        ) : (
          <>
            <Send size={15} /> Send Inquiry
          </>
        )}
      </motion.button>
    </form>
  );
}

export default function Contact() {
  const socials = [
     { icon: Phone, label: "WhatsApp", value: "+977 9820624400", href: `https://wa.me/9779820624400` },
    { icon: Mail, label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
    { icon: Instagram, label: "Instagram", value: PROFILE.social.instagram.handle, href: PROFILE.social.instagram.url },
    { icon: TikTokIcon, label: "TikTok", value: PROFILE.social.tiktok.handle, href: PROFILE.social.tiktok.url },
    { icon: Youtube, label: "YouTube", value: PROFILE.social.youtube1.handle, href: PROFILE.social.youtube1.url },
    { icon: Youtube, label: "YouTube", value: PROFILE.social.youtube2.handle, href: PROFILE.social.youtube2.url },
    { icon: Facebook, label: "Facebook", value: PROFILE.social.facebook.handle, href: PROFILE.social.facebook.url },
  ];

  return (
    <section id="contact" className="relative py-24 sm:py-36 bg-charcoal/30">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <Reveal className="max-w-2xl mb-14 sm:mb-20">
          <p className="text-[12px] uppercase tracking-[0.3em] text-wine-light mb-5">
            Let's Work Together
          </p>
          <h2 className="font-display font-medium text-4xl sm:text-6xl leading-[0.98] tracking-tight">
            Ready to build <span className="italic">something real?</span>
          </h2>
          <p className="mt-6 text-base sm:text-lg text-smoke leading-relaxed">
            Open to brand collaborations, vehicle and product reviews, startup
            promotions, and digital marketing campaigns.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-[0.45fr,0.55fr] gap-6">
          <Reveal delay={0.1} className="space-y-3">
            {socials.map((s, i) => (
              <a
                key={`${s.label}-${i}`}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group flex items-center justify-between border border-charcoal-border bg-charcoal/30 px-6 py-5 hover:border-wine-light/40 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-white/[0.04] text-wine-light">
                    <s.icon size={17} strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-smoke">{s.label}</p>
                    <p className="text-ivory text-sm mt-0.5">{s.value}</p>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-smoke group-hover:text-wine-light group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
              </a>
            ))}
          </Reveal>

          <Reveal delay={0.2}>
            <div className="glass-card p-6 sm:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
