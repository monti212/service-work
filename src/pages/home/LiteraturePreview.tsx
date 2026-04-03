import { BookOpen, MessageCircle, Package, CheckCircle } from 'lucide-react';
import { LINKS } from '../../lib/constants';
import SectionHeading from '../../components/ui/SectionHeading';

const steps = [
  { num: 1, icon: MessageCircle, text: 'WhatsApp us' },
  { num: 2, icon: CheckCircle, text: 'We confirm availability' },
  { num: 3, icon: Package, text: 'We share collection or delivery options' },
];

const materials = [
  'NA Basic Text',
  'Pamphlets for newcomers',
  'Keytags (clean time milestones)',
  '"Just for Today" daily reading',
];

export default function LiteraturePreview() {
  return (
    <section className="py-16 md:py-20 bg-sand-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <SectionHeading
          title="Literature &amp; Materials"
          subtitle="Recovery literature can be a lifeline. Here's how to get yours."
        />

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <p className="text-charcoal-700 leading-relaxed mb-6">
              The NA Basic Text is the primary book of Narcotics Anonymous. It shares
              the experience of recovering addicts and lays out the programme of
              recovery. Many members say it gave them hope when nothing else could.
            </p>
            <p className="text-charcoal-600 mb-6">
              To get a copy in Botswana, message us on WhatsApp. We also
              have pamphlets, keytags, and daily readings available.
            </p>
            <div className="flex flex-wrap gap-2">
              {materials.map((m) => (
                <span
                  key={m}
                  className="inline-flex items-center gap-1.5 bg-white rounded-full px-3 py-1.5 text-sm text-charcoal-600 border border-sand-200"
                >
                  <BookOpen className="w-3.5 h-3.5 text-teal-600" />
                  {m}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-soft border border-sand-100">
            <h3 className="font-medium text-charcoal-900 text-lg mb-6">
              How to Order
            </h3>
            <div className="space-y-5">
              {steps.map(({ num, icon: Icon, text }) => (
                <div key={num} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-teal-600 text-white flex items-center justify-center font-semibold text-sm flex-shrink-0">
                    {num}
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-charcoal-400" />
                    <span className="text-charcoal-700">{text}</span>
                  </div>
                </div>
              ))}
            </div>
            <a
              href={LINKS.whatsappChat()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 font-medium transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Start a WhatsApp chat
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
