
"use client";

import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

interface SitePickerProps {
  sites: string[];
  selectedSiteName: string | null;
  onSelectSite: (siteName: string | null) => void;
}

export function SitePicker({ sites, selectedSiteName, onSelectSite }: SitePickerProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="site-picker">Site Name</Label>
      <Select value={selectedSiteName || ""} onValueChange={(value) => onSelectSite(value ? value : null)}>
        <SelectTrigger id="site-picker" className="w-full md:w-1/2">
          <SelectValue placeholder="Select a site..." />
        </SelectTrigger>
        <SelectContent>
          {sites && sites.length > 0 ? (
            sites.map(siteName => (
              <SelectItem key={siteName} value={siteName}>
                {siteName}
              </SelectItem>
            ))
          ) : (
            <SelectItem value="no-sites" disabled>No clients found in Company Setup.</SelectItem>
          )}
        </SelectContent>
      </Select>
    </div>
  );
}
