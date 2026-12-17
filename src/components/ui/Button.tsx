'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { EnquiryIntent } from '@/data/programme';
import { requestEnquiry } from '@/lib/enquiry';

type Variant = 'primary' | 'light' | 'outline-light' | 'secondary';

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: 'md' | 'lg';
  /** When set, the enquiry form pre-selects this enquiry type. */
  intent?: EnquiryIntent;
  showArrow?: boolean;
  className?: string;
  onClick?: () => void;
};

const variants: Record<Variant, string> = {
  primary:
    'bg-royal text-white shadow-[0_12px_30px_-10px_rgb(106_60_240/0.7)] hover:bg-royal-dark',
  secondary: 'bg-lavender-soft text-deep hover:bg-[#e0d6ff]',
  light: 'bg-white text-deep shadow-[0_14px_34px_-12px_rgb(10_6_40/0.6)] hover:bg-[#f4f0ff]',
  'outline-light': 'border border-white/35 bg-white/5 text-white backdrop-blur-sm hover:border-white/70 hover:bg-white/12',
};

const sizes = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-6 text-[15px]',
};

export default function Button({
  href,
  children,
  variant = 'primary',
  size = 'lg',
  intent,
  showArrow = true,
  className = '',
  onClick,
}: Props) {
  return (
    <motion.a
      href={href}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      onClick={() => {
        if (intent) requestEnquiry(intent);
        onClick?.();
      }}
      className={`group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-colors ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {children}
      {showArrow && (
        <ArrowRight aria-hidden size={17} className="transition-transform duration-300 group-hover:translate-x-0.5" />
      )}
    </motion.a>
  );
}
