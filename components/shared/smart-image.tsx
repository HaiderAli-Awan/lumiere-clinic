"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";

import { cn } from "@/lib/utils";

/**
 * Image component with graceful fallback to a gradient placeholder
 * when the source image fails to load (useful while real assets aren't in place).
 */
export function SmartImage({
  src,
  alt,
  className,
  fallbackLabel,
  ...rest
}: ImageProps & { fallbackLabel?: string }) {
  const [errored, setErrored] = useState(false);

  if (errored || !src) {
    return (
      <div
        className={cn(
          "relative h-full w-full overflow-hidden bg-gradient-to-br from-beige via-sand/50 to-ivory",
          className
        )}
        aria-label={typeof alt === "string" ? alt : ""}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(184,153,104,0.18),transparent_50%)]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-2xl text-navy/30 tracking-widest uppercase px-4 text-center">
            {fallbackLabel ?? "Lumière"}
          </span>
        </div>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      className={cn(className)}
      onError={() => setErrored(true)}
      {...rest}
    />
  );
}
