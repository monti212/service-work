import { Shield, EyeOff, Database, Lock } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';

const sections = [
  {
    icon: EyeOff,
    title: 'What Anonymity Means in NA',
    content: [
      'Anonymity is one of the spiritual foundations of Narcotics Anonymous. It means that what is shared in a meeting stays in the meeting. We do not disclose who attends, what is said, or any personal details about our members.',
      '"Who you see here, what you hear here, when you leave here, let it stay here."',
      'Anonymity protects everyone equally. It creates a safe space where people can share honestly without fear of being exposed.',
    ],
  },
  {
    icon: Database,
    title: 'What This Website Collects',
    content: [
      'We collect as little data as possible. This website does not use tracking cookies, invasive analytics, or advertising pixels.',
      'If you use the contact form, we store only the message you write and, optionally, your name. No email, phone number, or IP address is stored from the form.',
      'We do not sell, share, or distribute any information collected through this website.',
    ],
  },
  {
    icon: Lock,
    title: 'Contact Form Data',
    content: [
      'Messages submitted through the contact form are stored securely and accessed only by Freedom Group trusted servants for the purpose of responding to your enquiry.',
      'We retain messages only as long as necessary to respond, after which they may be deleted.',
      'If you prefer not to use the form, you can always reach us directly on WhatsApp.',
    ],
  },
  {
    icon: Shield,
    title: 'Your Rights',
    content: [
      'You may request that any message you have sent through the contact form be deleted. Simply send us a WhatsApp message asking for removal.',
      'We will never contact you unless you have reached out to us first.',
      'Freedom Group NA Botswana is a voluntary fellowship. We are not a business, treatment centre, or government body.',
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <section className="py-16 md:py-20 bg-gradient-to-b from-sand-100 to-sand-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-heading text-4xl md:text-5xl text-charcoal-950 mb-4">
            Privacy & Anonymity
          </h1>
          <p className="text-lg text-charcoal-600 leading-relaxed">
            Anonymity is the spiritual foundation of all our traditions. Your privacy
            is sacred to us.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
          <SectionHeading
            title="How We Protect You"
            subtitle="Transparency about our practices."
          />
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <Card key={section.title}>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-charcoal-900 text-lg mb-3">
                      {section.title}
                    </h3>
                    <div className="space-y-3">
                      {section.content.map((paragraph, i) => (
                        <p
                          key={i}
                          className={`text-charcoal-600 leading-relaxed ${
                            paragraph.startsWith('"') ? 'italic font-medium text-charcoal-800' : ''
                          }`}
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </section>
    </>
  );
}
