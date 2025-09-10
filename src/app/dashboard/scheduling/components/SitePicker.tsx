
"use client";

import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import type { Site } from '../lib/types';

interface SitePickerProps {
  sites: Site[];
  selectedSiteId: string | null;
  onSelectSite: (siteId: string | null) => void;
}

export function SitePicker({ sites, selectedSiteId, onSelectSite }: SitePickerProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="site-picker">Site Name</Label>
      <Select value={selectedSiteId || ""} onValueChange={(value) => onSelectSite(value ? value : null)}>
        <SelectTrigger id="site-picker" className="w-full md:w-1/2">
          <SelectValue placeholder="Select a site..." />
        </SelectTrigger>
        <SelectContent>
          {sites.length > 0 ? (
            sites.map(site => (
              <SelectItem key={site.id} value={site.id}>
                {site.name}
              </SelectItem>
            ))
          ) : (
            <SelectItem value="no-sites" disabled>No sites found in database.</SelectItem>
          )}
        </SelectContent>
      </Select>
    </div>
  );
}
