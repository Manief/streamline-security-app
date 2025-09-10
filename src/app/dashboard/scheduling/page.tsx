
import { RosterForm } from "./components/RosterForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getSites } from "./actions";

export default async function SchedulingPage() {
  const sites = await getSites();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create Weekly Roster</CardTitle>
        <CardDescription>
          Select a site, define shift patterns, and assign officers to generate the weekly schedule.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <RosterForm sites={sites} />
      </CardContent>
    </Card>
  );
}
