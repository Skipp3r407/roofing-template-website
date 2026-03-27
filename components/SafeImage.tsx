"use client";

import Image, { type ImageProps } from "next/image";
import { useCallback, useState } from "react";

type Props = Omit<ImageProps, "onError"> & {
  fallbackClassName?: string;
};

const fallbackGradient =
  "bg-gradient-to-br from-slate-700 via-brand-navy to-slate-900";

/**
 * Next/Image wrapper: on load failure, shows a sized gradient placeholder (no collapsed/broken layout).
 */
export function SafeImage({ className, fallbackClassName, alt, fill, width, height, style, ...rest }: Props) {
  const [failed, setFailed] = useState(false);

  const onError = useCallback(() => setFailed(true), []);

  if (failed) {
    if (fill) {
      return (
        <div
          className={`absolute inset-0 ${fallbackClassName ?? fallbackGradient}`}
          aria-hidden
        />
      );
    }

    const w = typeof width === "number" ? width : Number(width);
    const h = typeof height === "number" ? height : Number(height);
    const hasRatio = w > 0 && h > 0;

    return (
      <div
        className={`relative w-full overflow-hidden ${fallbackClassName ?? fallbackGradient} ${className ?? ""}`}
        style={{
          ...(hasRatio ? { aspectRatio: `${w} / ${h}` } : { aspectRatio: "4 / 3" }),
          ...style,
        }}
        aria-hidden
      />
    );
  }

  return (
    <Image
      {...rest}
      alt={alt}
      fill={fill}
      width={width}
      height={height}
      style={style}
      className={className}
      onError={onError}
    />
  );
}
