interface FullPageLoaderProps {
  show: boolean;
  text?: string;
}

export default function FullPageLoader({
  show,
  text = "Loading...",
}: FullPageLoaderProps) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white/80 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-gray-600" />
        <span className="text-sm text-gray-600">{text}</span>
      </div>
    </div>
  );
}
