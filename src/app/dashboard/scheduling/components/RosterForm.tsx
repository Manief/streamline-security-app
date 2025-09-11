"use client";

import React from 'react';
import { SitePicker } from './SitePicker';
import { ShiftPatternSelector } from './ShiftPatternSelector';
import { OfficerGrid } from './OfficerGrid';
import { PreviewModal } from './PreviewModal';
import { Button } from '@/components/ui/button';
import { sampleOfficers, sampleSites } from '../lib/sample-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { Officer } from '../lib/types';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import type { DateRange } from 'react-day-picker';
import { Label } from '@/components/ui/label';

interface RosterFormProps {
    clientSites: string[];
}

export function RosterForm({ clientSites }: RosterFormProps) {
  const [selectedSiteName, setSelectedSiteName] = React.useState<string | null>(null);
  const [showPreview, setShowPreview] = React.useState(false);
  const [dateRange, setDateRange] = React.useState<DateRange | undefined>(undefined);
  const [assignedOfficers, setAssignedOfficers] = React.useState<Officer[]>(sampleOfficers);

  // In a real app, you'd fetch the full site object based on the name
  // For now, we'll find it in the sample data for the demo to work.
  const selectedSite = sampleSites.find(s => s.name === selectedSiteName);
  const isSiteSelected = !!selectedSite;

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>1. Select Site</CardTitle>
        </CardHeader>
        <CardContent>
          <SitePicker 
            sites={clientSites} 
            selectedSiteName={selectedSiteName}
            onSelectSite={setSelectedSiteName} 
          />
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>2. Select Date Range</CardTitle>
          <CardDescription>Select the start and end date for the roster.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
                <Label htmlFor="start-date">Start Date</Label>
                <Popover>
                    <PopoverTrigger asChild>
                    <Button
                        id="start-date"
                        variant={"outline"}
                        className={cn(
                        "w-full justify-start text-left font-normal",
                        !dateRange?.from && "text-muted-foreground"
                        )}
                    >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {dateRange?.from ? format(dateRange.from, "LLL dd, y") : <span>Pick a start date</span>}
                    </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        initialFocus
                        mode="single"
                        selected={dateRange?.from}
                        onSelect={(date) => {
                            setDateRange(prev => ({
                                ...prev,
                                from: date,
                                to: prev?.to && date && date > prev.to ? undefined : prev?.to
                            }))
                        }}
                        numberOfMonths={1}
                    />
                    </PopoverContent>
                </Popover>
            </div>
             <div className="space-y-2">
                <Label htmlFor="end-date">End Date</Label>
                <Popover>
                    <PopoverTrigger asChild>
                    <Button
                        id="end-date"
                        variant={"outline"}
                        className={cn(
                        "w-full justify-start text-left font-normal",
                        !dateRange?.to && "text-muted-foreground"
                        )}
                        disabled={!dateRange?.from}
                    >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {dateRange?.to ? format(dateRange.to, "LLL dd, y") : <span>Pick an end date</span>}
                    </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        initialFocus
                        mode="single"
                        selected={dateRange?.to}
                        onSelect={(date) => setDateRange(prev => ({...prev, to: date}))}
                        disabled={(date) =>
                            dateRange?.from ? date < dateRange.from : false
                        }
                        numberOfMonths={1}
                    />
                    </PopoverContent>
                </Popover>
            </div>
        </CardContent>
      </Card>
    
      <Card>
        <CardHeader>
          <CardTitle>3. Define Shift Pattern</CardTitle>
        </CardHeader>
        <CardContent>
           <fieldset disabled={!isSiteSelected} className="disabled:opacity-50">
              <ShiftPatternSelector requirements={selectedSite?.requirements || []} />
           </fieldset>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>4. Assign Officers</CardTitle>
            <CardDescription>Add officers and assign their shifts for the selected date range.</CardDescription>
        </CardHeader>
        <CardContent>
          <fieldset disabled={!isSiteSelected} className="disabled:opacity-50">
            <OfficerGrid 
              officers={assignedOfficers}
              setOfficers={setAssignedOfficers}
              dateRange={dateRange}
            />
          </fieldset>
        </CardContent>
      </Card>
      
      {isSiteSelected && (
        <div className="flex justify-end gap-4">
          <Button variant="outline">Save as Draft</Button>
          <Button onClick={() => setShowPreview(true)} disabled={!dateRange?.from || !dateRange?.to}>Preview & Confirm</Button>
        </div>
      )}
      
      {showPreview && selectedSite && (
        <PreviewModal
          site={selectedSite}
          officers={assignedOfficers}
          onClose={() => setShowPreview(false)}
          dateRange={dateRange}
        />
      )}
    </div>
  );
}
