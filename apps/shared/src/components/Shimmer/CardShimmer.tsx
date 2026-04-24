import Shimmer from "./Shimmer";

interface CardShimmerProps {
  count?: number;
}

export default function CardShimmer({ count = 3 }: CardShimmerProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="rounded-xl border border-gray-200 p-4">
          <Shimmer className="h-40 w-full mb-4" />
          <Shimmer className="h-4 w-3/4 mb-2" />
          <Shimmer className="h-4 w-1/2" />
        </div>
      ))}
    </div>
  );
}
