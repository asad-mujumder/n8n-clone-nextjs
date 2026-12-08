import EntityContainer from '@/components/app/rest-entity/entity-container';
import WorkflowHeader from './workflow-header';
import { PropsWithChildren } from 'react';

const WorkflowConatiner = ({ children }: PropsWithChildren) => {
  return (
    <EntityContainer
      header={<WorkflowHeader />}
      search={<></>}
      pagination={<></>}
    >
      {children}
    </EntityContainer>
  );
};

export default WorkflowConatiner;
