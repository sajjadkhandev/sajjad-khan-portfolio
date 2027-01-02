'use client';

import React, { useState } from 'react';
import {
  Mail,
  MapPin,
  Send,
  Copy,
  Check,
  MessageSquare,
  ExternalLink,
  AlertCircle,
  Phone
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';
import AnimatedSection from './AnimatedSection';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    projectType: 'Full-Stack MERN App',
    message: ''
  });

  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [emailCopied, setEmailCopied] = useState(false);
  const [phoneCopied, setPhoneCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.social.email);
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2500);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(personalInfo.social.phone);
    setPhoneCopied(true);
    setTimeout(() => setPhoneCopied(false), 2500);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage('');
    if (statusMessage) setStatusMessage('');
  };

  const validateForm = () => {
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage('Please fill in your name, email address, and message.');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      return false;
    }
    return true;
  };

  const handleSendViaWhatsApp = (e) => {
    e.preventDefault();
    const name = formData.name.trim() || 'Visitor';
    const type = formData.projectType ? ` (${formData.projectType})` : '';
    const subject = formData.subject.trim() ? ` [${formData.subject.trim()}]` : '';
    const msg = formData.message.trim() || 'Hello Sajjad, I saw your portfolio and would like to connect!';
    const text = encodeURIComponent(`Hi Sajjad, my name is ${name}${type}.${subject}\n\n${msg}`);
    window.open(`https://wa.me/923069122770?text=${text}`, '_blank', 'noopener,noreferrer');
    setStatusMessage('WhatsApp chat opened in a new tab.');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const subjectText = formData.subject.trim()
      ? `${formData.subject.trim()} (${formData.projectType})`
      : `Portfolio Inquiry: ${formData.projectType} from ${formData.name.trim()}`;

    const bodyText = `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\nProject Type: ${formData.projectType}\n\nMessage:\n${formData.message.trim()}`;

    const mailtoUrl = `mailto:${personalInfo.social.email}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
    window.location.href = mailtoUrl;
    setStatusMessage('Your email app has been opened with your message pre-filled.');
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-12 sm:py-16 relative overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <AnimatedSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#16A34A] dark:text-[#00E676] font-semibold mb-2">
              07 // CONTACT
            </span>
            <h2 id="contact-heading" className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Get In <span className="text-[#16A34A] dark:text-[#00E676]">Touch</span>
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-[#9CA3AF] max-w-md">
            Have a website idea, a project in mind, or a role to discuss? Reach out directly via email or WhatsApp.
          </p>
        </AnimatedSection>

        {/* Contact Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Direct Contact Cards */}
          <AnimatedSection delay={80} className="lg:col-span-5 space-y-4">
            
            {/* WhatsApp & Direct Call */}
            <div className="rounded-2xl bg-white/95 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] hover:border-[#16A34A]/60 dark:hover:border-[#00E676]/50 p-5 transition-all shadow-sm dark:shadow-black/30">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-emerald-50 dark:bg-[#0D120F] border border-emerald-200 dark:border-[#24332A] text-[#16A34A] dark:text-[#00E676]">
                    <WhatsappIcon className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-[#16A34A] dark:text-[#00E676] font-semibold block">
                      WhatsApp &amp; Direct Call
                    </span>
                    <a
                      href={personalInfo.social.whatsappDirect}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-bold font-mono text-slate-900 dark:text-white hover:text-[#16A34A] dark:hover:text-[#00E676] transition-colors"
                    >
                      {personalInfo.social.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href={`tel:${personalInfo.social.phone}`}
                    className="p-2 rounded-lg bg-slate-100 dark:bg-[#0D120F] border border-slate-200 dark:border-[#24332A] text-slate-700 dark:text-white hover:border-[#00E676]"
                    title="Direct Phone Call"
                    aria-label="Direct Phone Call"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="p-2 rounded-lg bg-slate-100 dark:bg-[#0D120F] border border-slate-200 dark:border-[#24332A] text-slate-700 dark:text-white hover:border-[#00E676] cursor-pointer"
                    title="Copy phone number"
                    aria-label="Copy phone number"
                  >
                    {phoneCopied ? <Check className="w-4 h-4 text-[#00E676]" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Direct Email */}
            <div className="rounded-2xl bg-white/95 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] hover:border-[#16A34A]/60 dark:hover:border-[#00E676]/50 p-5 transition-all shadow-sm dark:shadow-black/30">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-emerald-50 dark:bg-[#0D120F] border border-emerald-200 dark:border-[#24332A] text-[#16A34A] dark:text-[#00E676]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-500 dark:text-[#9CA3AF] block">Direct Email</span>
                    <a
                      href={`mailto:${personalInfo.social.email}`}
                      className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white hover:text-[#16A34A] dark:hover:text-[#00E676] transition-colors break-all"
                    >
                      {personalInfo.social.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-slate-100 dark:bg-[#0D120F] border border-slate-200 dark:border-[#24332A] text-slate-700 dark:text-white hover:border-[#00E676] shrink-0 cursor-pointer"
                  title="Copy email"
                  aria-label="Copy email"
                >
                  {emailCopied ? <Check className="w-4 h-4 text-[#00E676]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Location */}
            <div className="rounded-2xl bg-white/95 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] p-5 shadow-sm dark:shadow-black/30">
              <div className="flex items-start gap-3.5">
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-[#0D120F] border border-emerald-200 dark:border-[#24332A] text-[#16A34A] dark:text-[#00E676]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-slate-500 dark:text-[#9CA3AF] block mb-0.5">Location</span>
                  <div className="text-base font-semibold text-slate-900 dark:text-white">
                    {personalInfo.location.current}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-[#9CA3AF] font-mono">
                    Originally from {personalInfo.location.origin}
                  </div>
                </div>
              </div>
            </div>

            {/* Social Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-2xl bg-white/95 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] hover:border-[#16A34A] dark:hover:border-[#00E676] transition-all flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <GithubIcon className="w-5 h-5 text-slate-700 dark:text-white group-hover:text-[#00E676]" />
                  <div>
                    <span className="text-[11px] font-mono text-slate-500 dark:text-[#9CA3AF] block">Code</span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">GitHub</span>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#00E676]" />
              </a>

              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-2xl bg-white/95 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] hover:border-[#16A34A] dark:hover:border-[#00E676] transition-all flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <LinkedinIcon className="w-5 h-5 text-slate-700 dark:text-white group-hover:text-[#00E676]" />
                  <div>
                    <span className="text-[11px] font-mono text-slate-500 dark:text-[#9CA3AF] block">Network</span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">LinkedIn</span>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#00E676]" />
              </a>
            </div>

          </AnimatedSection>

          {/* Right Column: Contact Form */}
          <AnimatedSection delay={140} className="lg:col-span-7">
            <div className="rounded-2xl bg-white/95 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] p-6 sm:p-8 shadow-sm dark:shadow-black/30">
              <div className="flex items-center gap-2.5 mb-1">
                <MessageSquare className="w-5 h-5 text-[#16A34A] dark:text-[#00E676]" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Send a Message</h3>
              </div>
              <p className="text-xs font-mono text-slate-500 dark:text-[#9CA3AF] mb-6">
                Fill in the details below to message directly via Email or WhatsApp.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMessage && (
                  <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 flex items-center gap-3 text-xs text-rose-700 dark:text-rose-300">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {statusMessage && (
                  <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-[#0D120F] border border-emerald-200 dark:border-[#00E676]/50 flex items-center gap-3 text-xs text-[#16A34A] dark:text-[#00E676]">
                    <Check className="w-4 h-4 shrink-0" />
                    <span>{statusMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-mono text-slate-700 dark:text-white mb-1.5 font-medium">
                      Full Name <span className="text-[#16A34A] dark:text-[#00E676]">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      required
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0D120F] border border-slate-200 dark:border-[#24332A] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#16A34A] dark:focus:border-[#00E676] text-sm transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-mono text-slate-700 dark:text-white mb-1.5 font-medium">
                      Email Address <span className="text-[#16A34A] dark:text-[#00E676]">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0D120F] border border-slate-200 dark:border-[#24332A] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#16A34A] dark:focus:border-[#00E676] text-sm transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="subject" className="block text-xs font-mono text-slate-700 dark:text-white mb-1.5 font-medium">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Project inquiry or role"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0D120F] border border-slate-200 dark:border-[#24332A] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#16A34A] dark:focus:border-[#00E676] text-sm transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="projectType" className="block text-xs font-mono text-slate-700 dark:text-white mb-1.5 font-medium">
                      Project Type
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0D120F] border border-slate-200 dark:border-[#24332A] text-slate-900 dark:text-white focus:outline-none focus:border-[#16A34A] dark:focus:border-[#00E676] text-sm transition-colors"
                    >
                      <option value="Full-Stack MERN App">Full-Stack MERN App</option>
                      <option value="Frontend Website">Frontend Website</option>
                      <option value="REST API & Backend">REST API &amp; Backend</option>
                      <option value="Portfolio / Business Site">Portfolio / Business Site</option>
                      <option value="Full-Time / Freelance Role">Full-Time / Freelance Role</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono text-slate-700 dark:text-white mb-1.5 font-medium">
                    Message <span className="text-[#16A34A] dark:text-[#00E676]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or opportunity..."
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0D120F] border border-slate-200 dark:border-[#24332A] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#16A34A] dark:focus:border-[#00E676] text-sm transition-colors resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleSendViaWhatsApp}
                    className="w-full py-3 px-4 rounded-xl font-bold text-xs text-white bg-[#16A34A] hover:brightness-105 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <WhatsappIcon className="w-4 h-4 fill-current" />
                    <span>Send via WhatsApp</span>
                  </button>

                  <button
                    type="submit"
                    className="w-full py-3 px-4 rounded-xl font-bold text-xs text-white dark:text-[#080C0A] bg-slate-900 dark:bg-[#00E676] hover:brightness-105 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send via Email</span>
                  </button>
                </div>
              </form>
            </div>
          </AnimatedSection>

        </div>
      </div>
    </section>
  );
}
