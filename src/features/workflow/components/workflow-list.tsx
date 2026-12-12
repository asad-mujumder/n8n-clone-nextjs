'use client';

import { EntityList } from '@/components/app/rest-entity/entity-list';
import { useGetAllWorkflows } from '../hooks/use-workflow';
import { EmptyView } from '@/components/app/rest-entity/empty-view';
import { WorkflowItem } from './workflow-item';

const WorkflowList = () => {
  const { workflows } = useGetAllWorkflows();
  return (
    <EntityList
      items={workflows}
      renderItem={(item) => <WorkflowItem workflow={item} />}
      getKey={(item) => item.id}
      emptyView={<EmptyView message="No workflows found" />}
    />
  );
};

export default WorkflowList;
