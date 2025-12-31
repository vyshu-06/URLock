import {
  Sidebar,
  SidebarProvider,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import { LayoutDashboard, Settings, Bell } from 'lucide-react';
import { AnalysisView } from '@/components/dashboard/analysis-view';
import { SettingsDialog } from '@/components/dashboard/settings-dialog';
import { Notifications } from '@/components/dashboard/notifications';
import { ThemeToggle } from '@/components/dashboard/theme-toggle';


export default function Home() {

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" variant="sidebar">
        <SidebarHeader className="p-4">
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton href="#" isActive={true} tooltip="Dashboard">
                <LayoutDashboard />
                <span>Dashboard</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="flex min-h-screen w-full flex-col">
          <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
            <div className="flex items-center gap-4 md:hidden">
              <SidebarTrigger />
              <Logo />
            </div>
            <div className="flex w-full items-center justify-end gap-2">
               <Notifications />
               <ThemeToggle />
              <SettingsDialog>
                <button className="flex items-center justify-center p-2 rounded-full hover:bg-accent hover:text-accent-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                  <Settings className="h-5 w-5" />
                  <span className="sr-only">Settings</span>
                </button>
              </SettingsDialog>
            </div>
          </header>
          <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
            <div className="grid gap-4">
              <div>
                <h1 className="text-3xl font-headline font-bold tracking-tighter">Security Dashboard</h1>
                <p className="text-muted-foreground">Analyze URLs, emails, and messages for threats in real-time.</p>
              </div>
              <AnalysisView />
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
