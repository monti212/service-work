import { ExternalLink } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import MeetingCard from '../components/ui/MeetingCard';
import CountdownTimer from '../components/ui/CountdownTimer';
import Card from '../components/ui/Card';
import { MEETINGS, LINKS } from '../lib/constants';

export default function MeetingsPage() {
  return (
    <>
      <section className="py-16 md:py-20 bg-gradient-to-b from-sand-100 to-sand-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-heading text-4xl md:text-5xl text-charcoal-950 mb-4">
            Meetings
          </h1>
          <p className="text-lg text-charcoal-600 leading-relaxed mb-8">
            A meeting is where recovery happens. Come as you are — you will be welcome.
          </p>
          <CountdownTimer compact />
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <SectionHeading
            title="NA Meetings in Botswana"
            subtitle="We meet multiple times a week. Choose a meeting that works for you."
          />
          <div className="space-y-6">
            {MEETINGS.map((meeting, i) => (
              <MeetingCard key={i} meeting={meeting} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-sand-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <SectionHeading
            title="Finding Other NA Meetings"
            subtitle="Recovery knows no borders."
          />
          <Card>
            <div className="text-charcoal-700 leading-relaxed space-y-4">
              <p>
                Narcotics Anonymous is worldwide fellowship with meetings all over the
                world that happen both in person and online through the Zoom platform.
                No matter the time, place or day — there's always a meeting to attend.
              </p>
              <p>
                For a full listing of NA meetings across the world, click on the link below:
              </p>
            </div>
            <a
              href={LINKS.naMeetingSearch}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 text-teal-600 hover:text-teal-700 font-medium transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Find NA Meetings Worldwide
            </a>
          </Card>
        </div>
      </section>
    </>
  );
}
