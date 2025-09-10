import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Building2, AlertCircle, QrCode, Car, BarChart, Settings } from "lucide-react";
import Link from "next/link";

const quickActions = [
  {
    title: "Setup New Company",
    description: "Configure a new company profile",
    icon: Building2,
    href: "/dashboard/company-setup",
  },
  {
    title: "Incident Report",
    description: "Report a new incident",
    icon: AlertCircle,
    href: "/dashboard/incident-report",
  },
  {
    title: "QR Patrol",
    description: "Setup QR patrol points",
    icon: QrCode,
    href: "/dashboard/qr-patrol-setup",
  },
  {
    title: "Vehicle Inspection",
    description: "Create vehicle inspection report",
    icon: Car,
    href: "/dashboard/vehicle-inspection",
  },
  {
    title: "Reports",
    description: "View all reports",
    icon: BarChart,
    href: "/dashboard/reports",
  },
  {
    title: "Settings",
    description: "System configuration",
    icon: Settings,
    href: "/dashboard/settings",
  },
];

export default function DashboardPage() {
  return (
    <div>
      <h3 className="text-2xl font-bold mb-6">Quick Actions</h3>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {quickActions.map((action) => (
          <Link href={action.href} key={action.title} className="group">
            <Card className="flex flex-col items-center justify-center p-6 text-center transition-all hover:shadow-lg hover:-translate-y-1 h-full">
              <CardHeader className="p-0">
                <div className="mb-4">
                  <action.icon className="h-12 w-12 text-primary mx-auto transition-colors group-hover:text-accent" />
                </div>
                <CardTitle className="text-lg">{action.title}</CardTitle>
              </CardHeader>
              <CardDescription className="mt-2">{action.description}</CardDescription>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
