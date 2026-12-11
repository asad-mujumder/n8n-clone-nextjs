'use client';

import EntitySearch from '@/components/app/rest-entity/entity-search';
import { useWorkflowSearch } from '../hooks/use-workflow-search';

const WorkflowSearch = () => {
  const { searchValue, setSearchValue } = useWorkflowSearch();
  return (
    <EntitySearch
      value={searchValue}
      setValue={setSearchValue}
      placeholder="Search Workflows"
    />
  );
};

export default WorkflowSearch;
