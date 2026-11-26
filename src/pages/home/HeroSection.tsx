import { Shield, EyeOff, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import WhatsAppButton from '../../components/ui/WhatsAppButton';
import Button from '../../components/ui/Button';
import CountdownTimer from '../../components/ui/CountdownTimer';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sand-100 via-sand-50 to-sand-50">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-teal-100 blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-amber-100 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24 lg:py-32">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl text-charcoal-950 mb-6 leading-tight animate-fade-in">
            <span className="block text-base sm:text-lg md:text-xl font-sans font-semibold uppercase tracking-wider text-teal-700 mb-3">
              Narcotics Anonymous Botswana
            </span>
            Are you struggling with substance abuse? You don't have to do this alone.
          </h1>

          <p className="text-lg md:text-xl text-charcoal-600 leading-relaxed mb-8 max-w-2xl mx-auto animate-fade-in [animation-delay:0.15s] opacity-0">
            If drugs have become a problem, Narcotics Anonymous is a free fellowship
            of recovering addicts. We meet regularly to help each other stay clean —
            one day at a time.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6 animate-fade-in [animation-delay:0.3s] opacity-0">
            <WhatsAppButton size="lg" label="Message Us on WhatsApp" />
            <Link to="/meetings">
              <Button variant="outline" size="lg">
                See Meeting Time & Location
              </Button>
            </Link>
          </div>

          <div className="flex items-center justify-center gap-6 text-sm text-charcoal-500 mb-10 animate-fade-in [animation-delay:0.45s] opacity-0">
            <span className="flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-teal-600" />
              Confidential
            </span>
            <span className="flex items-center gap-1.5">
              <EyeOff className="w-4 h-4 text-teal-600" />
              Anonymous
            </span>
            <span className="flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-teal-600" />
              Free
            </span>
          </div>

          <div className="animate-fade-in [animation-delay:0.6s] opacity-0">
            <CountdownTimer compact />
          </div>
        </div>
      </div>
    </section>
  );
}
