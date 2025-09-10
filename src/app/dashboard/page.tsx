import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { EfficiencyHighlight } from "@/components/EfficiencyHighlight";
import Image from "next/image";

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
        <CardContent>
            <div className="relative aspect-[2/1] w-full overflow-hidden rounded-lg">
                 <Image
                    src="https://picsum.photos/seed/dashboard/800/400"
                    alt="Office workspace"
                    fill
                    className="object-cover"
                    data-ai-hint="office workspace"
                />
            </div>
        </CardContent>
      </Card>

      <Card>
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
      </Card>

      <Card>
        <div className="p-6">
            <CardHeader className="p-0">
                <CardTitle className="text-2xl mb-4">Automated Reporting</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
                <p className="text-muted-foreground">
                    Generate comprehensive reports automatically, saving time and reducing human error while providing valuable insights and quick access to Company Functions including comprehensive reporting
                </p>
            </CardContent>
        </div>
      </Card>

      <EfficiencyHighlight />
    </div>
  );
}
