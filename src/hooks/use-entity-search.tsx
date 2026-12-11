import { useEffect, useState } from 'react';
import { useDebounce } from './use-debounce';
import { useQueryStates } from 'nuqs';

export function useEntitySearch<T>(value: T, delay = 300) {
  const [searchValue, setSearchValue] = useState<T>(value);
  const debouncedSearchValue = useDebounce(searchValue, delay);

  useEffect(() => {}, [debouncedSearchValue]);
  return { searchValue, setSearchValue };
}
