export interface PageSeo {
  title: string;
  description: string;
}

export const SEO_BASE_URL = 'https://nabotswana.com';

export const PAGE_SEO: Record<string, PageSeo> = {
  '/': {
    title: 'NA Botswana | Narcotics Anonymous Meetings in Botswana',
    description:
      'Narcotics Anonymous (NA) Botswana: free, confidential recovery meetings for anyone with a desire to stop using drugs. Find NA meetings in Botswana, or message us on WhatsApp.',
  },
  '/meetings': {
    title: 'NA Meetings in Botswana | Narcotics Anonymous Meeting Times',
    description:
      'Narcotics Anonymous meeting days and times in Botswana: Freedom Group on Thursdays, Moved By The Miracle on Tuesdays and Sundays. Free and confidential. Message us for the location.',
  },
  '/new-to-na': {
    title: 'New to NA? What to Expect | Narcotics Anonymous Botswana',
    description:
      'Thinking about your first Narcotics Anonymous meeting in Botswana? Learn what happens, what to expect, and how to know if NA is for you. No cost, no sign-up, no judgement.',
  },
  '/loved-ones': {
    title: 'Family and Friends of an Addict | NA Botswana',
    description:
      'Worried about someone using drugs? Guidance for family and friends in Botswana, and how Narcotics Anonymous can help the person you love.',
  },
  '/literature': {
    title: 'NA Literature and Recovery Resources | NA Botswana',
    description:
      'Narcotics Anonymous literature and recovery resources for people in Botswana: the Basic Text, IPs and other NA publications.',
  },
  '/contact': {
    title: 'Contact Narcotics Anonymous Botswana | WhatsApp or Message',
    description:
      'Contact NA Botswana by WhatsApp or anonymous message. Free, confidential and you do not need to give your name.',
  },
  '/privacy': {
    title: 'Privacy | Narcotics Anonymous Botswana',
    description:
      'How the NA Botswana website handles your information. We collect as little as possible to protect your anonymity.',
  },
};
