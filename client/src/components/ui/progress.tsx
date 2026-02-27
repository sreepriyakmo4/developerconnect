import * as React from "react";

type ProgressProps = React.HTMLAttributes<HTMLDivElement> & {
  value?: number; // 0 - 100
};

export function Progress({ value = 0, className = "", ...props }: ProgressProps) {
  const safe = Math.min(100, Math.max(0, value));

  return (
    <div
      className={`relative h-2 w-full overflow-hidden rounded-full bg-gray-200 ${className}`}
      {...props}
    >
      <div
        className="h-full bg-black transition-all"
        style={{ width: `${safe}%` }}
      />
    </div>
  );
}