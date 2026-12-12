import Empty from '@/components/app/empty';

type EmptyViewProps = {
  message?: string;
};

export const EmptyView = ({ message }: EmptyViewProps) => {
  return (
    <div className="flex flex-col items-center justify-center">
      <Empty />
      <p className="text-sm text-destructive">{message ?? 'Nothing found'}</p>
    </div>
  );
};
