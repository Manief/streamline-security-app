import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SiteRequirementsForm } from "./components/SiteRequirementsForm";

export default function SiteRequirementsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Site Requirements Setup</CardTitle>
        <CardDescription>
          Define the staffing requirements for a new site, including roles, grading, and shift coverage for different day types.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <SiteRequirementsForm />
      </CardContent>
    </Card>
  );
}
