import { Link } from 'react-router-dom';
import { CalendarSearch } from 'lucide-react';
import WhatsAppButton from '../../components/ui/WhatsAppButton';
import Button from '../../components/ui/Button';

export default function CTASection() {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-sand-50 to-sand-100">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="font-heading text-3xl md:text-4xl text-charcoal-900 mb-4">
          Ready to take the first step?
        </h2>
        <p className="text-charcoal-500 text-lg mb-8">
          You do not have to have all the answers. Just reach out — we have been
          where you are.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <WhatsAppButton size="lg" />
          <Link to="/meetings">
            <Button variant="outline" size="lg" icon={<CalendarSearch className="w-5 h-5" />}>
              See Meeting Details
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
