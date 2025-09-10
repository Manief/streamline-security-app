
"use client";

import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import type { Site, Officer } from '../lib/types';
import { saveRosterToFirestore } from '../actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { eachDayOfInterval, format } from 'date-fns';
import type { DateRange } from 'react-day-picker';


interface PreviewModalProps {
  site: Site;
  officers: Officer[];
  onClose: () => void;
  dateRange?: DateRange;
}

export function PreviewModal({ site, officers, onClose, dateRange }: PreviewModalProps) {
  const [isSaving, setIsSaving] = React.useState(false);
  const { toast } = useToast();

  const handlePublish = async () => {
    setIsSaving(true);
    
    const rosterData = {
      site: site,
      officers: officers,
      // In a real app, you would also save dateRange and full shift details
    };
    
    const result = await saveRosterToFirestore(rosterData);
    
    if (result.success) {
      toast({
        title: "Roster Published",
        description: `The roster for ${site.name} has been saved successfully.`,
      });
      onClose();
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: result.error,
      });
    }
    
    setIsSaving(false);
  };
  
  const days = (dateRange?.from && dateRange?.to) ? eachDayOfInterval({ start: dateRange.from, end: dateRange.to }) : [];

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl">
        <DialogHeader>
          <DialogTitle>Roster Preview for {site.name}</DialogTitle>
          <DialogDescription>
             Review the generated schedule below. You can make adjustments before publishing.
          </DialogDescription>
        </DialogHeader>
        
        <div className="overflow-auto border rounded-lg max-h-[60vh]">
            <Table>
                <TableHeader className="sticky top-0 bg-muted/80 backdrop-blur-sm z-10">
                    <TableRow>
                        <TableHead className="w-[200px]">Name</TableHead>
                        <TableHead className="w-[150px]">Role</TableHead>
                        <TableHead className="w-[80px]">Grade</TableHead>
                        {days.map((day, i) => (
                            <TableHead key={i} className="p-2 text-center whitespace-nowrap min-w-[70px]">
                                {format(day, 'EEE d')}
                            </TableHead>
                        ))}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {officers.map((officer) => (
                        <TableRow key={officer.id}>
                            <TableCell className="font-medium">{officer.name}</TableCell>
                            <TableCell className="text-muted-foreground">{officer.role}</TableCell>
                            <TableCell className="text-muted-foreground">{officer.grade}</TableCell>
                            {days.map((_, dayIndex) => (
                                <TableCell key={dayIndex} className="p-2 text-center">
                                    {officer.shifts[dayIndex] || '-'}
                                </TableCell>
                            ))}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isSaving}>
            Cancel
          </Button>
          <Button onClick={handlePublish} disabled={isSaving}>
            {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Publish Roster
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

```</content>
  </change>
  <change>
    <file>src/app/dashboard/scheduling/components/RosterForm.tsx</file>
    <content><![CDATA[
"use client";

import React from 'react';
import { SitePicker } from './SitePicker';
import { ShiftPatternSelector } from './ShiftPatternSelector';
import { OfficerGrid } from './OfficerGrid';
import { PreviewModal } from './PreviewModal';
import { Button } from '@/components/ui/button';
import { sampleOfficers } from '../lib/sample-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { Site, Officer } from '../lib/types';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import type { DateRange } from 'react-day-picker';

interface RosterFormProps {
    sites: Site[];
}

export function RosterForm({ sites }: RosterFormProps) {
  const [selectedSiteId, setSelectedSiteId] = React.useState<string | null>(null);
  const [showPreview, setShowPreview] = React.useState(false);
  const [dateRange, setDateRange] = React.useState<DateRange | undefined>(undefined);
  const [assignedOfficers, setAssignedOfficers] = React.useState<Officer[]>(sampleOfficers);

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
              <CardTitle>2. Select Date Range</CardTitle>
              <CardDescription>Select the start and end date for the roster.</CardDescription>
            </CardHeader>
            <CardContent>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      id="date"
                      variant={"outline"}
                      className={cn(
                        "w-[300px] justify-start text-left font-normal",
                        !dateRange && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {dateRange?.from ? (
                        dateRange.to ? (
                          <>
                            {format(dateRange.from, "LLL dd, y")} -{" "}
                            {format(dateRange.to, "LLL dd, y")}
                          </>
                        ) : (
                          format(dateRange.from, "LLL dd, y")
                        )
                      ) : (
                        <span>Pick a date range</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      initialFocus
                      mode="range"
                      defaultMonth={dateRange?.from}
                      selected={dateRange}
                      onSelect={setDateRange}
                      numberOfMonths={2}
                    />
                  </PopoverContent>
                </Popover>
            </CardContent>
          </Card>
        
          <Card>
            <CardHeader>
              <CardTitle>3. Define Shift Pattern</CardTitle>
            </CardHeader>
            <CardContent>
              <ShiftPatternSelector requirements={selectedSite.requirements} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>4. Assign Officers</CardTitle>
               <CardDescription>Add officers and assign their shifts for the selected date range.</CardDescription>
            </CardHeader>
            <CardContent>
              <OfficerGrid 
                officers={assignedOfficers}
                setOfficers={setAssignedOfficers}
                dateRange={dateRange}
              />
            </CardContent>
          </Card>

          <div className="flex justify-end gap-4">
            <Button variant="outline">Save as Draft</Button>
            <Button onClick={() => setShowPreview(true)} disabled={!dateRange?.from || !dateRange?.to}>Preview & Confirm</Button>
          </div>
        </>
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
