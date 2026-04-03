import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { LINKS } from '../../lib/constants';

export default function HelpStrip() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-teal-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-sm">
          <MessageCircle className="w-4 h-4 flex-shrink-0" />
          <span>
            Need help right now? You can message us anytime.{' '}
            <a
              href={LINKS.whatsappChat()}
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-medium hover:text-teal-100 transition-colors"
            >
              Chat on WhatsApp
            </a>
          </span>
        </div>
        <button
          onClick={() => setVisible(false)}
          className="p-1 hover:bg-teal-600 rounded-lg transition-colors flex-shrink-0"
          aria-label="Dismiss help banner"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
