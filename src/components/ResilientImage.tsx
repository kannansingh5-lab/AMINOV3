import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  hotlinkSrc: string;
  localFallbackSrc: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  hotlinkSrc,
  localFallbackSrc,
  alt,
  className = '',
  fallbackLabel,
}: ResilientImageProps) {
  const [src, setSrc] = useState<string>(hotlinkSrc);
  const [failedAll, setFailedAll] = useState(false);

  const handleError = () => {
    if (src === hotlinkSrc && localFallbackSrc) {
      setSrc(localFallbackSrc);
    } else {
      setFailedAll(true);
    }
  };

  if (failedAll) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#eff4ff] to-[#dce9ff] text-[#0e243a] p-6 text-center ${className}`}
      >
        <ImageOff className="w-7 h-7 text-[#4c6079] mb-2" aria-hidden="true" />
        <p className="font-display text-sm font-semibold">{fallbackLabel || alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={handleError}
      className={className}
    />
  );
}
