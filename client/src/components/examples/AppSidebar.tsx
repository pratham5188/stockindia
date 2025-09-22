import AppSidebar from '../AppSidebar';
import { SidebarProvider } from "@/components/ui/sidebar";

export default function AppSidebarExample() {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex-1 p-6">
          <h3 className="text-lg font-semibold">Sidebar Navigation</h3>
          <p className="text-muted-foreground">This sidebar provides navigation to all sections of the stock market app.</p>
        </div>
      </div>
    </SidebarProvider>
  );
}