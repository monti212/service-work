export const SITE = {
  name: 'Narcotics Anonymous Botswana',
  tagline: 'You don\'t have to do this alone.',
  whatsappNumber: '+26772110314',
  whatsappMessage: 'Hi, I\'d like to know more about NA meetings in Botswana.',
  email: '',
};

export interface MeetingInfo {
  groupName: string;
  day: string;
  startTime: string;
  endTime: string;
  displayTime: string;
  timezone: string;
  locationName: string;
  address: string;
  mapLink: string;
  notes: string;
  businessMeeting: string;
  locationPrivate: boolean;
}

export const MEETINGS: MeetingInfo[] = [
  {
    groupName: 'Freedom Group',
    day: 'Thursday',
    startTime: '18:00',
    endTime: '19:00',
    displayTime: '6:00 PM – 7:00 PM (CAT)',
    timezone: 'Africa/Gaborone',
    locationName: '',
    address: '',
    mapLink: '',
    notes: '',
    businessMeeting: 'Bi-weekly business meeting immediately after the Thursday meeting.',
    locationPrivate: true,
  },
  {
    groupName: 'Moved By The Miracle',
    day: 'Tuesday',
    startTime: '20:00',
    endTime: '21:15',
    displayTime: '8:00 PM – 9:15 PM (CAT)',
    timezone: 'Africa/Gaborone',
    locationName: '',
    address: '',
    mapLink: '',
    notes: '',
    businessMeeting: '',
    locationPrivate: true,
  },
  {
    groupName: 'Moved By The Miracle',
    day: 'Sunday',
    startTime: '20:00',
    endTime: '21:15',
    displayTime: '8:00 PM – 9:15 PM (CAT)',
    timezone: 'Africa/Gaborone',
    locationName: '',
    address: '',
    mapLink: '',
    notes: '',
    businessMeeting: '',
    locationPrivate: true,
  },
];

export const LINKS = {
  naWorldwide: 'https://www.na.org',
  naAfrica: 'https://na-africa.org',
  naMeetingSearch: 'https://na.org/meetingsearch/find-na/',
  whatsappChat: () =>
    `https://wa.me/${SITE.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(SITE.whatsappMessage)}`,
};

export const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'New to NA', path: '/new-to-na' },
  { label: 'Meetings', path: '/meetings' },
  { label: 'Loved Ones', path: '/loved-ones' },
  { label: 'Literature', path: '/literature' },
  { label: 'Contact', path: '/contact' },
];
