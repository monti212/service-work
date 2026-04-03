import { Link } from 'react-router-dom';
import {
  Heart,
  HandHeart,
  ShieldAlert,
  CheckCircle2,
  XCircle,
  CalendarSearch,
} from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import WhatsAppButton from '../components/ui/WhatsAppButton';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const doItems = [
  'Listen without judgement when they are willing to talk.',
  'Set clear, loving boundaries and stick to them.',
  'Encourage them to attend a meeting — but do not force it.',
  'Take care of your own health, sleep, and wellbeing.',
  'Educate yourself about addiction as a disease, not a choice.',
  'Reach out to us for support — you do not have to navigate this alone.',
];

const dontItems = [
  'Argue with them when they are under the influence.',
  'Give them money that may be used for drugs.',
  'Make excuses or cover up for their behaviour.',
  'Blame yourself for their addiction.',
  'Try to control their recovery — it must be their choice.',
  'Isolate yourself. You need support too.',
];

export default function LovedOnesPage() {
  return (
    <>
      <section className="py-16 md:py-20 bg-gradient-to-b from-sand-100 to-sand-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-heading text-4xl md:text-5xl text-charcoal-950 mb-4">
            For Family & Loved Ones
          </h1>
          <p className="text-lg text-charcoal-600 leading-relaxed">
            If someone you love is struggling with addiction, you are not alone either.
            Your pain matters, and there are things you can do.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center">
                  <HandHeart className="w-5 h-5 text-teal-600" />
                </div>
                <h2 className="font-heading text-2xl text-charcoal-900">
                  What You Can Do
                </h2>
              </div>
              <ul className="space-y-3">
                {doItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span className="text-charcoal-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-amber-600" />
                </div>
                <h2 className="font-heading text-2xl text-charcoal-900">
                  What Does Not Help
                </h2>
              </div>
              <ul className="space-y-3">
                {dontItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                    <span className="text-charcoal-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-sand-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Card>
            <div className="flex items-start gap-4">
              <ShieldAlert className="w-6 h-6 text-amber-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-medium text-charcoal-900 text-lg mb-2">
                  Safety Notice
                </h3>
                <p className="text-charcoal-700 leading-relaxed">
                  If you or anyone in your household is at risk of violence or
                  immediate harm, please contact your local police or emergency
                  services right away. Your safety comes first.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <SectionHeading title="You Are Not Alone">
            <p className="text-charcoal-500 text-lg max-w-2xl mx-auto leading-relaxed mt-3">
              Living with someone who is addicted is exhausting and painful. It
              is not your fault, and it is not something you can fix on your own.
              Many family members of addicts have found comfort simply by
              talking to someone who understands.
            </p>
          </SectionHeading>

          <div className="text-center">
            <p className="text-charcoal-600 mb-8">
              Reach out to Freedom Group. We can share information about meetings,
              answer your questions, and just listen.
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
        </div>
      </section>
    </>
  );
}
