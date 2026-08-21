import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, CheckCircle2, Calendar, MapPin, ShieldCheck, Mail, Phone, Users, Send } from 'lucide-react';
import { Project, EventItem, Leader, NewsItem, allMembersList } from '../data/content';

/* =========================================================
   1. DONATE MODAL
   ========================================================= */
interface DonateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DonateModal: React.FC<DonateModalProps> = ({ isOpen, onClose }) => {
  const [amount, setAmount] = useState<string>('1000');
  const [customAmount, setCustomAmount] = useState<string>('');
  const [cause, setCause] = useState<string>('General Vengurla Community Fund');
  const [donorName, setDonorName] = useState<string>('');
  const [donorEmail, setDonorEmail] = useState<string>('');
  const [donorPhone, setDonorPhone] = useState<string>('');
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  const presetAmounts = ['500', '1000', '2500', '5000'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
  };

  const handleReset = () => {
    setIsSuccess(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative max-w-lg w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-100 my-8"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-rotary-navy to-rotary-ocean p-6 text-white relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-rotary-gold/20 text-rotary-gold rounded-full text-xs font-bold uppercase mb-2">
              <Heart className="w-3.5 h-3.5 fill-rotary-gold" /> Support Vengurla
            </div>
            <h3 className="font-serif font-bold text-2xl">Donate to Rotary Vengurla</h3>
            <p className="text-xs text-slate-200 mt-1">100% of donations directly empower coastal community service projects.</p>
          </div>

          {isSuccess ? (
            <div className="p-8 text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="font-serif text-2xl font-bold text-rotary-navy">Thank You for Your Generosity!</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                Your pledge of <strong>₹{customAmount || amount}</strong> for <em>"{cause}"</em> from <strong>{donorName}</strong> has been received. Our Rotary Treasurer will send the official 80G tax benefit receipt to <strong>{donorEmail}</strong> ({donorPhone}).
              </p>
              <button
                onClick={handleReset}
                className="w-full py-3.5 bg-rotary-navy text-white rounded-2xl font-bold text-sm tracking-wider uppercase hover:bg-rotary-ocean transition"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 space-y-5 text-left">
              {/* Preset Amounts */}
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-2">Select Donation Amount (₹)</label>
                <div className="grid grid-cols-4 gap-2 mb-2">
                  {presetAmounts.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        setAmount(amt);
                        setCustomAmount('');
                      }}
                      className={`py-2 text-sm font-bold rounded-xl border transition ${
                        amount === amt && !customAmount
                          ? 'bg-rotary-navy text-rotary-gold border-rotary-navy shadow'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      ₹{amt}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  placeholder="Or enter custom amount in ₹"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    setAmount('');
                  }}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-rotary-ocean"
                />
              </div>

              {/* Cause Selection */}
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Target Cause / Initiative</label>
                <select
                  value={cause}
                  onChange={(e) => setCause(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:border-rotary-ocean"
                >
                  <option>General Vengurla Community Fund</option>
                  <option>Vengurla Mangrove Restoration & Coast</option>
                  <option>Free Rural Health Camps & Eye Surgeries</option>
                  <option>Digital E-Learning for Primary Schools</option>
                  <option>Blood Donation & Emergency Reserve</option>
                </select>
              </div>

              {/* Personal Details */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rtn. Rajesh Sharma"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-rotary-ocean"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="name@domain.com"
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-rotary-ocean"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98220 00000"
                      value={donorPhone}
                      onChange={(e) => setDonorPhone(e.target.value)}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-rotary-ocean"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-rotary-gold via-amber-400 to-amber-500 text-slate-950 font-bold rounded-2xl text-sm tracking-wider uppercase shadow-xl hover:shadow-amber-400/30 transition transform hover:-translate-y-0.5"
              >
                Proceed to Secure Payment (₹{customAmount || amount || '1000'})
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 font-medium pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>80G Tax Exemption Eligible • Secure SSL Encrypted</span>
              </div>
            </form>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
};


/* =========================================================
   2. PROJECT DETAIL MODAL
   ========================================================= */
export const ProjectModal: React.FC<{ project: Project | null; onClose: () => void }> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative max-w-2xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl my-8 border border-slate-100"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 hover:bg-black text-white transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative h-64 sm:h-72 w-full">
            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-rotary-navy via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="px-3 py-1 bg-rotary-gold text-slate-950 text-xs font-bold uppercase rounded-full inline-block mb-2">
                {project.category}
              </span>
              <h3 className="font-serif font-bold text-2xl sm:text-3xl">{project.title}</h3>
              <p className="text-xs text-slate-200 flex items-center gap-1.5 mt-1">
                <MapPin className="w-3.5 h-3.5 text-rotary-gold" /> {project.location}
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-4 text-left">
            <div className="flex items-center gap-4 py-3 px-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs font-semibold text-slate-700">
              <div>
                <span className="text-slate-400 uppercase text-[10px] block">Impact Milestone</span>
                <span className="text-rotary-navy font-bold text-sm">{project.impactMetrics}</span>
              </div>
              <div className="ml-auto">
                <span className="text-slate-400 uppercase text-[10px] block">Status</span>
                <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold">
                  {project.status}
                </span>
              </div>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed">{project.fullDetails}</p>

            <button
              onClick={onClose}
              className="w-full py-3.5 bg-rotary-navy text-white rounded-2xl font-bold text-sm tracking-wider uppercase hover:bg-rotary-ocean transition mt-4"
            >
              Close Details
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};


/* =========================================================
   3. EVENT DETAIL MODAL
   ========================================================= */
export const EventModal: React.FC<{ event: EventItem | null; onClose: () => void }> = ({ event, onClose }) => {
  const [registered, setRegistered] = useState(false);

  if (!event) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative max-w-lg w-full bg-white rounded-3xl overflow-hidden shadow-2xl my-8 border border-slate-100 text-left"
        >
          <div className="bg-rotary-navy p-6 text-white relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
            <span className="px-3 py-1 bg-rotary-gold text-slate-950 text-[10px] font-bold uppercase rounded-full inline-block mb-2">
              {event.category}
            </span>
            <h3 className="font-serif font-bold text-2xl">{event.title}</h3>
          </div>

          <div className="p-6 space-y-5">
            <div className="space-y-2 text-sm text-slate-700">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-rotary-gold" />
                <span className="font-semibold">{event.day} {event.month} {event.year}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-rotary-ocean" />
                <span>{event.location}</span>
              </div>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed">{event.description}</p>

            {registered ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-medium text-center">
                🎉 You are registered! Confirmation SMS sent to your phone.
              </div>
            ) : (
              <button
                onClick={() => setRegistered(true)}
                className="w-full py-3.5 bg-rotary-gold text-slate-950 font-bold rounded-2xl text-sm tracking-wider uppercase hover:bg-amber-400 transition shadow-lg"
              >
                Register as Participant / Volunteer
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};


/* =========================================================
   4. MEMBER / ROSTER MODAL
   ========================================================= */
export const MemberModal: React.FC<{ leader: Leader | null; isFullRoster: boolean; onClose: () => void }> = ({
  leader,
  isFullRoster,
  onClose,
}) => {
  if (!leader && !isFullRoster) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative max-w-3xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl my-8 border border-slate-100 text-left max-h-[85vh] flex flex-col"
        >
          {/* Header */}
          <div className="bg-rotary-navy p-6 text-white relative flex-shrink-0">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="inline-flex items-center gap-2 text-rotary-gold text-xs font-bold uppercase mb-1">
              <Users className="w-4 h-4" /> Rotary Club of Vengurla Roster
            </div>
            <h3 className="font-serif font-bold text-2xl">
              {isFullRoster ? 'Club Members & Committee Directors' : leader?.name}
            </h3>
          </div>

          {/* Body Content */}
          <div className="p-6 overflow-y-auto space-y-6">
            {isFullRoster ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {allMembersList.map((m) => (
                  <div key={m.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-3">
                    <img src={m.image} alt={m.name} className="w-14 h-14 rounded-full object-cover shrink-0" />
                    <div>
                      <h4 className="font-serif font-bold text-rotary-navy text-sm">{m.name}</h4>
                      <p className="text-xs text-rotary-amber font-semibold">{m.role}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">{m.phone}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              leader && (
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <img src={leader.image} alt={leader.name} className="w-24 h-24 rounded-full object-cover border-2 border-rotary-gold" />
                    <div>
                      <h4 className="font-serif font-bold text-2xl text-rotary-navy">{leader.name}</h4>
                      <p className="text-sm font-bold uppercase tracking-wider text-rotary-amber">{leader.role} ({leader.term})</p>
                      <div className="flex items-center gap-3 mt-2 text-xs text-slate-600">
                        <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-rotary-ocean" /> {leader.email}</span>
                        <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-rotary-ocean" /> {leader.phone}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed pt-2 border-t border-slate-100">{leader.bio}</p>
                </div>
              )
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};


/* =========================================================
   5. GET INVOLVED ACTION FORM MODAL
   ========================================================= */
export const ActionModal: React.FC<{ type: 'member' | 'volunteer' | 'partner' | null; onClose: () => void }> = ({
  type,
  onClose,
}) => {
  const [submitted, setSubmitted] = useState(false);

  if (!type) return null;

  const titles = {
    member: 'Membership Application',
    volunteer: 'Volunteer Registration',
    partner: 'Corporate & CSR Partnership',
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative max-w-lg w-full bg-white rounded-3xl overflow-hidden shadow-2xl my-8 border border-slate-100 text-left"
        >
          <div className="bg-rotary-navy p-6 text-white relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
            <span className="text-xs font-bold text-rotary-gold uppercase tracking-widest block mb-1">Get Involved</span>
            <h3 className="font-serif font-bold text-2xl">{titles[type]}</h3>
          </div>

          {submitted ? (
            <div className="p-8 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
              <h4 className="font-serif text-xl font-bold text-rotary-navy">Application Received!</h4>
              <p className="text-xs text-slate-600">Our Rotary Club Secretary will connect with you within 24 hours.</p>
              <button onClick={onClose} className="w-full py-3 bg-rotary-navy text-white rounded-xl text-xs font-bold uppercase">Close</button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="p-6 space-y-4"
            >
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Full Name</label>
                <input required type="text" placeholder="Your Name" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Phone</label>
                  <input required type="tel" placeholder="+91 98000 00000" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Email</label>
                  <input required type="email" placeholder="you@domain.com" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Message / Interests</label>
                <textarea rows={3} placeholder="Tell us how you'd like to contribute..." className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
              </div>
              <button type="submit" className="w-full py-3.5 bg-rotary-gold text-slate-950 font-bold rounded-2xl text-xs tracking-wider uppercase flex items-center justify-center gap-2">
                <Send className="w-4 h-4" /> Submit Application
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};


/* =========================================================
   6. NEWS READER MODAL
   ========================================================= */
export const NewsModal: React.FC<{ news: NewsItem | null; onClose: () => void }> = ({ news, onClose }) => {
  if (!news) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative max-w-xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl my-8 border border-slate-100 text-left"
        >
          <div className="bg-rotary-navy p-6 text-white relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
            <span className="px-3 py-1 bg-rotary-gold text-slate-950 text-[10px] font-bold uppercase rounded-full inline-block mb-2">
              {news.category}
            </span>
            <h3 className="font-serif font-bold text-xl sm:text-2xl">{news.title}</h3>
            <p className="text-xs text-slate-300 mt-2">{news.date} • {news.readTime}</p>
          </div>

          <div className="p-6 space-y-4">
            <p className="text-slate-700 text-sm leading-relaxed">{news.fullText}</p>
            <button onClick={onClose} className="w-full py-3 bg-rotary-navy text-white rounded-xl text-xs font-bold uppercase">Close Article</button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
