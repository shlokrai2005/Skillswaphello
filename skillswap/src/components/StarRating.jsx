import React, { useState } from 'react';
import { Star } from 'lucide-react';

export function StarRating({
  value = 0,
  interactive = false,
  onChange,
  size = 'md',
}) {
  const [hovered, setHovered] = useState(0);
  const activeValue = interactive && hovered > 0 ? hovered : value;

  const sizeClass =
    size === 'lg' ? 'h-7 w-7' : size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';

  return (
    <div className="inline-flex items-center gap-1" role={interactive ? 'radiogroup' : undefined}>
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= Math.round(activeValue);
        if (!interactive) {
          return (
            <Star
              key={star}
              className={`${sizeClass} ${
                filled
                  ? 'fill-[#FFAA5C] text-[#FFAA5C]'
                  : 'fill-slate-200 text-slate-200'
              }`}
            />
          );
        }

        return (
          <button
            key={star}
            type="button"
            onClick={() => onChange?.(star)}
            onMouseEnter={() => setHovered(star)}
            onMouseLeave={() => setHovered(0)}
            className="rounded-md p-0.5 transition-transform duration-150 hover:scale-125 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#7C5CFC]/40"
            aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
          >
            <Star
              className={`${sizeClass} transition-colors ${
                filled
                  ? 'fill-[#FFAA5C] text-[#FFAA5C]'
                  : 'fill-slate-100 text-slate-300'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}
