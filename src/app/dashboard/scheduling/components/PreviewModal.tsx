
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
import type { Site } from '../lib/types';

interface PreviewModalProps {
  site: Site;
  onClose: () => void;
}

export function PreviewModal({ site, onClose }: PreviewModalProps) {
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
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button>Publish Roster</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
