
"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Officer } from '../lib/types';

interface OfficerGridProps {
  officers: Officer[];
}

export function OfficerGrid({ officers }: OfficerGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {officers.map(officer => (
        <Card key={officer.id} className="p-4 flex flex-col items-center justify-center text-center cursor-pointer hover:shadow-lg transition-shadow">
          <CardContent className="p-0 space-y-2">
            <p className="font-semibold">{officer.name}</p>
            <Badge variant="secondary">{officer.grade}</Badge>
            <p className="text-xs text-muted-foreground">{officer.id}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
