import { useState } from "react";
import Shimmer from "./Shimmer";

interface ImageWithShimmerProps {
  src: string;
  alt?: string;
  className?: string;
}

export default function ImageWithShimmer({
  src,
  alt = "",
  className = "",
}: ImageWithShimmerProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative overflow-hidden w-1/4">
      {!loaded && <Shimmer className={`absolute inset-0 ${className}`} />}

      <img
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        className={`transition-opacity duration-300 ${
          loaded ? "opacity-100" : "opacity-0"
        } ${className}`}
      />
    </div>
  );
}
