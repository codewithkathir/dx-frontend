import { lazy, Suspense, ComponentType } from "react";
import GlobalLoader from "@apps/shared/src/components/loaders/GlobalLoader";

export function lazyLoad<T extends ComponentType<any>>(
  importFn: () => Promise<{ default: T }>
) {
  const LazyComponent = lazy(importFn);

  return function LazyWrapper(props: React.ComponentProps<T>) {
    return (
      <Suspense fallback={<GlobalLoader />}>
        <LazyComponent {...props} />
      </Suspense>
    );
  };
}