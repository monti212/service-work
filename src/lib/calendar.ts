import { MEETINGS, SITE, type MeetingInfo } from './constants';

const DAY_MAP: Record<string, number> = {
  Sunday: 0, Monday: 1, Tuesday: 2, Wednesday: 3,
  Thursday: 4, Friday: 5, Saturday: 6,
};

function getNextDateForMeeting(meeting: MeetingInfo): Date {
  const now = new Date();
  const targetDay = DAY_MAP[meeting.day] ?? 0;
  const currentDay = now.getDay();
  let daysUntil = targetDay - currentDay;
  if (daysUntil < 0) daysUntil += 7;
  if (daysUntil === 0) {
    const [hours, minutes] = meeting.endTime.split(':').map(Number);
    const meetingEnd = new Date(now);
    meetingEnd.setHours(hours, minutes, 0, 0);
    if (now > meetingEnd) daysUntil = 7;
  }
  const next = new Date(now);
  next.setDate(now.getDate() + daysUntil);
  const [sh, sm] = meeting.startTime.split(':').map(Number);
  next.setHours(sh, sm, 0, 0);
  return next;
}

export function getNextMeeting(): { meeting: MeetingInfo; date: Date } {
  let closest: { meeting: MeetingInfo; date: Date } | null = null;
  for (const meeting of MEETINGS) {
    const date = getNextDateForMeeting(meeting);
    if (!closest || date.getTime() < closest.date.getTime()) {
      closest = { meeting, date };
    }
  }
  return closest!;
}

export function getCountdown(): { days: number; hours: number; minutes: number; seconds: number } {
  const now = new Date();
  const { date } = getNextMeeting();
  const diff = date.getTime() - now.getTime();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  return { days, hours, minutes, seconds };
}

export function generateICS(meeting: MeetingInfo): string {
  const nextDate = getNextDateForMeeting(meeting);
  const [eh, em] = meeting.endTime.split(':').map(Number);
  const end = new Date(nextDate);
  end.setHours(eh, em, 0, 0);

  const fmt = (d: Date) =>
    d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

  const location = meeting.locationPrivate
    ? 'Contact us on WhatsApp for location'
    : `${meeting.locationName}, ${meeting.address}`;

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//${SITE.name}//EN`,
    'BEGIN:VEVENT',
    `DTSTART:${fmt(nextDate)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${meeting.groupName} – NA Meeting`,
    `DESCRIPTION:Narcotics Anonymous meeting. All are welcome.`,
    `LOCATION:${location}`,
    'RRULE:FREQ=WEEKLY',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export function downloadICS(meeting: MeetingInfo) {
  const ics = generateICS(meeting);
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${meeting.groupName.toLowerCase().replace(/\s+/g, '-')}-na-meeting.ics`;
  a.click();
  URL.revokeObjectURL(url);
}
