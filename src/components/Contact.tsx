import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please provide your name.';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email address.';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Please enter a subject.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please enter your message.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(personalInfo.email)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            _replyto: formData.email.trim(),
            _subject: `Portfolio Contact: ${formData.subject.trim()}`,
            subject: formData.subject.trim(),
            message: formData.message.trim(),
            _template: 'table',
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      const data = await response.json();
      if (data.success === false || data.success === 'false') {
        throw new Error('Submission rejected');
      }

      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch {
      setIsSubmitting(false);
      setSubmitStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="reveal text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#123f4b] tracking-tight">
            Contact
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#1f7a8c] to-[#77b255] mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-[#65776d] text-base max-w-xl mx-auto">
            Have a question, an opportunity, or want to connect? Send a message or reach out directly.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-10">
          {/* Contact Intro Text */}
          <div 
            className="reveal space-y-3"
            style={{ transitionDelay: '100ms' }}
          >
            <h3 className="text-2xl font-bold text-[#123f4b] tracking-tight">
              Let's discuss opportunities.
            </h3>
            <p className="text-[#243b35] leading-relaxed">
              I am actively seeking software engineering and AI-focused opportunities. Whether you have an open role, an interesting project, or simply want to connect, I would love to hear from you.
            </p>
          </div>

          {/* Contact Form */}
          <div 
            className="reveal-scale"
            style={{ transitionDelay: '200ms' }}
          >
            <div className="rounded-2xl bg-white border border-[#e3dccd] p-6 sm:p-8 shadow-xl shadow-[#493b25]/5">
              <h3 className="text-xl font-bold text-[#123f4b] mb-6">
                Send a Message
              </h3>

              {submitStatus === 'success' && (
                <div className="mb-6 p-4 rounded-xl bg-[#eef7e8] border border-[#77b255]/40 text-[#243b35] flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#77b255] shrink-0" />
                  <p className="text-sm font-medium">
                    Thank you! Your message has been sent successfully. I will get back to you soon.
                  </p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-6 p-4 rounded-xl bg-[#d96c4a]/10 border border-[#d96c4a]/40 text-[#9c3e23] flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-[#d96c4a] shrink-0" />
                  <p className="text-sm font-medium">
                    Something went wrong. Please try again or reach out directly via email.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-[#65776d] mb-1.5">
                      Your Name <span className="text-[#d96c4a]">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className={`w-full px-4 py-3 rounded-xl bg-[#fff8ec]/60 border ${
                        errors.name ? 'border-[#d96c4a] focus:ring-[#d96c4a]' : 'border-[#e3dccd] focus:border-[#1f7a8c]'
                      } text-[#243b35] placeholder-[#65776d]/70 text-sm focus:outline-none focus:ring-1 transition-all`}
                    />
                    {errors.name && (
                      <span className="text-[#d96c4a] text-xs mt-1 block">{errors.name}</span>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-[#65776d] mb-1.5">
                      Your Email <span className="text-[#d96c4a]">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. john@example.com"
                      className={`w-full px-4 py-3 rounded-xl bg-[#fff8ec]/60 border ${
                        errors.email ? 'border-[#d96c4a] focus:ring-[#d96c4a]' : 'border-[#e3dccd] focus:border-[#1f7a8c]'
                      } text-[#243b35] placeholder-[#65776d]/70 text-sm focus:outline-none focus:ring-1 transition-all`}
                    />
                    {errors.email && (
                      <span className="text-[#d96c4a] text-xs mt-1 block">{errors.email}</span>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-xs font-semibold uppercase tracking-wider text-[#65776d] mb-1.5">
                    Subject <span className="text-[#d96c4a]">*</span>
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Opportunity Inquiry / Project Collaboration"
                    className={`w-full px-4 py-3 rounded-xl bg-[#fff8ec]/60 border ${
                      errors.subject ? 'border-[#d96c4a] focus:ring-[#d96c4a]' : 'border-[#e3dccd] focus:border-[#1f7a8c]'
                    } text-[#243b35] placeholder-[#65776d]/70 text-sm focus:outline-none focus:ring-1 transition-all`}
                  />
                  {errors.subject && (
                    <span className="text-[#d96c4a] text-xs mt-1 block">{errors.subject}</span>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-[#65776d] mb-1.5">
                    Message <span className="text-[#d96c4a]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className={`w-full px-4 py-3 rounded-xl bg-[#fff8ec]/60 border ${
                      errors.message ? 'border-[#d96c4a] focus:ring-[#d96c4a]' : 'border-[#e3dccd] focus:border-[#1f7a8c]'
                    } text-[#243b35] placeholder-[#65776d]/70 text-sm focus:outline-none focus:ring-1 transition-all resize-none`}
                  />
                  {errors.message && (
                    <span className="text-[#d96c4a] text-xs mt-1 block">{errors.message}</span>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#1f7a8c] to-[#123f4b] hover:from-[#186473] hover:to-[#0e323c] disabled:opacity-50 text-white font-semibold text-sm shadow-lg shadow-[#1f7a8c]/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
