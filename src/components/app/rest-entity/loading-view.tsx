import { Loader2Icon } from 'lucide-react';

type LoadingViewProps = {
  message?: string;
};

export const LoadingView = ({ message }: LoadingViewProps) => {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-y-4">
      <Loader2Icon size={24} className="animate-spin text-primary" />
      <p className="text-sm text-muted-foreground">{message ?? 'Loading...'}</p>
    </div>
  );
};
