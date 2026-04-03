import { MessageCircle } from 'lucide-react';
import { LINKS } from '../../lib/constants';
import Button from './Button';

interface WhatsAppButtonProps {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  className?: string;
}

export default function WhatsAppButton({
  size = 'md',
  label = 'Message Us on WhatsApp',
  className = '',
}: WhatsAppButtonProps) {
  return (
    <a
      href={LINKS.whatsappChat()}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      <Button
        variant="whatsapp"
        size={size}
        icon={<MessageCircle className="w-5 h-5" />}
      >
        {label}
      </Button>
    </a>
  );
}
