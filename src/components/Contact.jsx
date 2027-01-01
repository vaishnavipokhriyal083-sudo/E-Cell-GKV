import React, { useState } from 'react';
import { Mail, MapPin, Phone, Clock, Send, CheckCircle2, Linkedin, Instagram, Youtube } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    
    <section id="contact us" className="py-24 bg-slate-900/30 relative border-t border-slate-900">

          {/* Top Left Purple Glow */}
    <div className="absolute top-0 left-0 w-72 h-72
      bg-purple-600/30 rounded-full blur-[120px]
      pointer-events-none">
    </div>

    {/* Bottom Right Purple Glow */}
    <div className="absolute bottom-0 right-0 w-80 h-80
      bg-indigo-500/40 rounded-full blur-[130px]
      pointer-events-none">
    </div>

     < div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

       
          {/* Left: Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-purple-400 bg-emerald-500/10 border border-purple px-3 py-1 rounded-full">
                Get in Touch
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              </h2>
              <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                Whether you want to mentor students, sponsor our events, 
                explore venture collaborations, or learn more about incubation,
                 have a question, collaboration ideas we'd love to hear from you.
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-950 border border-purple-800">
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Our Address</h4>
                  
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                    Gurukul Kangri Vishwavidyalaya, Jagjeetpur / P.O. Gurukula Kangri, Kankhal, Haridwar, Uttarakhand 249404
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-950 border border-purple-800">
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0 mt-0.5">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Direct Email</h4>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">ecell@gkv.ac.in / contact@ecellgkv.org</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-950 border border-purple-800">
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Open Hours</h4>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">Monday – Saturday: 10:00 AM – 06:00 PM IST</p>
                </div>
              </div>
            </div>
             <div className="flex items-center gap-5 pt-2 ">
              <a href="https://www.linkedin.com/company/ecell-gkv/home/?viewAsMember=true"
                 target="_blank"
                 rel="noopener noreferrer"
                 className="no-underline text-white hover:text-purple-400"
  >             <Linkedin className="w-9 h-9 text-purple-900" />
              </a>



              <a href="https://www.instagram.com/ecellgkv?fqnt=bmJqdmdta2Fhb2Vo"
                target="_blank"
                rel="noopener noreferrer"
                className="no-underline text-white hover:text-purple-400">
                <Instagram className="w-9 h-9 text-purple-900" />
              </a>

              <a href="https://youtube.com/@ecellgkv?si=owhDcscZWeqKzCWU"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="E-Cell GKV on YouTube"
                className="no-underline text-white hover:text-purple-400">
                <Youtube className="w-9 h-9 text-purple-900" />
              </a>

              
            </div>
          </div>


          {/* Right: Contact Form */}
          <div className="lg:col-span-7 bg-slate-950 border border-purple-800 rounded-2xl p-7 sm:p-9 shadow-xl">
            <h3 className="text-xl font-bold text-white mb-2">Send us a Message</h3>
            <p className="text-xs sm:text-sm text-slate-400 mb-6">
              Fill in the form below and we will get back to you soon.</p>

            {submitted ? (
              <div className="p-8 text-center bg-purple-500/10 border border-purple-500/30 rounded-xl animate-fadeIn">
                <CheckCircle2 className="w-12 h-12 text-purple-400 mx-auto mb-3" />
                <h4 className="text-lg font-bold text-white">Message Received!</h4>
                <p className="text-sm text-slate-300 mt-1">Thank you for reaching out. An E-Cell representative will connect with you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. rahul@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Subject / Query Type</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
                  >
                    <option value="">Select a subject...</option>
                    <option value="Sponsorship">Summit Sponsorship & Brand Partnership</option>
                    <option value="Mentorship">Become a Mentor / Speaker</option>
                    <option value="Incubation">Startup Incubation Query</option>
                    <option value="General">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Your Message *</label>
                  <textarea
                    required
                    rows="4"
                    placeholder="Tell us how we can collaborate..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl font-bold text-sm text-slate-950 bg-gradient-to-r from-purple-400 to-indigo-400 hover:from-purple-300 hover:to-indigo-300 transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20"
                >
                  <Send className="w-4 h-4 text-slate-950" />
                  Send Inquiry
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
