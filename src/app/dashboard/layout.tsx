"use client";
import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
  SidebarFooter,
  SidebarSeparator
} from "@/components/ui/sidebar";
import {
  Building2,
  AlertCircle,
  Car,
  Wrench,
  QrCode,
  FileText,
  Calendar,
  ClipboardCheck,
  ListTodo,
  Map,
  Book,
  Server,
  Landmark,
  Gavel,
  BarChart,
  Briefcase,
  Shirt,
  FileSignature,
  Bot,
  LogOut,
  User,
  Home,
  Users
} from "lucide-react";
import { Logo } from "@/components/logo";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const menuItems = [
    { href: "/dashboard", label: "Dashboard", icon: Home },
    { href: "/dashboard/company-setup", label: "Company Setup", icon: Building2 },
    { href: "/dashboard/incident-report", label: "Incident Report", icon: AlertCircle },
    { href: "/dashboard/vehicle-inspection", label: "Vehicle Inspection", icon: Car },
    { href: "/dashboard/equipment-report", label: "Equipment Report", icon: Wrench },
    { href: "/dashboard/qr-patrol-setup", label: "QR Patrol Setup", icon: QrCode },
    { href: "/dashboard/qr-patrol-report", label: "QR Patrol Report", icon: FileText },
    { href: "/dashboard/scheduling", label: "Scheduling", icon: Calendar },
    { href: "/dashboard/master-roster", label: "Master Roster", icon: Users },
    { href: "/dashboard/site-requirements", label: "Site Requirements", icon: ClipboardCheck },
    { href: "/dashboard/qr-patrol-management", label: "QR Patrol Management", icon: ListTodo },
    { href: "/dashboard/site-visit", label: "Site Visit", icon: Map },
    { href: "/dashboard/e-occurrence-register", label: "E-Occurrence Register", icon: Book },
    { href: "/dashboard/asset-register", label: "Asset Register", icon: Server },
    { href: "/dashboard/ai-analysis", label: "AI Pattern Analysis", icon: Bot },
    { href: "/dashboard/payroll", label: "Payroll", icon: Landmark },
    { href: "/dashboard/disciplinary-action", label: "Disciplinary Action", icon: Gavel },
    { href: "/dashboard/reports", label: "Monthly/Weekly Reports", icon: BarChart },
    { href: "/dashboard/job-descriptions", label: "Job Descriptions", icon: Briefcase },
    { href: "/dashboard/uniform-control", label: "Uniform Control", icon: Shirt },
    { href: "/dashboard/statutory-reports", label: "Statutory Reports", icon: FileSignature },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const pageTitle = menuItems.find((item) => pathname.startsWith(item.href))?.label || "Dashboard";

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center justify-between p-2">
            <Logo abbreviated />
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <Link href={item.href}>
                  <SidebarMenuButton
                    isActive={pathname.startsWith(item.href)}
                    tooltip={{ children: item.label }}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarSeparator />
        <SidebarFooter>
          <div className="flex items-center gap-3 p-2">
            <Avatar className="h-9 w-9">
              <AvatarFallback><User /></AvatarFallback>
            </Avatar>
            <div className="flex-1 overflow-hidden group-data-[collapsible=icon]:hidden">
                {user && (
                  <>
                    <p className="text-sm font-medium truncate text-sidebar-foreground">{user.name}</p>
                    <p className="text-xs truncate text-sidebar-foreground/70">{user.email}</p>
                  </>
                )}
            </div>
            <Button variant="ghost" size="icon" onClick={logout} className="text-sidebar-foreground group-data-[collapsible=icon]:w-full">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-16 items-center border-b px-4 sm:px-6">
          <SidebarTrigger className="mr-4 md:hidden"/>
          <div className="flex items-center gap-3">
             <h2 className="text-xl font-semibold">
                <span className="sm:hidden">SSO</span>
                <span className="hidden sm:inline-block">StreamlineSecurityOperations</span>
            </h2>
            <span className="text-xl font-normal text-muted-foreground hidden sm:inline-block">/</span>
            <h2 className="text-xl font-semibold text-muted-foreground hidden sm:inline-block">
                {pageTitle}
            </h2>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <SidebarTrigger className="hidden md:flex"/>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto bg-muted/30 p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
