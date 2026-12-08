'use client';

import { Button } from '@/components/ui/button';
import { PlusIcon } from 'lucide-react';
import Link from 'next/link';

type EntityHeaderProps = {
  title: string;
  newButtonLabel: string;
  description?: string;
  disabled?: boolean;
  isCreating?: boolean;
} & (
  | { onNew: () => void; newButtonHref?: never }
  | { onNew?: never; newButtonHref: string }
  | { onNew?: never; newButtonHref?: never }
);

const EntityHeader = ({
  title,
  description,
  newButtonLabel,
  disabled,
  isCreating,
  onNew,
  newButtonHref,
}: EntityHeaderProps) => {
  return (
    <div className="flex w-full flex-col justify-between gap-y-4 sm:flex-row">
      <div className="flex flex-col">
        <h1
          className="text-[2.25rem] leading-[1.1] font-extrabold tracking-tight
            sm:text-5xl md:text-6xl lg:text-7xl"
        >
          {title}
        </h1>
        {description && (
          <p
            className="max-w-prose text-base leading-relaxed text-gray-600
              sm:text-lg md:text-xl"
          >
            {description}
          </p>
        )}
      </div>
      {newButtonHref ? (
        <Button
          size="lg"
          asChild
          className="h-10 rounded-lg px-4 text-sm font-medium sm:h-11 sm:px-5
            sm:text-base"
        >
          <Link href={newButtonHref} prefetch>
            <PlusIcon size={16} />
            <span>{newButtonLabel}</span>
          </Link>
        </Button>
      ) : (
        <Button
          size="lg"
          disabled={disabled || isCreating}
          className="h-10 rounded-lg px-4 text-sm font-medium sm:h-11 sm:px-5
            sm:text-base"
          onClick={onNew}
        >
          <PlusIcon size={16} />
          <span>{newButtonLabel}</span>
        </Button>
      )}
    </div>
  );
};

export default EntityHeader;
