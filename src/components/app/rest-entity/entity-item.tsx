'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ClassValue, cn } from 'cn';
import { MoreVerticalIcon, TrashIcon } from 'lucide-react';
import Link from 'next/link';
import { ReactNode } from 'react';

interface EntityItemProps {
  title: string;
  href: string;
  subtitle?: ReactNode;
  image?: ReactNode;
  actions?: ReactNode;
  onRemove?: () => void;
  isRemoving?: boolean;
  className?: ClassValue;
}

export const EntityItem = ({
  title,
  href,
  subtitle,
  image,
  actions,
  onRemove,
  isRemoving,
  className,
}: EntityItemProps) => {
  return (
    <Link href={href} prefetch>
      <Card
        className={cn(
          'cursor-pointer p-4 shadow-none hover:shadow',
          isRemoving && 'cursor-not-allowed opacity-50',
          className
        )}
      >
        <div className="flex items-center justify-between gap-x-4">
          {image}
          <CardHeader className="flex-1">
            <CardTitle className="text-base font-medium">{title}</CardTitle>
            {!!subtitle && (
              <CardDescription className="text-xs">{subtitle}</CardDescription>
            )}
          </CardHeader>
          {actions ||
            (onRemove && (
              <div className="flex items-center gap-x-4">
                {actions}
                {!!onRemove && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <MoreVerticalIcon size={16} />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="end"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <DropdownMenuItem
                        variant="destructive"
                        className="cursor-pointer"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          if (isRemoving) return;
                          if (!!onRemove) onRemove();
                        }}
                      >
                        <TrashIcon size={16} />
                        <span>Delete</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
            ))}
        </div>
      </Card>
    </Link>
  );
};
