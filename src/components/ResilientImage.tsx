import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle: string;
  fallbackClassName?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className,
  fallbackTitle,
  fallbackClassName,
  onError,
  ...rest
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackTitle}
        className={
          fallbackClassName ??
          'flex h-full w-full flex-col items-center justify-center gap-2 bg-zinc-200/70 p-6 text-center text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400'
        }
      >
        <ImageOff className="h-5 w-5 opacity-70" />
        <span className="text-xs font-medium">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      onError={(e) => {
        setFailed(true);
        onError?.(e);
      }}
      {...rest}
    />
  );
};
