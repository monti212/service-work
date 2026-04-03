import { Calendar, Clock, MapPin, Users } from 'lucide-react';
import { type MeetingInfo, LINKS } from '../../lib/constants';
import { downloadICS } from '../../lib/calendar';
import Button from './Button';
import WhatsAppButton from './WhatsAppButton';

interface MeetingCardProps {
  meeting: MeetingInfo;
}

export default function MeetingCard({ meeting }: MeetingCardProps) {
  return (
    <div className="bg-white rounded-3xl shadow-warm border border-sand-100 overflow-hidden">
      <div className="bg-gradient-to-r from-teal-600 to-teal-700 px-6 py-4">
        <h3 className="text-white font-heading text-xl md:text-2xl">
          {meeting.groupName}
        </h3>
      </div>

      <div className="p-6 space-y-5">
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
            <p className="font-medium text-charcoal-800">Every {meeting.day}</p>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
            <p className="text-charcoal-700">{meeting.displayTime}</p>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
            <div>
              {meeting.locationPrivate ? (
                <p className="text-charcoal-600">
                  Location shared privately for anonymity —{' '}
                  <a
                    href={LINKS.whatsappChat()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-600 hover:underline font-medium"
                  >
                    message us on WhatsApp
                  </a>
                </p>
              ) : (
                <>
                  <p className="font-medium text-charcoal-800">{meeting.locationName}</p>
                  <p className="text-charcoal-600 text-sm">{meeting.address}</p>
                </>
              )}
            </div>
          </div>
          {meeting.businessMeeting && (
            <div className="flex items-start gap-3">
              <Users className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
              <p className="text-charcoal-600 text-sm">{meeting.businessMeeting}</p>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-3">
          <Button
            variant="outline"
            size="sm"
            icon={<Calendar className="w-4 h-4" />}
            onClick={() => downloadICS(meeting)}
          >
            Add to Calendar
          </Button>
          {!meeting.locationPrivate && meeting.mapLink && (
            <a href={meeting.mapLink} target="_blank" rel="noopener noreferrer">
              <Button
                variant="ghost"
                size="sm"
                icon={<MapPin className="w-4 h-4" />}
              >
                Get Directions
              </Button>
            </a>
          )}
          <WhatsAppButton size="sm" label="WhatsApp Us" />
        </div>
      </div>
    </div>
  );
}
