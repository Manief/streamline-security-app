"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from 'date-fns';

type Roster = {
    id: string;
    siteName: string;
    createdAt: {
        seconds: number;
        nanoseconds: number;
    };
    assignedOfficerIds: string[];
};

type MasterRosterGridProps = {
  rosters: Roster[];
};

export function MasterRosterGrid({ rosters = [] }: MasterRosterGridProps) {
  if (rosters.length === 0) {
    return <p className="text-muted-foreground">No rosters have been published yet.</p>;
  }

  return (
    <div className="border rounded-lg overflow-hidden">
        <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Site Name</TableHead>
                <TableHead>Date Published</TableHead>
                <TableHead className="text-center">Officers Assigned</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {rosters.map((roster) => (
                <TableRow key={roster.id}>
                    <TableCell className="font-medium">{roster.siteName}</TableCell>
                    <TableCell>{format(new Date(roster.createdAt.seconds * 1000), 'PPP')}</TableCell>
                    <TableCell className="text-center">
                        <Badge variant="secondary">{roster.assignedOfficerIds.length}</Badge>
                    </TableCell>
                </TableRow>
                ))}
            </TableBody>
        </Table>
    </div>
  );
}
