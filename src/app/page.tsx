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
import { LayoutDashboard, Settings, Bot, ShieldCheck, FileText } from 'lucide-react';
import { AnalysisView } from '@/components/dashboard/analysis-view';
import { SettingsDialog } from '@/components/dashboard/settings-dialog';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function Home() {
  const features = [
    {
      icon: <Bot className="h-8 w-8 text-primary" />,
      title: "AI-Powered Detection",
      description: "Leverage advanced AI to identify sophisticated threats, including zero-day vulnerabilities and complex phishing schemes."
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: "Real-time Threat Analysis",
      description: "Instantly scan URLs, emails, and messages to detect malicious content before it can cause harm."
    },
    {
      icon: <FileText className="h-8 w-8 text-primary" />,
      title: "Comprehensive Reporting",
      description: "Receive detailed insights and reports on detected threats, helping you understand and mitigate risks."
    }
  ];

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
            <div className="flex w-full items-center justify-end gap-4">
              <SettingsDialog>
                <button className="flex items-center justify-center p-2 rounded-full hover:bg-accent/50 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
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
            <div className="mt-8">
              <h2 className="text-2xl font-headline font-bold tracking-tighter mb-4">Key Features</h2>
              <div className="grid gap-6 md:grid-cols-3">
                {features.map((feature, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        {feature.icon}
                        <div className="grid gap-1">
                          <CardTitle>{feature.title}</CardTitle>
                          <CardDescription>{feature.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
