import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Building2, AlertCircle, QrCode, Bot } from 'lucide-react';
import Image from 'next/image';

const featuresData = [
    {
      icon: <Building2 className="h-8 w-8 text-primary" />,
      title: 'Company Setup',
      description: 'Quickly set up and manage your company profile and users.',
      href: '/dashboard/company-setup'
    },
    {
      icon: <AlertCircle className="h-8 w-8 text-primary" />,
      title: 'Incident Report',
      description: 'Report and track incidents in real-time with our secure system.',
      href: '/dashboard/incident-report'
    },
    {
      icon: <QrCode className="h-8 w-8 text-primary" />,
      title: 'QR Patrol System',
      description: 'Manage patrols and site visits with our QR code technology.',
      href: '/dashboard/qr-patrol-setup'
    },
    {
        icon: <Bot className="h-8 w-8 text-primary" />,
        title: 'AI Pattern Analysis',
        description: 'Leverage AI to analyze incident and patrol data for insights.',
        href: '/dashboard/ai-analysis'
    },
  ];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Welcome to your Dashboard</CardTitle>
          <CardDescription>
            You can navigate to different sections of the application using the sidebar.
          </CardDescription>
        </CardHeader>
      </Card>

      <div>
        <h2 className="text-2xl font-semibold mb-4">Core Features of Our Solutions</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuresData.map((feature) => (
                <Card key={feature.title}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            {feature.title}
                        </CardTitle>
                        {feature.icon}
                    </CardHeader>
                    <CardContent>
                        <p className="text-xs text-muted-foreground">{feature.description}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
      </div>

      <Card>
        <div className="grid md:grid-cols-2 items-center">
            <div className="p-6">
                <CardHeader className="p-0">
                    <CardTitle className="text-2xl mb-4">Real-Time Monitoring</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <p className="text-muted-foreground">
                        Stay ahead of potential threats with live tracking and monitoring capabilities, ensuring immediate responses to incidents as they arise.
                    </p>
                </CardContent>
            </div>
            <div className="relative h-64 md:h-full w-full">
                <Image
                    src="https://picsum.photos/seed/guards/600/400"
                    alt="Security guards monitoring systems"
                    width={600}
                    height={400}
                    className="w-full h-full object-cover rounded-r-lg"
                    data-ai-hint="security guards"
                />
            </div>
        </div>
      </Card>
    </div>
  );
}
