import { Quote } from 'lucide-react';
import SectionHeading from '../../components/ui/SectionHeading';

const stories = [
  'I came in broken. I found people who understood.',
  "I didn't have to use today.",
  'My family found hope too.',
];

export default function StoriesSection() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <SectionHeading
          title="Stories of Hope"
          subtitle="Real words from real people in recovery. Identities are protected."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stories.map((quote, i) => (
            <div
              key={i}
              className="relative bg-sand-50 rounded-3xl p-8 border border-sand-100"
            >
              <Quote className="w-8 h-8 text-sand-200 mb-4" />
              <p className="text-charcoal-800 text-lg leading-relaxed font-medium italic">
                &ldquo;{quote}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
