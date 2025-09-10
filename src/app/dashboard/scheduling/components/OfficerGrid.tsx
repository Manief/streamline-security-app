
"use client";

import React, { useState, useEffect } from 'react';
import { format, eachDayOfInterval, parseISO } from 'date-fns';
import type { Officer } from '../lib/types';
import type { DateRange } from 'react-day-picker';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

type OfficerGridProps = {
  officers: Officer[];
  setOfficers: (officers: Officer[]) => void;
  dateRange?: DateRange;
};

const roles = [
  'Site Manager', 'Supervisor', 'Duty Manager', 'Armed Response',
  'Controller', 'Access Controller', 'Patroller', 'Dog Handler',
  'CCTV Operator', 'Driver', 'Domestic', 'Other'
];

const gradings = ['A', 'B', 'C', 'D', 'E', 'Manager'];

export function OfficerGrid({ officers, setOfficers, dateRange }: OfficerGridProps) {
  const [newOfficer, setNewOfficer] = useState<Omit<Officer, 'id' | 'shifts'>>({ name: '', role: '', grade: 'C' });
  const [days, setDays] = useState<Date[]>([]);

  useEffect(() => {
    if (dateRange?.from && dateRange?.to) {
      const allDays = eachDayOfInterval({ start: dateRange.from, end: dateRange.to });
      setDays(allDays);
    } else {
        setDays([]);
    }
  }, [dateRange]);

  const handleAddOfficer = () => {
    if (!newOfficer.name || !newOfficer.role || !newOfficer.grade) return;
    const newOfficerData: Officer = {
      id: `new-${Math.random().toString(36).substr(2, 9)}`,
      ...newOfficer,
      shifts: Array(days.length).fill('')
    };
    setOfficers([...officers, newOfficerData]);
    setNewOfficer({ name: '', role: '', grade: 'C' });
  };

  const handleShiftChange = (officerIndex: number, dayIndex: number, value: string) => {
    const updatedOfficers = [...officers];
    if (!updatedOfficers[officerIndex].shifts) {
      updatedOfficers[officerIndex].shifts = Array(days.length).fill('');
    }
    updatedOfficers[officerIndex].shifts[dayIndex] = value;
    setOfficers(updatedOfficers);
  };
  
  if (!dateRange?.from || !dateRange?.to) {
    return <p className="text-muted-foreground">Please select a date range to begin assigning officers.</p>
  }


  return (
    <div className="space-y-4">
      {/* Add Officer Form */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end p-4 border rounded-lg">
        <div className='space-y-2'>
            <label className='text-sm font-medium'>Officer Name</label>
            <Input
            placeholder="e.g. John Doe"
            value={newOfficer.name}
            onChange={(e) => setNewOfficer({ ...newOfficer, name: e.target.value })}
            />
        </div>
        <div className='space-y-2'>
            <label className='text-sm font-medium'>Role</label>
             <Select value={newOfficer.role} onValueChange={(value) => setNewOfficer({ ...newOfficer, role: value })}>
                <SelectTrigger>
                    <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                    {roles.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                </SelectContent>
            </Select>
        </div>
        <div className='space-y-2'>
            <label className='text-sm font-medium'>Grade</label>
            <Select value={newOfficer.grade} onValueChange={(value) => setNewOfficer({ ...newOfficer, grade: value as any })}>
                <SelectTrigger>
                    <SelectValue placeholder="Select grade" />
                </SelectTrigger>
                <SelectContent>
                    {gradings.map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                </SelectContent>
            </Select>
        </div>
        <Button onClick={handleAddOfficer}>Add Officer</Button>
      </div>

      {/* Officer Grid */}
      <div className="overflow-auto border rounded-lg">
        <Table className="min-w-full">
          <TableHeader className="sticky top-0 z-10 bg-muted/80 backdrop-blur-sm">
            <TableRow>
              <TableHead className="p-2 text-left w-[200px] min-w-[200px]">Name</TableHead>
              <TableHead className="p-2 text-left w-[150px] min-w-[150px]">Role</TableHead>
              <TableHead className="p-2 text-left w-[80px] min-w-[80px]">Grade</TableHead>
              {days.map((day, i) => (
                <TableHead key={i} className="p-2 text-center whitespace-nowrap min-w-[100px]">
                  {format(day, 'EEE d')}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {officers.map((officer, officerIndex) => (
              <TableRow key={officer.id}>
                <TableCell className="p-2 font-medium">{officer.name}</TableCell>
                <TableCell className="p-2 text-muted-foreground">{officer.role}</TableCell>
                <TableCell className="p-2 text-muted-foreground">{officer.grade}</TableCell>
                {days.map((_, dayIndex) => (
                  <TableCell key={dayIndex} className="p-1 text-center">
                    <Select
                      value={(officer.shifts && officer.shifts[dayIndex]) || ''}
                      onValueChange={(value) => handleShiftChange(officerIndex, dayIndex, value)}
                    >
                        <SelectTrigger className="w-16 h-8 text-xs mx-auto">
                            <SelectValue placeholder="-" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="-">-</SelectItem>
                            <SelectItem value="D">D</SelectItem>
                            <SelectItem value="N">N</SelectItem>
                            <SelectItem value="X">X</SelectItem>
                        </SelectContent>
                    </Select>
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
