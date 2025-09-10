import { RosterForm } from "./components/RosterForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SchedulingPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Create Weekly Roster</CardTitle>
        <CardDescription>
          Select a site, define shift patterns, and assign officers to generate the weekly schedule.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <RosterForm />
      </CardContent>
    </Card>
  );
}
