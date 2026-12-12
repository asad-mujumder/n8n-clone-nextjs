import { ClassValue, cn } from 'cn';
import { ReactNode } from 'react';
import { EmptyView } from './empty-view';

interface EntityListProps<T> {
  items: T[];
  renderItem: (_item: T, _index: number) => ReactNode;
  getKey?: (_item: T, _index: number) => string | number;
  emptyView?: ReactNode;
  className?: ClassValue;
}

export function EntityList<T>({
  items,
  renderItem,
  getKey,
  emptyView,
  className,
}: EntityListProps<T>) {
  if (items.length === 0) {
    return (
      <div
        className="flex h-full w-full flex-1 flex-col items-center
          justify-center"
      >
        <div className="max-w-sm">{emptyView ?? <EmptyView />}</div>
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col gap-y-4', className)}>
      {items.map((item, index) => (
        <div key={!!getKey ? getKey(item, index) : index}>
          {renderItem(item, index)}
        </div>
      ))}
    </div>
  );
}
