import { Link } from 'react-router-dom';
import { Calendar, UserPlus, Heart, BookOpen, CheckCircle2 } from 'lucide-react';
import Card from '../../components/ui/Card';
import BreathingWidget from '../../components/ui/BreathingWidget';
import { LINKS } from '../../lib/constants';

const cards = [
  {
    icon: Calendar,
    title: 'Come to a Meeting',
    description: 'Multiple weekly meetings \u2022 Tuesdays, Thursdays & Sundays \u2022 In-person',
    link: '/meetings',
  },
  {
    icon: UserPlus,
    title: "Newcomer? You're Welcome",
    description: 'You can attend even if you used recently. Just come and listen.',
    link: '/new-to-na',
  },
  {
    icon: Heart,
    title: 'Loved One? Start Here',
    description: "You're not alone either. Here's what helps.",
    link: '/loved-ones',
  },
  {
    icon: BookOpen,
    title: 'Need the Basic Text?',
    description: 'Message us on WhatsApp to order the NA Basic Text and other material.',
    external: true,
  },
];

const checklist = [
  'Breathe. You are safe.',
  'Message us on WhatsApp (if you want).',
  'Come to the next meeting.',
  'If you are in immediate danger, contact local emergency services.',
];

export default function StartHereSection() {
  return (
    <section className="py-16 md:py-20 bg-sand-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h2 className="font-heading text-3xl md:text-4xl text-charcoal-900 mb-3">
            Start Here
          </h2>
          <p className="text-charcoal-500 text-lg">
            Whatever brought you here, these are your next steps.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {cards.map((card) => {
            const Icon = card.icon;
            const content = (
              <Card hover className="h-full">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="font-medium text-charcoal-900 text-lg mb-2">{card.title}</h3>
                <p className="text-charcoal-500 text-sm leading-relaxed">{card.description}</p>
              </Card>
            );

            if (card.external) {
              return (
                <a key={card.title} href={LINKS.whatsappChat()} target="_blank" rel="noopener noreferrer">
                  {content}
                </a>
              );
            }
            return (
              <Link key={card.title} to={card.link!}>
                {content}
              </Link>
            );
          })}
        </div>

        <div className="max-w-xl mx-auto">
          <Card className="text-center">
            <h3 className="font-heading text-xl text-charcoal-900 mb-5">
              What should I do right now?
            </h3>
            <ul className="space-y-3 text-left inline-block">
              {checklist.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                  <span className="text-charcoal-700">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-5 border-t border-sand-100">
              <BreathingWidget />
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
