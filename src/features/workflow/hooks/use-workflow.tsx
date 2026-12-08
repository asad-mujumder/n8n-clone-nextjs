import { useTRPC } from '@/trpc/client';
import {
  useMutation,
  useQueryClient,
  useSuspenseQuery,
} from '@tanstack/react-query';
import { TRPCClientError } from '@trpc/client';
import { toast } from 'sonner';

export const useGetAllWorkflows = () => {
  const trpc = useTRPC();

  return useSuspenseQuery(trpc.workflow.getAllWorkflows.queryOptions());
};

export const useCreateWorkflow = () => {
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  return useMutation(
    trpc.workflow.createWorkflow.mutationOptions({
      onSuccess: (data) => {
        toast.success(`Successfully created workflow: ${data.name}`, {
          position: 'top-center',
        });
        queryClient.invalidateQueries(
          trpc.workflow.getAllWorkflows.queryOptions()
        );
      },
      onError: (error) => {
        if (!(
          error instanceof TRPCClientError && error.data?.code == 'FORBIDDEN'
        )) {
          toast.error(`Unable to create workflow: ${error.message}`, {
            position: 'top-center',
          });
        }
      },
    })
  );
};
