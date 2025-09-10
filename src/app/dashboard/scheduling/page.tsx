
import { RosterForm } from "./components/RosterForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { getSites } from "./actions";
import { sampleSites } from "./lib/sample-data";

export default async function SchedulingPage() {
  // const sites = await getSites();
  const sites = sampleSites; // Using sample data until Firestore API is enabled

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
