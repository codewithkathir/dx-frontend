export default function GlobalLoader() {
  return (
 <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/10">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-white/30 border-t-white" />
        <span className="text-sm text-white/80">Loading...</span>
      </div>
    </div>
  );
}
