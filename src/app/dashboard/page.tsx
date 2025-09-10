import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Welcome to your Dashboard</CardTitle>
          <CardDescription>
            You can navigate to different sections of the application using the sidebar.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
