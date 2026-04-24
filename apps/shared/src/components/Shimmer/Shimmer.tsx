interface ShimmerProps {
  className?: string;
}

export default function Shimmer({ className = "" }: ShimmerProps) {
  return (
    <div
      className={`
        relative overflow-hidden rounded-md bg-gray-200
        before:absolute before:inset-0
        before:-translate-x-full
        before:bg-gradient-to-r
        before:from-red
        before:via-white/70
        before:to-red
        before:[animation:shimmer_1.4s_infinite]
        ${className}
      `}
    />
  );
}
