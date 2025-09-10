
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type RosterTotalsProps = {
    officerCount: number;
    shiftsAssigned: number;
};

export function RosterTotals({ officerCount, shiftsAssigned }: RosterTotalsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Roster Totals</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-4 text-center">
        <div>
            <p className="text-2xl font-bold">{officerCount}</p>
            <p className="text-sm text-muted-foreground">Total Officers</p>
        </div>
        <div>
            <p className="text-2xl font-bold">{shiftsAssigned}</p>
            <p className="text-sm text-muted-foreground">Shifts Assigned</p>
        </div>
      </CardContent>
    </Card>
  );
}
