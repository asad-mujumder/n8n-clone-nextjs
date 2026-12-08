'use client';

import { useRouter } from 'next/navigation';
import EntityHeader from '@/components/app/rest-entity/entity-header';
import { useCreateWorkflow } from '../hooks/use-workflow';
import { useUpgradeToProModal } from '@/hooks/use-upgrade-to-pro-modal';

const WorkflowHeader = ({ disabled }: { disabled?: boolean }) => {
  const router = useRouter();
  const { mutate, isPending } = useCreateWorkflow();
  const { handleError, modal } = useUpgradeToProModal();
  const handleCreate = () => {
    mutate(
      { name: 'Workflow 3' },
      {
        onSuccess: (data) => {
          router.push(`/workflows/${data.id}`);
        },
        onError: (error) => {
          handleError(error);
        },
      }
    );
  };
  return (
    <>
      {modal}
      <EntityHeader
        title="Workflows"
        description="Create and manage your workflows"
        newButtonLabel="New Workflow"
        onNew={handleCreate}
        disabled={disabled}
        isCreating={isPending}
      />
    </>
  );
};

export default WorkflowHeader;
