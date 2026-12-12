'use client';

import EntityPagination from '@/components/app/rest-entity/entity-pagination';
import { useGetAllWorkflows } from '../hooks/use-workflow';
import { useWorkflowsSearchParams } from '../hooks/use-workflows-search-params';

const WorkflowPagination = () => {
  const { page, totalPages, size, totalCount } = useGetAllWorkflows();
  const [, setParams] = useWorkflowsSearchParams();

  const setPage = (page: number) => {
    setParams((prevState) => ({
      ...prevState,
      page,
    }));
  };

  const setSize = (size: number) => {
    setParams((prevState) => ({
      ...prevState,
      size,
    }));
  };

  return (
    <EntityPagination
      page={page}
      size={size}
      totalCount={totalCount}
      totalPages={totalPages}
      setPage={setPage}
      setSize={setSize}
      disabled={false}
    />
  );
};

export default WorkflowPagination;
