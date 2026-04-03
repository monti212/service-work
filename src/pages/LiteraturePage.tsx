import {
  BookOpen,
  MessageCircle,
  CheckCircle,
  Package,
  FileText,
  Award,
  Sunrise,
} from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import WhatsAppButton from '../components/ui/WhatsAppButton';

const materials = [
  {
    icon: BookOpen,
    title: 'NA Basic Text',
    description:
      'The primary book of Narcotics Anonymous. It shares the experience of recovering addicts and lays out the programme of recovery.',
  },
  {
    icon: FileText,
    title: 'Newcomer Pamphlets',
    description:
      'Short, easy-to-read pamphlets covering topics like "Am I an Addict?", "For the Newcomer", and "Welcome to NA".',
  },
  {
    icon: Award,
    title: 'Keytags (Clean Time)',
    description:
      'Coloured keytags marking milestones in recovery: welcome, 30 days, 60 days, 90 days, 6 months, 9 months, 1 year, and beyond.',
  },
  {
    icon: Sunrise,
    title: '"Just for Today" Daily Reading',
    description:
      'A daily meditation book used by many NA members. Each day has a short reflection to start the day with focus and hope.',
  },
];

const steps = [
  { num: 1, icon: MessageCircle, text: 'WhatsApp us to enquire' },
  { num: 2, icon: CheckCircle, text: 'We confirm availability and price' },
  { num: 3, icon: Package, text: 'We share collection or delivery options' },
];

export default function LiteraturePage() {
  return (
    <>
      <section className="py-16 md:py-20 bg-gradient-to-b from-sand-100 to-sand-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-heading text-4xl md:text-5xl text-charcoal-950 mb-4">
            Literature & Materials
          </h1>
          <p className="text-lg text-charcoal-600 leading-relaxed">
            Recovery literature can be a lifeline. Many members say the Basic Text gave
            them hope when nothing else could.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <SectionHeading
            title="Available Materials"
            subtitle="These are some of the materials available through Freedom Group."
          />
          <div className="grid gap-5">
            {materials.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-charcoal-900 text-lg mb-1">
                      {item.title}
                    </h3>
                    <p className="text-charcoal-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
          <p className="mt-6 text-sm text-charcoal-400 text-center">
            NA literature is protected by copyright. We share information about the
            materials but do not reproduce their content on this site.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-sand-50">
        <div className="max-w-xl mx-auto px-4 sm:px-6">
          <SectionHeading
            title="How to Order"
            subtitle="Getting literature in Botswana is simple."
          />
          <Card>
            <div className="space-y-6">
              {steps.map(({ num, icon: Icon, text }) => (
                <div key={num} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-teal-600 text-white flex items-center justify-center font-semibold text-sm flex-shrink-0">
                    {num}
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-charcoal-400" />
                    <span className="text-charcoal-700 text-lg">{text}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-sand-100 text-center">
              <WhatsAppButton size="lg" label="Order via WhatsApp" />
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
