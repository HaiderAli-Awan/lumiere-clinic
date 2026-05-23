"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { MoveHorizontal } from "lucide-react";

import { cn } from "@/lib/utils";
import { SmartImage } from "@/components/shared/smart-image";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  alt?: string;
  className?: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "Before",
  afterLabel = "After",
  alt = "Treatment comparison",
  className,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const draggingRef = useRef(false);

  const handleMove = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPosition(pct);
  }, []);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!draggingRef.current) return;
      handleMove(e.clientX);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!draggingRef.current || !e.touches[0]) return;
      handleMove(e.touches[0].clientX);
    };
    const stop = () => {
      draggingRef.current = false;
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", stop);
    window.addEventListener("touchmove", onTouchMove);
    window.addEventListener("touchend", stop);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", stop);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", stop);
    };
  }, [handleMove]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "group relative overflow-hidden rounded-3xl select-none aspect-[4/3] bg-beige cursor-ew-resize",
        className
      )}
      onMouseDown={(e) => {
        draggingRef.current = true;
        handleMove(e.clientX);
      }}
      onTouchStart={(e) => {
        draggingRef.current = true;
        if (e.touches[0]) handleMove(e.touches[0].clientX);
      }}
    >
      {/* After (full background) */}
      <SmartImage
        src={afterImage}
        alt={`${alt} – after`}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover pointer-events-none"
        fallbackLabel="After"
      />
      {/* Before (clipped) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <SmartImage
          src={beforeImage}
          alt={`${alt} – before`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
          fallbackLabel="Before"
        />
      </div>

      {/* Labels */}
      <div className="absolute left-4 top-4 rounded-full bg-navy/85 px-3 py-1 text-xs font-medium text-ivory tracking-widest pointer-events-none uppercase">
        {beforeLabel}
      </div>
      <div className="absolute right-4 top-4 rounded-full bg-ivory/95 px-3 py-1 text-xs font-medium text-navy tracking-widest pointer-events-none uppercase">
        {afterLabel}
      </div>

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-ivory shadow-[0_0_24px_rgba(255,255,255,0.5)] pointer-events-none"
        style={{ left: `${position}%`, transform: "translateX(-50%)" }}
      />

      {/* Handle */}
      <div
        className="absolute top-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ivory shadow-luxe ring-2 ring-gold transition-transform group-hover:scale-110"
        style={{ left: `${position}%` }}
      >
        <MoveHorizontal className="h-5 w-5 text-navy" />
      </div>
    </div>
  );
}
