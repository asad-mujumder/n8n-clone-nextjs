'use client';

import Empty from '@/components/app/empty';
import { useGetAllWorkflows } from '../hooks/use-workflow';

const WorkflowList = () => {
  const { workflows } = useGetAllWorkflows();
  return (
    <>
      {workflows && workflows.length > 0 ? (
        <div>
          {workflows.map((workflow) => (
            <p key={workflow.id}>{workflow.name}</p>
          ))}
        </div>
      ) : (
        <div
          className="flex h-full w-full flex-1 flex-col items-center
            justify-center"
        >
          <Empty />
          <p className="text-lg text-destructive">No workflows found</p>
        </div>
      )}
    </>
  );
};

export default WorkflowList;
