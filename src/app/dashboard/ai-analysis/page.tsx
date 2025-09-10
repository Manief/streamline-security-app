import { AIAnalysisClient } from "./analysis-client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AIAnalysisPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>AI-Powered Incident & Patrol Analysis</CardTitle>
        <CardDescription>
          Input your incident and patrol data in JSON format to identify potential security risks, anomalies, and correlations.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <AIAnalysisClient />
      </CardContent>
    </Card>
  );
}
