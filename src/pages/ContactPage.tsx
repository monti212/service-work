import { useState } from 'react';
import { Send, AlertTriangle, CheckCircle2, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import WhatsAppButton from '../components/ui/WhatsAppButton';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;
    if (!message.trim()) return;

    if (!supabase) {
      setStatus('error');
      return;
    }

    setStatus('sending');
    const { error } = await supabase.from('contact_submissions').insert({
      name: name.trim() || null,
      message: message.trim(),
      is_bot: false,
    });

    if (error) {
      setStatus('error');
      return;
    }

    setStatus('sent');
    setName('');
    setMessage('');
  };

  return (
    <>
      <section className="py-16 md:py-20 bg-gradient-to-b from-sand-100 to-sand-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-heading text-4xl md:text-5xl text-charcoal-950 mb-4">
            Contact Us
          </h1>
          <p className="text-lg text-charcoal-600 leading-relaxed">
            We would love to hear from you. The quickest way to reach us is WhatsApp.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <h2 className="font-heading text-2xl text-charcoal-900 mb-4">
                WhatsApp (Fastest)
              </h2>
              <p className="text-charcoal-600 leading-relaxed mb-6">
                Tap the button below to start a conversation. We respond as quickly as
                we can. Your identity will be kept private.
              </p>
              <WhatsAppButton size="lg" />

              <div className="mt-10 bg-amber-50 border-l-4 border-amber-400 rounded-r-2xl px-5 py-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-charcoal-800 mb-1">
                      We are not an emergency service
                    </p>
                    <p className="text-charcoal-600 text-sm leading-relaxed">
                      If you are in immediate danger or experiencing a medical
                      emergency, please contact your local emergency services or go
                      to the nearest hospital.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-heading text-2xl text-charcoal-900 mb-4">
                Send a Message
              </h2>

              {status === 'sent' ? (
                <Card className="text-center py-10">
                  <CheckCircle2 className="w-12 h-12 text-teal-600 mx-auto mb-4" />
                  <h3 className="font-heading text-xl text-charcoal-900 mb-2">
                    Message Sent
                  </h3>
                  <p className="text-charcoal-600">
                    Thank you for reaching out. We will get back to you as soon as
                    possible.
                  </p>
                  <button
                    className="mt-4 text-teal-600 hover:text-teal-700 font-medium text-sm transition-colors"
                    onClick={() => setStatus('idle')}
                  >
                    Send another message
                  </button>
                </Card>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-charcoal-700 mb-1.5"
                    >
                      Name{' '}
                      <span className="text-charcoal-400 font-normal">(optional)</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl border border-sand-200 bg-white text-charcoal-800 placeholder-charcoal-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                      placeholder="Your name (or leave blank)"
                    />
                  </div>

                  <div className="hidden" aria-hidden="true">
                    <input
                      type="text"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-charcoal-700 mb-1.5"
                    >
                      Message <span className="text-amber-600">*</span>
                    </label>
                    <textarea
                      id="message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-2xl border border-sand-200 bg-white text-charcoal-800 placeholder-charcoal-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all resize-none"
                      placeholder="How can we help?"
                    />
                  </div>

                  <p className="text-xs text-charcoal-400">
                    Your message is confidential. We store minimal data and will
                    respond via WhatsApp or the method you prefer.
                  </p>

                  {status === 'error' && (
                    <p className="text-sm text-red-600">
                      Something went wrong. Please try again or use WhatsApp.
                    </p>
                  )}

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full"
                    disabled={status === 'sending' || !message.trim()}
                    icon={
                      status === 'sending' ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <Send className="w-5 h-5" />
                      )
                    }
                  >
                    {status === 'sending' ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
