import { ReactNode } from 'react';

type EntityContainerProps = {
  children: ReactNode;
  header?: ReactNode;
  search?: ReactNode;
  pagination?: ReactNode;
};

const EntityContainer = ({
  header,
  search,
  children,
  pagination,
}: EntityContainerProps) => {
  return (
    <div className="h-full w-full">
      <div className="mx-auto flex h-full w-full max-w-7xl flex-col gap-y-6">
        {header}
        <div className="flex flex-1 flex-col gap-y-4">
          <div>{search}</div>
          <div className="w-full flex-1">{children}</div>
        </div>
        {pagination}
      </div>
    </div>
  );
};

export default EntityContainer;
