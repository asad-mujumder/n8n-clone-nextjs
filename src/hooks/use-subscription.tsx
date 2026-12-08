import { useSession, customer } from '@/lib/auth-client';
import { useQuery } from '@tanstack/react-query';

export const useSubscription = () => {
  const { data } = useSession();
  const userId = data?.user.id;

  return useQuery({
    queryKey: ['subscription', userId],
    queryFn: async () => {
      const { data } = await customer.state();
      return data;
    },
    enabled: !!userId,
  });
};

export const useHasActiveSubscription = () => {
  const { data: customerState, isLoading, ...rest } = useSubscription();

  // Custom Logic based on App's payment subscription structure
  // Also can have different approach for trials
  const hasActiveSubscription =
    (customerState?.active_subscriptions?.length ?? 0) > 0;
  const subscription = hasActiveSubscription
    ? customerState?.active_subscriptions[0]
    : undefined;

  return {
    hasActiveSubscription,
    subscription,
    isSubscriptionLoading: isLoading,
    ...rest,
  };
};
