
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { EfficiencyHighlight } from "@/components/EfficiencyHighlight";
import Image from "next/image";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <Card>
        <CardContent className="p-0">
          <div className="relative aspect-[2/1] w-full overflow-hidden rounded-t-lg">
            <Image
              src="/sso1.png"
              alt="Office workspace"
              fill
              className="object-cover"
              data-ai-hint="office workspace"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6">
              <CardTitle className="text-3xl text-white">Welcome to your Dashboard</CardTitle>
              <CardDescription className="mt-2 text-base text-white/90">
                You can navigate to different sections of the application using the sidebar.
              </CardDescription>
            </div>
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
