
"use client";

import React from 'react';
import { SitePicker } from './SitePicker';
import { ShiftPatternSelector } from './ShiftPatternSelector';
import { OfficerGrid } from './OfficerGrid';
import { PreviewModal } from './PreviewModal';
import { Button } from '@/components/ui/button';
import { sampleOfficers } from '../lib/sample-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Site } from '../lib/types';

interface RosterFormProps {
    sites: Site[];
}

export function RosterForm({ sites }: RosterFormProps) {
  const [selectedSiteId, setSelectedSiteId] = React.useState<string | null>(null);
  const [showPreview, setShowPreview] = React.useState(false);

  const selectedSite = sites.find(s => s.id === selectedSiteId);

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>1. Select Site</CardTitle>
        </CardHeader>
        <CardContent>
          <SitePicker 
            sites={sites} 
            selectedSiteId={selectedSiteId}
            onSelectSite={setSelectedSiteId} 
          />
        </CardContent>
      </Card>

      {selectedSite && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>2. Define Shift Pattern</CardTitle>
            </CardHeader>
            <CardContent>
              <ShiftPatternSelector requirements={selectedSite.requirements} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>3. Assign Officers</CardTitle>
            </CardHeader>
            <CardContent>
              <OfficerGrid officers={sampleOfficers} />
            </CardContent>
          </Card>

          <div className="flex justify-end gap-4">
            <Button variant="outline">Save as Draft</Button>
            <Button onClick={() => setShowPreview(true)}>Preview & Confirm</Button>
          </div>
        </>
      )}

      {showPreview && selectedSite && (
        <PreviewModal
          site={selectedSite}
          onClose={() => setShowPreview(false)}
        />
      )}
    </div>
  );
}
