"use client";

import React from "react";

const Skeleton = ({ className }: { className: string }) => (
  <div className={`animate-pulse rounded-md bg-gray-200 ${className}`} />
);

export default function StatisticsPageSkeleton() {
  return (
    <div className="max-lg:px-2">
      <div className="hidden md:block">
        <Skeleton className="h-10 w-72" />
        <Skeleton className="mt-3 h-4 w-96" />
      </div>

      <div className="hidden md:flex mt-4 items-center justify-between rounded-lg bg-[#F1F3FF] px-4 py-6">
        <Skeleton className="h-11 w-56 bg-gray-300" />

        <div className="flex gap-3">
          <Skeleton className="h-11 w-52 bg-gray-300" />
          <Skeleton className="h-11 w-52 bg-gray-300" />
        </div>
      </div>

      <div className="grid grid-cols-10 gap-3 mt-4 md:hidden max-sm:mt-14">
        <Skeleton className="col-span-10 h-11 bg-gray-300" />

        <Skeleton className="col-span-4 h-11 bg-gray-300" />

        <Skeleton className="col-span-6 h-11 bg-gray-300" />
      </div>

      <Skeleton className="md:hidden mt-6 mb-4 h-3 w-32" />

      <div className="grid grid-cols-3 gap-4 mt-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="rounded-lg bg-white p-3 md:p-6 flex flex-col sm:flex-row justify-between gap-6"
          >
            <div className="space-y-3">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-8 w-14" />
            </div>

            <Skeleton className="h-12 w-12 rounded-md self-start" />
          </div>
        ))}
      </div>

      <div className="hidden md:grid grid-cols-7 gap-3 mt-8">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="rounded-lg bg-white p-4 min-h-[450px]">
            <Skeleton className="h-3 w-14" />

            <Skeleton className="mt-3 h-6 w-20" />

            <div className="mt-8 space-y-3">
              {Array.from({ length: 6 }).map((_, j) => (
                <Skeleton key={j} className="h-10 w-full" />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="md:hidden mt-8">
        <Skeleton className="h-5 w-28 mb-4" />

        <div className="space-y-3">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="rounded-md bg-[#F1F3FF] p-4 flex items-center gap-4">
              <div className="space-y-2">
                <Skeleton className="h-3 w-8" />
                <Skeleton className="h-5 w-5" />
              </div>

              <Skeleton className="h-10 flex-1" />
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 mt-12">
        <div className="sm:col-span-7 rounded-lg bg-white p-6">
          <Skeleton className="h-5 w-40" />

          <div className="mt-10 flex flex-row items-center gap-10">
            <Skeleton className="h-52 w-52 rounded-full" />

            <div className="flex-1 w-full space-y-6">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i}>
                  <div className="flex justify-between mb-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-4 w-10" />
                  </div>

                  <Skeleton className="h-2 w-full rounded-full" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="sm:col-span-5 rounded-lg bg-white p-6">
          <Skeleton className="h-5 w-36" />

          <div className="mt-8 space-y-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex justify-between items-center">
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-4 w-14" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
