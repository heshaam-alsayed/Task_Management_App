import React from "react";

export default function ButtonCreateProjectSkeleton() {
  return (
    <div className="flex items-end">
      <div className="relative overflow-hidden rounded-md">
        <div className="w-55 h-12 bg-skeleton rounded-md" />
        <div className="absolute inset-0 -translate-x-full" />
      </div>
    </div>
  );
}