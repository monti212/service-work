import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';
import { getCountdown } from '../../lib/calendar';

interface CountdownTimerProps {
  compact?: boolean;
}

export default function CountdownTimer({ compact = false }: CountdownTimerProps) {
  const [countdown, setCountdown] = useState(getCountdown());

  useEffect(() => {
    const interval = setInterval(() => setCountdown(getCountdown()), 1000);
    return () => clearInterval(interval);
  }, []);

  if (compact) {
    return (
      <div className="inline-flex items-center gap-2 text-teal-700 font-medium">
        <Clock className="w-4 h-4" />
        <span>
          Next meeting in {countdown.days}d {countdown.hours}h {countdown.minutes}m
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center gap-4">
      {[
        { value: countdown.days, label: 'Days' },
        { value: countdown.hours, label: 'Hours' },
        { value: countdown.minutes, label: 'Min' },
        { value: countdown.seconds, label: 'Sec' },
      ].map(({ value, label }) => (
        <div key={label} className="text-center">
          <div className="bg-white rounded-2xl shadow-soft border border-sand-100 w-16 h-16 md:w-20 md:h-20 flex items-center justify-center">
            <span className="text-2xl md:text-3xl font-semibold text-teal-700">
              {String(value).padStart(2, '0')}
            </span>
          </div>
          <span className="text-xs text-charcoal-400 mt-1 block">{label}</span>
        </div>
      ))}
    </div>
  );
}
