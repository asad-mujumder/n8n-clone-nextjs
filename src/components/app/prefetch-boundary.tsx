import { HydrateClient } from '@/trpc/server';
import { ErrorBoundary } from 'react-error-boundary';
import { PropsWithChildren, ReactNode, Suspense } from 'react';

interface PrefetchBoundaryProps extends PropsWithChildren {
  errorFallback?: ReactNode;
  suspenseFallback?: ReactNode;
}

const PrefetchBoundary = ({
  children,
  errorFallback = <p>Error!</p>,
  suspenseFallback = <p>Loading...</p>,
}: PrefetchBoundaryProps) => {
  return (
    <HydrateClient>
      <ErrorBoundary fallback={errorFallback}>
        <Suspense fallback={suspenseFallback}>{children}</Suspense>
      </ErrorBoundary>
    </HydrateClient>
  );
};

export default PrefetchBoundary;
