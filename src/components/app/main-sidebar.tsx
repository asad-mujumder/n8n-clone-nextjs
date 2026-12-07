'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import {
  FolderOpenIcon,
  KeyIcon,
  HistoryIcon,
  MoveLeftIcon,
  MoveRightIcon,
  StarIcon,
  CreditCardIcon,
  LogOutIcon,
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '../ui/sidebar';
import Link from 'next/link';
import { Button } from '../ui/button';
import Image from 'next/image';
import { useMediaQuery } from '@/hooks/use-media-query';
import { checkout, customer, signOut } from '@/lib/auth-client';
import { toast } from 'sonner';
import { useHasActiveSubscription } from '@/hooks/use-subscription';

const menuItems = [
  {
    title: 'Main',
    items: [
      {
        title: 'Workflows',
        icon: FolderOpenIcon,
        url: '/workflows',
      },
      {
        title: 'Credentials',
        icon: KeyIcon,
        url: '/credentials',
      },
      {
        title: 'Executions',
        icon: HistoryIcon,
        url: '/executions',
      },
    ],
  },
];

const MainSidebar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const queryClient = useQueryClient();
  const { hasActiveSubscription, isSubscriptionLoading } =
    useHasActiveSubscription();
  const { open, toggleSidebar } = useSidebar();
  const isSmallScreen = useMediaQuery('(max-width: 767px)');
  console.log(isSmallScreen);

  return (
    <Sidebar variant="floating" collapsible="icon">
      <SidebarHeader>
        <Button
          size="icon-lg"
          variant="ghost"
          onClick={toggleSidebar}
          className="self-end rounded-full"
        >
          {isSmallScreen ? (
            <MoveLeftIcon size={16} />
          ) : open ? (
            <MoveLeftIcon size={16} />
          ) : (
            <MoveRightIcon size={16} />
          )}
        </Button>
        <SidebarMenuItem>
          <SidebarMenuButton asChild className="h-10 gap-x-4 px-4">
            <Link href="/workflows" prefetch>
              <Image
                alt="n8n-clone"
                src="/images/logos/logo.svg"
                width={30}
                height={30}
              />
              <span className="text-sm font-semibold">N8N Clone</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarHeader>
      <SidebarContent>
        {menuItems.map((menuGroup) => (
          <SidebarGroup key={menuGroup.title}>
            <SidebarMenu className="gap-1">
              {menuGroup.items.map((menuItem) => (
                <SidebarMenuItem key={menuItem.title}>
                  <SidebarMenuButton
                    tooltip={menuItem.title}
                    isActive={
                      menuItem.url === '/'
                        ? pathname === '/'
                        : pathname.startsWith(menuItem.url)
                    }
                    className="h-10 gap-x-4 px-4"
                    asChild
                  >
                    <Link href={menuItem.url} prefetch>
                      <menuItem.icon size={16} />
                      <span>{menuItem.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          {!hasActiveSubscription && !isSubscriptionLoading && (
            <SidebarMenuItem>
              <SidebarMenuButton
                tooltip="Upgrade to Pro"
                className="h-10 gap-x-4 px-4"
                onClick={() => checkout({ slug: 'pro' })}
              >
                <StarIcon size={16} />
                <span>Upgrade to Pro</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )}
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="Billing Portal"
              className="h-10 gap-x-4 px-4"
              onClick={() => customer.portal()}
            >
              <CreditCardIcon size={16} />
              <span>Billing Portal</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="Sign Out"
              className="h-10 gap-x-4 px-4"
              onClick={async () => {
                await signOut({
                  fetchOptions: {
                    onSuccess: () => {
                      queryClient.clear();
                      router.replace('/login');
                      router.refresh();
                    },
                    onError: (context) => {
                      toast.error(context.error.message, {
                        position: 'top-center',
                      });
                    },
                  },
                });
              }}
            >
              <LogOutIcon size={16} />
              <span>Sign Out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

export default MainSidebar;
