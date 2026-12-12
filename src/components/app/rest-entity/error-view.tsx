import { AlertTriangleIcon } from 'lucide-react';

type ErrorViewProps = {
  message?: string;
};

export const ErrorView = ({ message }: ErrorViewProps) => {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-y-4">
      <AlertTriangleIcon size={24} className="text-primary" />
      <p className="text-sm text-muted-foreground">{message ?? 'Error!'}</p>
    </div>
  );
};
