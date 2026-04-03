import type { ReactNode } from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  centered?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  children,
  centered = true,
}: SectionHeadingProps) {
  return (
    <div className={`mb-10 ${centered ? 'text-center' : ''}`}>
      <h2 className="font-heading text-3xl md:text-4xl text-charcoal-900 mb-3">
        {title}
      </h2>
      {subtitle && (
        <p className="text-charcoal-500 text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
      {children}
    </div>
  );
}
