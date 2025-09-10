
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
