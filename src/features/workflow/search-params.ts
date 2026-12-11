import { PAGINATION } from '@/config/constants';
import { parseAsInteger, parseAsString } from 'nuqs/server';

export const workflowsSearchParams = {
  page: parseAsInteger.withDefault(PAGINATION.DEFAULT_PAGE),
  size: parseAsInteger.withDefault(PAGINATION.DEFAULT_ITEMS_PER_PAGE),
  q: parseAsString.withDefault(''),
};
