import Skeleton from "../ui/Skeleton";

interface LoadingStateProps {
  message?: string;
  fullScreen?: boolean;
}

function LoadingState({
  fullScreen = false,
  message = "Loading your workspace...",
}: LoadingStateProps) {
  return (
    <div
      aria-live="polite"
      className={`flex items-center justify-center ${fullScreen ? "min-h-screen" : "min-h-64"}`}
      role="status"
    >
      <div className="w-full max-w-sm px-6 text-center">
        <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-[var(--primary)] text-lg font-black text-white">
          I
        </div>
        <p className="mt-4 text-sm font-semibold text-[var(--text-muted)]">
          {message}
        </p>
        <div className="mt-5 space-y-2">
          <Skeleton className="mx-auto h-2.5 w-4/5" />
          <Skeleton className="mx-auto h-2.5 w-3/5" />
        </div>
      </div>
    </div>
  );
}

export default LoadingState;
