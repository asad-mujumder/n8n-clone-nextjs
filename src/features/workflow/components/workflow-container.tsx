import EntityContainer from '@/components/app/rest-entity/entity-container';
import WorkflowHeader from './workflow-header';
import { PropsWithChildren } from 'react';
import WorkflowSearch from './workflow-search';
import WorkflowPagination from './workflow-pagination';

const WorkflowConatiner = ({ children }: PropsWithChildren) => {
  return (
    <EntityContainer
      header={<WorkflowHeader />}
      search={<WorkflowSearch />}
      pagination={<WorkflowPagination />}
    >
      {children}
    </EntityContainer>
  );
};

export default WorkflowConatiner;
