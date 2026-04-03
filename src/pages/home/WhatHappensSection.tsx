import {
  HandHeart,
  MessageSquare,
  Ear,
  Banknote,
  ShieldCheck,
  BookOpen,
} from 'lucide-react';
import SectionHeading from '../../components/ui/SectionHeading';

const points = [
  { icon: HandHeart, text: "You'll be greeted warmly — no pressure" },
  { icon: MessageSquare, text: 'People share experience, strength, and hope' },
  { icon: Ear, text: 'You can just listen' },
  { icon: Banknote, text: 'No fees, no sign-ups' },
  { icon: ShieldCheck, text: 'Anonymity is respected' },
  { icon: BookOpen, text: 'Meetings typically include readings and sharing' },
];

export default function WhatHappensSection() {
  return (
    <section className="py-16 md:py-20 bg-sand-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <SectionHeading
          title="What Happens at a Meeting?"
          subtitle="It's natural to feel nervous. Here's what to expect."
        />

        <div className="space-y-4">
          {points.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-white shadow-soft flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5 text-teal-600" />
              </div>
              <p className="text-charcoal-700 text-lg">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-sand-100 rounded-2xl px-6 py-4">
          <p className="text-charcoal-600 text-sm leading-relaxed">
            Some meetings may ask that you just listen if you have used today —
            either way, you are welcome. There is no judgement. We have all been there.
          </p>
        </div>
      </div>
    </section>
  );
}
