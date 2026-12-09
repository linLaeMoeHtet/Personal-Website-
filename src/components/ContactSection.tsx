import React, { useState, useEffect } from 'react';
import { Mail, Clock, MapPin, Send, CheckCircle2, MessageSquare } from 'lucide-react';

interface ContactSectionProps {
  email: string;
  location: string;
  timezone: string;
  availabilityNote: string;
  onFeedback: (msg: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  email,
  location,
  timezone,
  availabilityNote,
  onFeedback,
}) => {
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formSubject, setFormSubject] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [sentStatus, setSentStatus] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const mmtTime = new Date(utc + 6.5 * 3600000);
      setCurrentTime(
        mmtTime.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formEmail || !formMessage) return;

    const subjectEncoded = encodeURIComponent(formSubject || `Message from ${formName || 'Profile Visitor'}`);
    const bodyEncoded = encodeURIComponent(
      `Name: ${formName}\nEmail: ${formEmail}\n\nMessage:\n${formMessage}`
    );
    const mailtoUrl = `mailto:${email}?subject=${subjectEncoded}&body=${bodyEncoded}`;

    window.location.href = mailtoUrl;

    setSentStatus(true);
    onFeedback(`Email client opened to ${email}`);
    setTimeout(() => {
      setSentStatus(false);
      setFormName('');
      setFormEmail('');
      setFormSubject('');
      setFormMessage('');
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 bg-[#f5f5f7] dark:bg-[#161617] scroll-mt-16 transition-colors">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <p className="text-xs font-medium text-[#0071e3] dark:text-[#2997ff] mb-2">
            Direct Contact
          </p>
          <h2 className="text-3xl md:text-4xl font-apple-display font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] leading-[1.1]">
            Direct Email
          </h2>
          <p className="text-[17px] leading-[1.47] text-[#1d1d1f]/75 dark:text-[#f5f5f7]/75 mt-3 max-w-2xl">
            {availabilityNote}. Reach me directly via email at{' '}
            <a
              href={`mailto:${email}`}
              className="font-medium text-[#0066cc] dark:text-[#2997ff] hover:underline"
            >
              {email}
            </a>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Email Card + Location */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-7 rounded-2xl bg-white dark:bg-[#1d1d1f] border border-black/[0.06] dark:border-white/[0.08]">
              <div className="flex items-center gap-3.5 mb-5">
                <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-[#f5f5f7] dark:bg-[#242426] text-[#0071e3] dark:text-[#2997ff]">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                    Direct Email
                  </h3>
                  <a
                    href={`mailto:${email}`}
                    className="text-xs font-mono-data text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#0066cc] dark:hover:text-[#2997ff] transition-colors break-all"
                  >
                    {email}
                  </a>
                </div>
              </div>

              <a
                href={`mailto:${email}`}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-medium text-white bg-[#0071e3] hover:bg-[#0077ed] rounded-full transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email {email}</span>
              </a>
            </div>

            {/* Location & Timezone */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#1d1d1f] border border-black/[0.06] dark:border-white/[0.08] text-xs space-y-3">
              <div className="flex items-center gap-2 text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80">
                <MapPin className="w-4 h-4 text-[#86868b] shrink-0" />
                <span>{location}</span>
              </div>
              <div className="flex items-center justify-between text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 pt-3 border-t border-black/[0.06] dark:border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#0071e3] dark:text-[#2997ff] shrink-0" />
                  <span>Local Time ({timezone})</span>
                </div>
                <span className="font-mono-data font-medium text-[#1d1d1f] dark:text-[#f5f5f7]">
                  {currentTime || '08:00 AM'}
                </span>
              </div>
            </div>
          </div>

          {/* Direct message composer */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-2xl bg-white dark:bg-[#1d1d1f] border border-black/[0.06] dark:border-white/[0.08]">
              <div className="flex items-center gap-2.5 mb-6">
                <MessageSquare className="w-5 h-5 text-[#0071e3] dark:text-[#2997ff]" />
                <h3 className="text-lg font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                  Send a Direct Message
                </h3>
              </div>

              {sentStatus ? (
                <div className="py-12 flex flex-col items-center justify-center text-center">
                  <CheckCircle2 className="w-12 h-12 text-[#0071e3] dark:text-[#2997ff] mb-3" />
                  <h4 className="text-base font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] mb-1">
                    Opening Your Email Client
                  </h4>
                  <p className="text-xs text-[#6e6e73] dark:text-[#a1a1a6] max-w-sm">
                    Your message has been prepared for {email}.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 mb-1.5">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        placeholder="Your Name"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#f5f5f7] dark:bg-[#242426] border border-black/[0.08] dark:border-white/[0.1] text-[#1d1d1f] dark:text-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 mb-1.5">
                        Your Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={formEmail}
                        onChange={(e) => setFormEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#f5f5f7] dark:bg-[#242426] border border-black/[0.08] dark:border-white/[0.1] text-[#1d1d1f] dark:text-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={formSubject}
                      onChange={(e) => setFormSubject(e.target.value)}
                      placeholder="University / Collaboration Inquiry"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#f5f5f7] dark:bg-[#242426] border border-black/[0.08] dark:border-white/[0.1] text-[#1d1d1f] dark:text-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 mb-1.5">
                      Your Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formMessage}
                      onChange={(e) => setFormMessage(e.target.value)}
                      placeholder="Hello Lin Lae..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#f5f5f7] dark:bg-[#242426] border border-black/[0.08] dark:border-white/[0.1] text-[#1d1d1f] dark:text-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3] resize-none"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[11px] text-[#86868b] font-mono-data">
                      Direct email to {email}
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-white bg-[#0071e3] hover:bg-[#0077ed] rounded-full transition-colors"
                    >
                      <span>Send Direct Email</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
