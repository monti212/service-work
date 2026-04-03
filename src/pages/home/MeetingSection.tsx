import SectionHeading from '../../components/ui/SectionHeading';
import MeetingCard from '../../components/ui/MeetingCard';
import CountdownTimer from '../../components/ui/CountdownTimer';
import { MEETINGS } from '../../lib/constants';

export default function MeetingSection() {
  return (
    <section id="meeting-details" className="py-16 md:py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <SectionHeading
          title="Meeting Details"
          subtitle="Come as you are. We'll be there."
        />
        <div className="mb-8 text-center">
          <CountdownTimer />
        </div>
        <div className="space-y-6">
          {MEETINGS.map((meeting, i) => (
            <MeetingCard key={i} meeting={meeting} />
          ))}
        </div>
      </div>
    </section>
  );
}
