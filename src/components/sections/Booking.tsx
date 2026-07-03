"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const services = [
  "Teeth Whitening",
  "Root Canal",
  "Braces / Aligners",
  "Dental Implants",
  "Pediatric Dentistry",
  "Cleaning & Scaling",
  "Veneers & Bonding",
  "Emergency Dental",
  "Other / General Checkup",
];

export default function Booking() {
  const [form, setForm] = useState({ name: "", phone: "", service: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: "YOUR_WEB3FORMS_KEY", // Replace with real key from web3forms.com
          subject: `New Dental Appointment Request — ${form.service}`,
          from_name: form.name,
          ...form,
        }),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", phone: "", service: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const waMessage = `Hi%2C+my+name+is+${encodeURIComponent(form.name || "a patient")}+and+I%27d+like+to+book+an+appointment+for+${encodeURIComponent(form.service || "dental care")}`;

  return (
    <section id="booking" className="section-padding bg-white">
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14 max-w-2xl mx-auto"
        >
          <p className="section-label mb-3">Get In Touch</p>
          <h2 className="section-title text-3xl md:text-4xl mb-4">
            Book Your Appointment{" "}
            <span className="text-primary-brand">Today</span>
          </h2>
          <p className="font-inter text-body-md text-on-surface/60">
            Choose the way that works best for you — fill in the form or reach us
            directly on WhatsApp for an instant response.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="bg-surface-low rounded-2xl p-8 border border-outline/10 shadow-card">
              <h3 className="font-sora font-semibold text-secondary-navy text-xl mb-6">
                Send us a message
              </h3>

              {status === "success" ? (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-12"
                >
                  <div className="text-5xl mb-4">✅</div>
                  <h4 className="font-sora font-bold text-secondary-navy text-xl mb-2">
                    Message Received!
                  </h4>
                  <p className="font-inter text-body-md text-on-surface/60">
                    We&apos;ll confirm your appointment within 2 hours. Check WhatsApp for updates.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="btn-primary mt-6"
                  >
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  {/* Name */}
                  <div>
                    <label className="font-inter text-label-md text-on-surface mb-1.5 block">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Ayesha Khan"
                      className="w-full bg-white border border-outline/20 rounded-lg px-4 py-3 font-inter text-body-md text-on-surface placeholder:text-on-surface/30 focus:outline-none focus:border-primary-brand focus:shadow-teal transition-all duration-200"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="font-inter text-label-md text-on-surface mb-1.5 block">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      placeholder="+92 300 0000000"
                      className="w-full bg-white border border-outline/20 rounded-lg px-4 py-3 font-inter text-body-md text-on-surface placeholder:text-on-surface/30 focus:outline-none focus:border-primary-brand focus:shadow-teal transition-all duration-200"
                    />
                  </div>

                  {/* Service */}
                  <div>
                    <label className="font-inter text-label-md text-on-surface mb-1.5 block">
                      Service Needed
                    </label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full bg-white border border-outline/20 rounded-lg px-4 py-3 font-inter text-body-md text-on-surface focus:outline-none focus:border-primary-brand focus:shadow-teal transition-all duration-200"
                    >
                      <option value="">Select a service…</option>
                      {services.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="font-inter text-label-md text-on-surface mb-1.5 block">
                      Message (optional)
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Tell us about your concern or preferred timing…"
                      className="w-full bg-white border border-outline/20 rounded-lg px-4 py-3 font-inter text-body-md text-on-surface placeholder:text-on-surface/30 focus:outline-none focus:border-primary-brand focus:shadow-teal transition-all duration-200 resize-none"
                    />
                  </div>

                  {status === "error" && (
                    <p className="font-inter text-sm text-error bg-error/5 border border-error/20 rounded-lg px-4 py-2">
                      Something went wrong. Please try WhatsApp instead.
                    </p>
                  )}

                  <motion.button
                    type="submit"
                    disabled={status === "loading"}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-primary justify-center py-4 text-base disabled:opacity-60"
                  >
                    {status === "loading" ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="40" strokeDashoffset="10" /></svg>
                        Sending…
                      </span>
                    ) : "Send Appointment Request"}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Right side: WhatsApp + Map + Hours */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            {/* WhatsApp direct CTA */}
            <a
              href={`https://wa.me/923001234567?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-[#25D366]/10 border border-[#25D366]/30 rounded-2xl p-6 hover:bg-[#25D366]/15 transition-all duration-200 group"
            >
              <div className="w-14 h-14 bg-[#25D366] rounded-xl flex items-center justify-center flex-shrink-0 shadow-[0_4px_16px_rgba(37,211,102,0.3)] group-hover:scale-105 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="w-8 h-8 fill-white">
                  <path d="M16 3C8.82 3 3 8.82 3 16c0 2.44.67 4.73 1.84 6.7L3 29l6.48-1.8A13 13 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3z"/>
                </svg>
              </div>
              <div>
                <p className="font-sora font-bold text-secondary-navy text-lg">Chat on WhatsApp</p>
                <p className="font-inter text-body-md text-on-surface/60">
                  Get an instant reply · Usually responds in &lt;5 min
                </p>
                <p className="font-inter text-label-md text-[#25D366] mt-1">+92 300 123 4567</p>
              </div>
            </a>

            {/* Call */}
            <a
              href="tel:+923001234567"
              className="flex items-center gap-4 bg-primary/5 border border-primary/20 rounded-2xl p-6 hover:bg-primary/10 transition-all duration-200 group"
            >
              <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center flex-shrink-0 text-white text-2xl group-hover:scale-105 transition-transform shadow-teal">
                📞
              </div>
              <div>
                <p className="font-sora font-bold text-secondary-navy text-lg">Call Us Directly</p>
                <p className="font-inter text-label-md text-primary mt-1">+92 300 123 4567</p>
                <p className="font-inter text-body-md text-on-surface/60">Mon–Sat · 9am to 8pm</p>
              </div>
            </a>

            {/* Google Map */}
            <div className="rounded-2xl overflow-hidden shadow-card border border-outline/10 h-52">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13608.949438882!2d74.3220!3d31.5204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDMxJzEzLjQiTiA3NMKwMTknMTkuMiJF!5e0!3m2!1sen!2spk!4v1690000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Modern Mint Dental Care Location"
              />
            </div>

            {/* Working hours */}
            <div className="bg-surface-low rounded-2xl p-6 border border-outline/10">
              <h4 className="font-sora font-semibold text-secondary-navy mb-4 flex items-center gap-2">
                <span>🕘</span> Working Hours
              </h4>
              <div className="space-y-2">
                {[
                  { day: "Monday – Friday", hours: "9:00 AM – 8:00 PM" },
                  { day: "Saturday", hours: "10:00 AM – 5:00 PM" },
                  { day: "Sunday", hours: "Emergency Only" },
                ].map((h) => (
                  <div key={h.day} className="flex justify-between font-inter text-body-md">
                    <span className="text-on-surface/65">{h.day}</span>
                    <span className="font-medium text-secondary-navy">{h.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
