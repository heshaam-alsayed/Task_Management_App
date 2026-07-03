import React from "react";

export default function StatsCardSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 mt-4">
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className="bg-white rounded-lg p-6 flex items-center justify-between gap-4 animate-pulse"
        >
          <div className="flex-1 space-y-3">
            <div className="h-3 w-24 rounded bg-skeleton" />
            <div className="h-8 w-16 rounded bg-skeleton" />
          </div>

          <div className="w-12 h-12 rounded-md bg-skeleton shrink-0" />
        </div>
      ))}
    </div>
  );
}