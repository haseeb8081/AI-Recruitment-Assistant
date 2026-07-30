"use client";

import * as ProgressPrimitive from "@radix-ui/react-progress";

export function Progress({
  value,
  className = "",
}: {
  value: number;
  className?: string;
}) {
  return (
    <ProgressPrimitive.Root
      className={`relative h-3 w-full overflow-hidden rounded-full bg-gray-200 ${className}`}
      value={value}
    >
      <ProgressPrimitive.Indicator
        className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-700"
        style={{ width: `${value}%` }}
      />
    </ProgressPrimitive.Root>
  );
}