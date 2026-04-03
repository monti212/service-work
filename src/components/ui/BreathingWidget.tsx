import { useState } from 'react';
import { Wind } from 'lucide-react';

export default function BreathingWidget() {
  const [active, setActive] = useState(false);

  if (!active) {
    return (
      <button
        onClick={() => setActive(true)}
        className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 font-medium transition-colors text-sm"
      >
        <Wind className="w-4 h-4" />
        Take a breath
      </button>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 py-6">
      <div className="relative w-28 h-28">
        <div className="absolute inset-0 rounded-full bg-teal-100 animate-breathe" />
        <div className="absolute inset-3 rounded-full bg-teal-200 animate-breathe [animation-delay:0.5s]" />
        <div className="absolute inset-6 rounded-full bg-teal-300/60 animate-breathe [animation-delay:1s]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-medium text-teal-800 z-10">Breathe</span>
        </div>
      </div>
      <p className="text-sm text-charcoal-500">
        Inhale 4s... Hold 4s... Exhale 4s...
      </p>
      <button
        onClick={() => setActive(false)}
        className="text-xs text-charcoal-400 hover:text-charcoal-600 transition-colors"
      >
        Close
      </button>
    </div>
  );
}
