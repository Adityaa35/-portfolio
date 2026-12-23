
"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  Globe,
} from "lucide-react";
import { CONTACT_DATA } from "@/lib/data";

function FloatingInput({
  label,
  type = "text",
  name,
}: {
  label: string;
  type?: string;
  name: string;
}) {
  return (
    <div className="form-group">
      <input type={type} name={name} placeholder=" " required />
      <label>{label}</label>
    </div>
  );
}

function FloatingTextarea({
  label,
  name,
}: {
  label: string;
  name: string;
}) {
  return (
    <div className="form-group">
      <textarea name={name} rows={5} placeholder=" " required />
      <label>{label}</label>
    </div>
  );
}

function InfoItem({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 rounded-xl glass border border-accent-cyan/20 flex items-center justify-center text-accent-cyan shrink-0">
        <Icon size={18} />
      </div>

      <div>
        <p className="text-xs text-slate-600 uppercase tracking-wider mb-0.5">
          {label}
        </p>
        <p className="text-sm text-slate-300">{value}</p>
      </div>
    </div>
  );
}

type State = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [state, setState] = useState<State>("idle");

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    setState("sending");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(Object.fromEntries(formData)),
      });

      if (!response.ok) {
        throw new Error("Message could not be sent");
      }

      setState("sent");
      form.reset();

      setTimeout(() => {
        setState("idle");
      }, 3500);
    } catch (error) {
      console.error("Contact form error:", error);
      setState("error");
    }
  };

  const socials = [
    {
      icon: Github,
      href:
        CONTACT_DATA.socials.find((s) => s.icon === "github")?.href ?? "#",
    },
    {
      icon: Linkedin,
      href:
        CONTACT_DATA.socials.find((s) => s.icon === "linkedin")?.href ?? "#",
    },
    {
      icon: Globe,
      href:
        CONTACT_DATA.socials.find((s) => s.icon === "globe")?.href ?? "#",
    },
  ];

  return (
    <section id="contact" className="py-28 px-6 bg-bg-secondary">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs text-accent-cyan tracking-[0.3em] uppercase font-mono">
            05. Contact
          </span>

          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-3">
            Let&apos;s Connect
          </h2>

          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            I&apos;m actively looking for internship / freelance opportunities.
            Drop a message and I&apos;ll get back within 24 hours.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="flex flex-col gap-7 mb-10">
              <InfoItem
                icon={Mail}
                label="Email"
                value={CONTACT_DATA.email}
              />

              <InfoItem
                icon={Phone}
                label="Phone"
                value={CONTACT_DATA.phone}
              />

              <InfoItem
                icon={MapPin}
                label="Location"
                value={CONTACT_DATA.location}
              />
            </div>

            {/* Social Buttons */}
            <div className="flex gap-4">
              {socials.map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full glass border border-white/5 flex items-center justify-center text-slate-400 hover:text-accent-cyan hover:border-accent-cyan/30 transition-all"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form
              onSubmit={handleSubmit}
              className="glass border border-white/5 rounded-2xl p-8 flex flex-col gap-5"
            >
              <FloatingInput label="Your Name" name="name" />

              <FloatingInput
                label="Email Address"
                type="email"
                name="email"
              />

              <FloatingInput label="Subject" name="subject" />

              <FloatingTextarea label="Message" name="message" />

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={state === "sending"}
                className={`relative overflow-hidden flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition-all ${
                  state === "sent"
                    ? "bg-accent-green text-bg-primary"
                    : state === "error"
                    ? "bg-red-500 text-white"
                    : "bg-gradient-to-r from-accent-cyan to-accent-violet text-bg-primary"
                }`}
              >
                {state === "idle" && (
                  <>
                    <Send size={16} />
                    Send Message

                    <span className="absolute inset-0 w-1/3 bg-white/10 skew-x-12 -translate-x-full group-hover:translate-x-[400%] transition-transform duration-700" />
                  </>
                )}

                {state === "sending" && (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-bg-primary/30 border-t-bg-primary rounded-full animate-spin" />
                    Sending...
                  </span>
                )}

                {state === "sent" && "✓ Message Sent!"}

                {state === "error" && "✕ Failed to send. Please try again."}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
