import { useState } from 'react';
import { Sparkles, User } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackText?: string;
  variant?: 'avatar' | 'product';
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackText,
  variant = 'avatar',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-[#FCE7EF] via-[#EAE6F8] to-[#D8F2EC] text-[#119490] select-none ${className}`}
      >
        {variant === 'product' ? (
          <Sparkles className="w-6 h-6 text-[#119490]" />
        ) : fallbackText ? (
          <span className="text-xs font-semibold tracking-tight text-[#2A2430]">
            {fallbackText}
          </span>
        ) : (
          <User className="w-5 h-5 text-[#119490]" />
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
