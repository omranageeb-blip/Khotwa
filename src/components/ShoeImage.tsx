import { useState } from 'react';
import { Footprints } from 'lucide-react';

interface ShoeImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function ShoeImage({ src, alt, className = '' }: ShoeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-slate-100 text-slate-400 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Footprints className="w-10 h-10 mb-2 text-slate-300" strokeWidth={1.5} />
        <span className="text-xs font-medium text-slate-500 line-clamp-1">{alt}</span>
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
