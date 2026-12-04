import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  fallbackTitle?: string;
  className?: string;
  containerClassName?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = 'w-full h-full object-cover',
  containerClassName = '',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EFE8DC] text-[#556370] p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <BookOpen className="w-7 h-7 text-[#7C654F] mb-2 stroke-[1.5]" />
        {fallbackTitle && (
          <span className="font-serif text-sm text-[#273440] line-clamp-2 max-w-[16rem]">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#EFE8DC] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
}
