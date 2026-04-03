import { Link } from 'react-router-dom';
import { SITE, MEETINGS, LINKS } from '../../lib/constants';
import WhatsAppButton from '../ui/WhatsAppButton';

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 text-charcoal-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <svg viewBox="0 0 48 48" className="w-9 h-9 flex-shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 4L44 24L24 44L4 24L24 4Z" fill="#2680e9" />
                <circle cx="24" cy="24" r="13" fill="white" />
                <text x="24" y="29" textAnchor="middle" fontFamily="serif" fontWeight="bold" fontSize="16" fill="#2680e9">NA</text>
              </svg>
              <span className="font-heading text-lg text-white">{SITE.name}</span>
            </div>
            <p className="text-charcoal-400 text-sm leading-relaxed mb-4">
              A fellowship of recovering addicts who meet regularly to help each other
              stay clean. Not affiliated with any outside organisation.
            </p>
            <WhatsAppButton size="sm" />
          </div>

          <div>
            <h4 className="text-white font-medium mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'New to NA', path: '/new-to-na' },
                { label: 'Meetings', path: '/meetings' },
                { label: 'Loved Ones', path: '/loved-ones' },
                { label: 'Literature', path: '/literature' },
                { label: 'Contact', path: '/contact' },
                { label: 'Privacy & Anonymity', path: '/privacy' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-charcoal-400 hover:text-teal-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-4">Meeting Schedule</h4>
            <div className="space-y-3 mb-4">
              {MEETINGS.map((m, i) => (
                <div key={i}>
                  <p className="text-sm">
                    <span className="text-white font-medium">{m.groupName}</span>
                  </p>
                  <p className="text-xs text-charcoal-400">
                    {m.day}s &bull; {m.displayTime}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-xs text-charcoal-500 leading-relaxed italic mb-3">
              &quot;The message is that an addict, any addict, can stop using drugs,
              lose the desire to use and find a new way to live. Our message is hope
              and the promise of freedom.&quot;
              <span className="block mt-1 not-italic">— Basic Text, PG 69</span>
            </p>
            <a
              href={LINKS.naWorldwide}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-charcoal-400 hover:text-teal-400 transition-colors underline"
            >
              Learn more about Narcotics Anonymous here
            </a>
          </div>
        </div>

        <div className="border-t border-charcoal-800 mt-10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-charcoal-500">
          <p>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a
              href={LINKS.naWorldwide}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-charcoal-300 transition-colors"
            >
              NA Worldwide
            </a>
            <a
              href={LINKS.naAfrica}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-charcoal-300 transition-colors"
            >
              NA Africa
            </a>
            <Link to="/privacy" className="hover:text-charcoal-300 transition-colors">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
