'use client';

import { Button } from '@/components/ui/button';
import { Field, FieldLabel } from '@/components/ui/field';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PAGINATION } from '@/config/constants';
import { useMediaQuery } from '@/hooks/use-media-query';
import { cn } from 'cn';
import { ArrowLeftIcon, ArrowRightIcon, EllipsisIcon } from 'lucide-react';

type EntityPaginationProps = {
  page: number;
  size: number;
  totalCount: number;
  totalPages: number;
  setPage: (_page: number) => void;
  setSize: (_size: number) => void;
  disabled?: boolean;
};

const EntityPagination = ({
  page,
  size,
  totalCount,
  totalPages,
  setPage,
  setSize,
  disabled,
}: EntityPaginationProps) => {
  const isSmallScreen = useMediaQuery('(max-width: 450px)');
  const start = (page - 1) * size + 1;
  const end = Math.min(page * size, totalCount);
  const pages = [1];
  // Middle Pages
  if (totalPages > 2 && totalPages <= 5) {
    for (let i = 2; i < totalPages; i++) {
      pages.push(i);
    }
  } else if (totalPages > 5) {
    if (page === 1 || page === 2) {
      if (isSmallScreen) {
        pages.push(2, 3, 0);
      } else {
        pages.push(2, 3, 4, 5, 0);
      }
    } else if (page === totalPages || page == totalPages - 1) {
      if (isSmallScreen) {
        pages.push(0, totalPages - 2, totalPages - 1);
      } else {
        pages.push(
          0,
          totalPages - 4,
          totalPages - 3,
          totalPages - 2,
          totalPages - 1
        );
      }
    } else {
      if (isSmallScreen) {
        pages.push(0, page, 0);
      } else {
        pages.push(0, page - 1, page, page + 1, 0);
      }
    }
  }
  if (totalPages > 1) pages.push(totalPages);
  return (
    <div className="flex flex-col items-center justify-center gap-y-1.5 py-2">
      <p className="text-xs text-muted-foreground">
        Showing {`${start}`}
        {end !== start ? `-${end}` : ''} of {totalCount}
      </p>
      <div className="flex items-center justify-center gap-x-2">
        <Button
          variant="outline"
          size="icon"
          disabled={page === 1 || disabled}
          onClick={() => setPage(Math.max(1, page - 1))}
        >
          <ArrowLeftIcon size={16} />
        </Button>
        {pages.map((value, index) =>
          value !== 0 ? (
            <Button
              key={`${value}-${index}`}
              variant="outline"
              size="icon"
              disabled={disabled}
              onClick={() => {
                if (page !== value) setPage(value);
              }}
              className={cn({
                'cursor-default bg-primary!': page === value,
                'hover:bg-primary!': page !== value,
              })}
            >
              {value}
            </Button>
          ) : (
            <span
              key={`${value}-${index}`}
              aria-hidden
              className="flex size-7 items-center justify-center"
            >
              <EllipsisIcon size={16} />
            </span>
          )
        )}
        <Button
          variant="outline"
          size="icon"
          disabled={page === totalPages || disabled}
          onClick={() => setPage(Math.min(totalPages, page + 1))}
        >
          <ArrowRightIcon size={16} />
        </Button>
      </div>
      <Field orientation="horizontal" className="w-fit py-2">
        <FieldLabel htmlFor="select-rows-per-page">Rows per page</FieldLabel>
        <Select
          defaultValue={`${PAGINATION.DEFAULT_ITEMS_PER_PAGE}`}
          value={`${size}`}
          onValueChange={(v) => {
            const n = Number(v);
            if (
              !isNaN(n) &&
              n >= PAGINATION.MIN_ITEMS_PER_PAGE &&
              n <= PAGINATION.MAX_ITEMS_PER_PAGE
            ) {
              setSize(n);
            }
          }}
        >
          <SelectTrigger className="w-16" id="select-rows-per-page">
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="start">
            <SelectGroup>
              {PAGINATION.ITEMS_PER_PAGE_OPTIONS.map((sizeOption, index) => (
                <SelectItem key={index} value={`${sizeOption}`}>
                  {sizeOption}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>
    </div>
  );
};

export default EntityPagination;
