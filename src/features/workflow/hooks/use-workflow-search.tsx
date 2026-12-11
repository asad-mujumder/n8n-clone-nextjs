import { useEffect, useState } from 'react';
import { useDebounce } from '@/hooks/use-debounce';
import { useWorkflowsSearchParams } from './use-workflows-search-params';
import { PAGINATION } from '@/config/constants';

export function useWorkflowSearch(delay = 300) {
  const [searchValue, setSearchValue] = useState<string>('');
  const [, setParams] = useWorkflowsSearchParams();
  const debouncedSearchValue = useDebounce<string>(searchValue, delay);

  useEffect(() => {
    setParams((prevState) => ({
      ...prevState,
      q: debouncedSearchValue as string,
      page: PAGINATION.DEFAULT_PAGE,
    }));
  }, [debouncedSearchValue, setParams]);
  return { searchValue, setSearchValue };
}
