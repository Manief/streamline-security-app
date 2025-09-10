
"use client";

import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import type { ShiftRequirement } from '../lib/types';

interface ShiftPatternSelectorProps {
  requirements: ShiftRequirement[];
}

export function ShiftPatternSelector({ requirements }: ShiftPatternSelectorProps) {
  return (
    <div>
      <p className="text-sm text-muted-foreground mb-4">
        Define the number of officers required for each shift type and day.
      </p>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Shift</TableHead>
              <TableHead className="text-center">Mon</TableHead>
              <TableHead className="text-center">Tue</TableHead>
              <TableHead className="text-center">Wed</TableHead>
              <TableHead className="text-center">Thu</TableHead>
              <TableHead className="text-center">Fri</TableHead>
              <TableHead className="text-center">Sat</TableHead>
              <TableHead className="text-center">Sun</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {requirements.map((req) => (
              <TableRow key={req.shiftType}>
                <TableCell className="font-medium">{req.shiftType} ({req.time})</TableCell>
                {[...Array(7)].map((_, dayIndex) => (
                  <TableCell key={dayIndex}>
                    <Input type="number" defaultValue={req.required} className="w-16 text-center mx-auto" />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
