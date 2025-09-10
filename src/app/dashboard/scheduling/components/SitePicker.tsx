
"use client";

import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import type { Site } from '../lib/types';

interface SitePickerProps {
  sites: Site[];
  onSelectSite: (siteId: number | null) => void;
}

export function SitePicker({ sites, onSelectSite }: SitePickerProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="site-picker">Site Name</Label>
      <Select onValueChange={(value) => onSelectSite(value ? parseInt(value) : null)}>
        <SelectTrigger id="site-picker" className="w-full md:w-1/2">
          <SelectValue placeholder="Select a site..." />
        </SelectTrigger>
        <SelectContent>
          {sites.map(site => (
            <SelectItem key={site.id} value={site.id.toString()}>
              {site.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
