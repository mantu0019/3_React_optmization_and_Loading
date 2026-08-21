import React from "react";

// Single skeleton card
function ProductCardSkeleton() {
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
      {/* Image */}
      <div className="aspect-square w-full animate-pulse rounded-lg bg-gray-200" />

      {/* Title */}
      <div className="mt-4 h-4 w-3/4 animate-pulse rounded bg-gray-200" />
      {/* Subtitle */}
      <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-gray-200" />

      {/* Price + Rating row */}
      <div className="mt-4 flex items-center justify-between">
        <div className="h-5 w-16 animate-pulse rounded bg-gray-200" />
        <div className="h-5 w-10 animate-pulse rounded bg-gray-200" />
      </div>

      {/* Button */}
      <div className="mt-4 h-9 w-full animate-pulse rounded-lg bg-gray-200" />
    </div>
  );
}

// Grid of skeletons — responsive
export default function ProductGridSkeleton({ count = 8 }) {
  return (
    <div
      className="
        grid gap-4
        grid-cols-2
        sm:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-4
        xl:grid-cols-5
      "
    >
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}