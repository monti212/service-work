import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = '', hover = false }: CardProps) {
  return (
    <div
      className={`bg-white rounded-3xl p-6 shadow-soft border border-sand-100 ${
        hover ? 'transition-all duration-300 hover:shadow-warm hover:-translate-y-1' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
