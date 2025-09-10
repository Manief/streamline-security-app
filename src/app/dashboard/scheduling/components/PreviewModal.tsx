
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
import { sampleOfficers } from '../lib/sample-data';


interface PreviewModalProps {
  site: Site;
  onClose: () => void;
}

export function PreviewModal({ site, onClose }: PreviewModalProps) {
  const [isSaving, setIsSaving] = React.useState(false);
  const { toast } = useToast();

  const handlePublish = async () => {
    setIsSaving(true);
    // In a real app, you'd pass the actual assigned officers.
    // For now, we'll use the sample officers as a placeholder.
    const rosterData = {
      site: site,
      officers: sampleOfficers,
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


  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Roster Preview for {site.name}</DialogTitle>
          <DialogDescription>
            Review the generated schedule below. You can make adjustments before publishing.
          </DialogDescription>
        </DialogHeader>
        <div className="py-6">
          <p className="text-center text-muted-foreground">
            [A table or grid showing the full weekly schedule with officers assigned to shifts would be displayed here.]
          </p>
          <div className="mt-4 p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">Officers to be assigned:</h4>
            <div className="flex flex-wrap gap-2">
                {sampleOfficers.map(o => <span key={o.id} className="text-sm bg-background p-2 rounded-md">{o.name}</span>)}
            </div>
          </div>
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
