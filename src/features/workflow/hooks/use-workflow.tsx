import { useTRPC } from '@/trpc/client';
import {
  useMutation,
  useQueryClient,
  useSuspenseQuery,
} from '@tanstack/react-query';
import { TRPCClientError } from '@trpc/client';
import { toast } from 'sonner';
import { useWorkflowsSearchParams } from './use-workflows-search-params';

export const useGetAllWorkflows = () => {
  const trpc = useTRPC();
  const [params] = useWorkflowsSearchParams();
  const { data: response } = useSuspenseQuery(
    trpc.workflow.getAllWorkflows.queryOptions(params)
  );

  return response.data;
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
          trpc.workflow.getAllWorkflows.queryOptions({})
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
