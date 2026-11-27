import { useState } from "react";
import { Landmark } from "lucide-react";

interface EditorialImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: "lazy" | "eager";
}

export function EditorialImage({
  src,
  alt,
  title,
  className = "",
  loading = "lazy",
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1f192d] via-[#171323] to-[#261b26] text-[#d9c8d4] px-6 text-center ${className}`}
      >
        <Landmark className="w-8 h-8 text-[#e6b97a]/80" strokeWidth={1.5} />
        {title && (
          <span className="font-editorial text-lg tracking-wide text-[#f6ecf2]">
            {title}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
