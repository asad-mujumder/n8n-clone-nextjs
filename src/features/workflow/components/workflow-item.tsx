'use client';
import { EntityItem } from '@/components/app/rest-entity/entity-item';
import { formatDistanceToNow } from 'date-fns';
import type { Workflow } from '@/generated/prisma/browser';
import { WorkflowIcon } from 'lucide-react';
import { useDeleteWorkflow } from '../hooks/use-workflow';

interface WorkflowItemProps {
  workflow: Workflow;
}

export const WorkflowItem = ({ workflow }: WorkflowItemProps) => {
  const { mutate, isPending } = useDeleteWorkflow();
  return (
    <EntityItem
      title={workflow.name}
      href={`/workflows/${workflow.id}`}
      subtitle={
        <>
          Updated{' '}
          {formatDistanceToNow(workflow.updatedAt, {
            addSuffix: true,
          })}{' '}
          &bull; Created{' '}
          {formatDistanceToNow(workflow.createdAt, { addSuffix: true })}
        </>
      }
      image={
        <div className="flex size-8 items-center justify-center">
          <WorkflowIcon size={20} />
        </div>
      }
      onRemove={() => {
        mutate({ id: workflow.id });
      }}
      isRemoving={isPending}
    />
  );
};
