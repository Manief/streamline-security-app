import { RosterForm } from "./components/RosterForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCompanySetup } from "./actions";

export default async function SchedulingPage() {
  const company = await getCompanySetup();
  const clientNames = company?.clients?.map(client => client.clientName) || [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create Monthly Roster</CardTitle>
        <CardDescription>
          Company: <strong>{company?.name}</strong><br />
          Select a client site from your Company Setup to begin scheduling.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <RosterForm clientSites={clientNames} />
      </CardContent>
    </Card>
  );
}
