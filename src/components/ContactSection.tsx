import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, CheckCircle2, MessageSquare } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-white relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rotary-light text-rotary-navy text-xs font-bold uppercase tracking-wider mb-3"
          >
            <MessageSquare className="w-3.5 h-3.5 text-rotary-ocean" />
            <span>REACH OUT TO US</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-rotary-navy font-serif tracking-tight mb-4"
          >
            Contact Rotary Club
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-base sm:text-lg leading-relaxed"
          >
            Have a question, initiative proposal, or wish to connect with our board? We would love to hear from you.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Info Card Column */}
          <div className="lg:col-span-5 bg-rotary-navy text-white rounded-3xl p-8 sm:p-10 shadow-xl relative overflow-hidden space-y-8">
            <div className="space-y-3">
              <h3 className="font-serif font-bold text-2xl text-white">Rotary Community Hall</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Vengurla, Sindhudurg District, Maharashtra State, India - 416516
              </p>
            </div>

            <div className="space-y-6 pt-4 border-t border-white/10 text-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-rotary-gold shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs uppercase tracking-wider">Location</h4>
                  <p className="text-slate-300 text-xs mt-0.5">Near Sagareshwar Beach Rd, Vengurla Port Area</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-rotary-sky shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs uppercase tracking-wider">Phone Contacts</h4>
                  <p className="text-slate-300 text-xs mt-0.5">+91 98221 54321 (President)</p>
                  <p className="text-slate-300 text-xs">+91 94220 87654 (Secretary)</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-rotary-gold shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs uppercase tracking-wider">Official Email</h4>
                  <p className="text-slate-300 text-xs mt-0.5">contact@rotaryvengurla.org</p>
                  <p className="text-slate-300 text-xs">secretary@rotaryvengurla.org</p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-white/10 rounded-2xl border border-white/10 text-xs text-slate-300">
              🗓️ <strong>Weekly Assembly:</strong> Every Thursday at 7:30 PM at Rotary Hall, Vengurla.
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7 bg-slate-50 rounded-3xl p-8 sm:p-10 border border-slate-100 shadow-sm text-left">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-serif font-bold text-2xl text-rotary-navy">Message Sent Successfully!</h3>
                <p className="text-slate-600 text-sm max-w-md mx-auto">
                  Thank you for contacting Rotary Club of Vengurla. A representative will get back to you shortly at <strong>{formData.email}</strong>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Your Full Name</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Anand Rane"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-rotary-ocean"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Email Address</label>
                    <input
                      required
                      type="email"
                      placeholder="anand@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-rotary-ocean"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Phone Number</label>
                    <input
                      required
                      type="tel"
                      placeholder="+91 98000 00000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-rotary-ocean"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Subject</label>
                    <input
                      required
                      type="text"
                      placeholder="Inquiry / Volunteering / General"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-rotary-ocean"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Your Message</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-rotary-ocean"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-rotary-navy hover:bg-rotary-ocean text-white font-bold rounded-2xl text-xs sm:text-sm tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg transition"
                >
                  <Send className="w-4 h-4 text-rotary-gold" /> Send Message
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
