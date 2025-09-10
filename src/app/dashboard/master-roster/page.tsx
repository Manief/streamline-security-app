import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getRosters } from "../scheduling/actions";
import { MasterRosterGrid } from "../scheduling/components/MasterRosterGrid";

export default async function MasterRosterPage() {
  const rosters = await getRosters();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Master Roster</CardTitle>
        <CardDescription>
          View all published rosters across all sites.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <MasterRosterGrid rosters={rosters} />
      </CardContent>
    </Card>
  );
}
