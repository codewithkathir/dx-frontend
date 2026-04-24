import { useState } from "react";

interface ImageWithLoaderProps
  extends React.ImgHTMLAttributes<HTMLImageElement> {}

export default function ImageWithLoader({
  src,
  alt,
  className,
  ...props
}: ImageWithLoaderProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative overflow-hidden">
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600" />
        </div>
      )}

      <img
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        className={`${className} ${!loaded ? "opacity-0" : "opacity-100"} transition-opacity`}
        {...props}
      />
    </div>
  );
}
