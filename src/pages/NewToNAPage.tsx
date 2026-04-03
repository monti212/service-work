import { Link } from 'react-router-dom';
import { CalendarSearch, CheckCircle2, HelpCircle } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import Accordion from '../components/ui/Accordion';
import WhatsAppButton from '../components/ui/WhatsAppButton';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const selfQuestions = [
  'Do you ever use alone?',
  'Have you ever substituted one drug for another, thinking that one particular drug was the problem?',
  'Have you ever manipulated or lied to a doctor to obtain prescription drugs?',
  'Have you ever stolen drugs or stolen to obtain drugs?',
  'Do you regularly use a drug when you wake up or when you go to bed?',
  'Have you ever taken one drug to overcome the effects of another?',
  'Do you avoid people who do not approve of your using drugs?',
  'Have you ever used a drug without knowing what it was or what it would do to you?',
  'Has your job, school, or home life suffered because of your use?',
  'Have you ever been arrested as a result of using drugs?',
  'Have you ever lied about what or how much you use?',
  'Do you put the purchase of drugs ahead of your other responsibilities?',
  'Have you ever tried to stop or control your using?',
  'Have you ever been in prison, hospital, or rehab because of your using?',
  'Does using interfere with your sleep or eating?',
  'Does the thought of running out of drugs terrify you?',
  'Do you feel it is impossible to live without drugs?',
  'Do you ever question your own sanity?',
  'Has your using caused problems with your relationships?',
  'Have any of your friends or family asked you to stop using?',
];

const faqItems = [
  {
    question: 'Do I have to speak?',
    answer:
      'No. You can simply listen. Many people attend several meetings before sharing anything. There is no pressure at all.',
  },
  {
    question: 'Is it religious?',
    answer:
      'No. NA is a spiritual programme, not a religious one. Many members have no religious belief. You are free to understand the concept of a "Higher Power" in whatever way works for you — or not at all.',
  },
  {
    question: 'Do I have to be clean already?',
    answer:
      'No. You do not need to be drug-free to attend. The only requirement is a desire to stop using. Come as you are.',
  },
  {
    question: 'How much does it cost?',
    answer:
      'Nothing. NA is free. We are self-supporting through our own contributions, but there is no fee or payment expected from anyone — especially newcomers.',
  },
  {
    question: 'Will anyone find out?',
    answer:
      'Anonymity is one of the foundations of NA. What is shared in a meeting stays in the meeting. We do not disclose who attends.',
  },
  {
    question: 'What if I know someone there?',
    answer:
      'If you recognise someone, it means they are there for the same reason you are. Anonymity works both ways — you protect theirs, and they protect yours.',
  },
];

export default function NewToNAPage() {
  return (
    <>
      <section className="py-16 md:py-20 bg-gradient-to-b from-sand-100 to-sand-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-heading text-4xl md:text-5xl text-charcoal-950 mb-4">
            New to NA?
          </h1>
          <p className="text-lg text-charcoal-600 leading-relaxed">
            Welcome. It takes courage to look for help. Whatever brought you here,
            you are in the right place.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <SectionHeading
            title="Am I an Addict?"
            subtitle="These are not medical questions. They are honest reflections that many of us asked ourselves."
          />
          <Card>
            <p className="text-charcoal-600 mb-6 text-sm">
              If you answer &ldquo;yes&rdquo; to some of these, you may have a
              problem with drugs. Only you can decide. There is no judgement here.
            </p>
            <ul className="space-y-3">
              {selfQuestions.map((q, i) => (
                <li key={i} className="flex items-start gap-3">
                  <HelpCircle className="w-4 h-4 text-amber-500 mt-1 flex-shrink-0" />
                  <span className="text-charcoal-700 text-sm">{q}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-charcoal-500 text-sm italic">
              Adapted from NA literature. This is not a diagnosis — only a starting
              point for self-reflection.
            </p>
          </Card>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-sand-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <SectionHeading title="Your First Meeting" />
          <div className="space-y-4">
            {[
              { title: 'What to bring', text: 'Yourself. That is all you need.' },
              {
                title: 'What not to worry about',
                text: 'You do not need to know anyone, be clean, have read any literature, or have anything prepared to say.',
              },
              {
                title: 'What will happen',
                text: 'Someone will greet you. There may be readings from NA literature, followed by sharing. You can listen the whole time. After the meeting, people often stay to chat — but there is no obligation.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-6 shadow-soft border border-sand-100"
              >
                <h3 className="font-medium text-charcoal-900 mb-2">{item.title}</h3>
                <p className="text-charcoal-600 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <SectionHeading title="Common Worries" subtitle="Honest answers to common concerns." />
          <Accordion items={faqItems} />
        </div>
      </section>

      <section className="py-16 md:py-20 bg-gradient-to-b from-sand-50 to-sand-100">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading text-3xl text-charcoal-900 mb-4">
            Take the Next Step
          </h2>
          <p className="text-charcoal-500 text-lg mb-8">
            You have already done the hardest part — looking for help. Now just take
            one more small step.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <WhatsAppButton size="lg" />
            <Link to="/meetings">
              <Button variant="outline" size="lg" icon={<CalendarSearch className="w-5 h-5" />}>
                See Meeting Details
              </Button>
            </Link>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-charcoal-500">
            <CheckCircle2 className="w-4 h-4 text-teal-600" />
            Confidential &bull; Anonymous &bull; Free
          </div>
        </div>
      </section>
    </>
  );
}
