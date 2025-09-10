import { RosterForm } from "./components/RosterForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCompanySetup } from "./actions"; // New function to fetch company name + clients

export default async function SchedulingPage() {
  const company = await getCompanySetup(); // { name: "DigitalSecurityOperations", clients: ["Toonblast", "Silverlake", ...] }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create Monthly Roster</CardTitle>
        <CardDescription>
          Company: <strong>{company.name}</strong><br />
          Select a client site from your Company Setup to begin scheduling.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <RosterForm clientSites={company.clients} />
      </CardContent>
    </Card>
  );
}
