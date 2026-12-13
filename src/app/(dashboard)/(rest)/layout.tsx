import { SidebarTrigger } from '@/components/ui/sidebar';

const NormalLayout = ({ children }: LayoutProps<'/'>) => {
  return (
    <div className="flex h-full w-full flex-col">
      <header
        className="flex h-14 shrink-0 items-center border-b px-4 md:hidden"
      >
        <SidebarTrigger />
      </header>
      <main className="flex-1 overflow-auto p-4 md:p-6">{children}</main>
    </div>
  );
};

export default NormalLayout;
