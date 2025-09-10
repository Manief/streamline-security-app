'use client';

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { saveSiteRequirements } from '../actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import type { Requirements } from '../lib/types';


const roles = [
  'Site Manager', 'Supervisor', 'Duty Manager', 'Armed Response',
  'Controller', 'Access Controller', 'Patroller', 'Dog Handler',
  'CCTV Operator', 'Driver', 'Domestic', 'Other'
];

const gradings = ['A', 'B', 'C', 'D', 'E', 'Manager'];
const dayTypes = ['weekdays', 'weekends', 'holidays'];
const shiftTypes = ['D', 'N'];


export function SiteRequirementsForm() {
  const [siteName, setSiteName] = useState('');
  const [requirements, setRequirements] = useState<Requirements>({});
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  const handleChange = (role: string, dayType: string, shiftType: string, value: number) => {
    setRequirements((prev) => ({
      ...prev,
      [role]: {
        ...prev[role],
        [dayType]: {
          ...prev[role]?.[dayType],
          [shiftType]: value
        }
      }
    }));
  };

  const handleSave = async () => {
    if (!siteName) {
        toast({
            variant: "destructive",
            title: "Error",
            description: "Please enter a site name.",
        });
        return;
    }
    
    setIsSaving(true);
    const result = await saveSiteRequirements({ name: siteName, requirements });
    
    if (result.success) {
        toast({
            title: "Success",
            description: `Site "${siteName}" has been saved.`,
        });
        setSiteName('');
        setRequirements({});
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
    <div className="space-y-6">
        <div>
            <label className="text-sm font-medium">Site Name</label>
            <Input
                type="text"
                placeholder="Enter the new site name"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                className="mt-2"
            />
        </div>

      <div className="overflow-auto border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Role</TableHead>
              <TableHead>Grading</TableHead>
              <TableHead className="text-center">Weekdays (D)</TableHead>
              <TableHead className="text-center">Weekdays (N)</TableHead>
              <TableHead className="text-center">Weekends (D)</TableHead>
              <TableHead className="text-center">Weekends (N)</TableHead>
              <TableHead className="text-center">Holidays (D)</TableHead>
              <TableHead className="text-center">Holidays (N)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {roles.map((role) => (
              <TableRow key={role}>
                <TableCell className="font-medium">{role}</TableCell>
                <TableCell>
                  <Select>
                    <SelectTrigger className='w-28'>
                      <SelectValue placeholder="Grade" />
                    </SelectTrigger>
                    <SelectContent>
                      {gradings.map((g) => (
                        <SelectItem key={g} value={g}>{g}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </TableCell>
                {dayTypes.map((dayType) =>
                  shiftTypes.map((shiftType) => (
                    <TableCell key={`${role}-${dayType}-${shiftType}`} className="p-1 text-center">
                      <Input
                        type="number"
                        min={0}
                        value={requirements[role]?.[dayType]?.[shiftType] || ''}
                        onChange={(e) =>
                          handleChange(role, dayType, shiftType, parseInt(e.target.value) || 0)
                        }
                        className="w-16 mx-auto text-center"
                      />
                    </TableCell>
                  ))
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex justify-end">
        <Button onClick={handleSave} disabled={isSaving}>
            {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Save Site Requirements
        </Button>
      </div>
    </div>
  );
}
