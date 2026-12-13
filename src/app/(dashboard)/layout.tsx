import MainSidebar from '@/components/app/main-sidebar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

const DashboardLayout = ({ children }: LayoutProps<'/'>) => {
  return (
    <SidebarProvider>
      <MainSidebar />
      <SidebarInset>
        <div className="mx-auto h-full w-full max-w-7xl">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default DashboardLayout;
