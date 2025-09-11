
"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { Loader2, PlusCircle, Trash2 } from "lucide-react";
import { saveCompanyProfile } from "@/app/dashboard/company-setup/actions";
import type { CompanyProfile, Client } from "@/app/dashboard/company-setup/lib/types";
import { getCompanySetup } from "@/app/dashboard/scheduling/actions";

const initialCompanyData: Omit<CompanyProfile, 'id' | 'clients'> = {
    companyName: "",
    registrationNumber: "",
    vatNumber: "",
    sarsNumber: "",
    uifNumber: "",
    sdlNumber: "",
    providentFundNumber: "",
    psiraNumber: "",
    compensationFundNumber: "",
    cidbNumber: "",
    bbbeeLevel: "",
};

const initialClientData: Omit<Client, 'id'> = {
    clientName: "",
    clientAddress: "",
    contactName: "",
    title: "",
    contactNumber: "",
};

export function CompanySetupForm() {
  const [companyData, setCompanyData] = useState(initialCompanyData);
  const [clients, setClients] = useState<Client[]>([]);
  const [newClient, setNewClient] = useState(initialClientData);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    async function fetchCompanyProfile() {
      setIsLoading(true);
      try {
        const profile = await getCompanySetup();
        if (profile) {
            // We get back more than we need, so we map it to the form fields
            setCompanyData({
                companyName: profile.name || "",
                registrationNumber: profile.registrationNumber || "",
                vatNumber: profile.vatNumber || "",
                sarsNumber: profile.sarsNumber || "",
                uifNumber: profile.uifNumber || "",
                sdlNumber: profile.sdlNumber || "",
                providentFundNumber: profile.providentFundNumber || "",
                psiraNumber: profile.psiraNumber || "",
                compensationFundNumber: profile.compensationFundNumber || "",
                cidbNumber: profile.cidbNumber || "",
                bbbeeLevel: profile.bbbeeLevel || "",
            });
            setClients(profile.clients || []);
        }
      } catch (error) {
        console.error("Failed to fetch company profile:", error);
        toast({ variant: "destructive", title: "Error", description: "Could not load company data." });
      } finally {
        setIsLoading(false);
      }
    }
    fetchCompanyProfile();
  }, [toast]);


  const handleCompanyChange = (field: keyof typeof initialCompanyData, value: string) => {
    setCompanyData(prev => ({ ...prev, [field]: value }));
  };
  
  const handleClientChange = (field: keyof typeof initialClientData, value: string) => {
    setNewClient(prev => ({ ...prev, [field]: value }));
  };

  const handleAddClient = async () => {
    if (!newClient.clientName || !newClient.clientAddress) {
        toast({ variant: "destructive", title: "Missing Information", description: "Please provide at least a client name and address." });
        return;
    }
    const clientToAdd: Client = { ...newClient, id: `client-${Date.now()}` };
    const updatedClients = [...clients, clientToAdd];
    setClients(updatedClients);
    setNewClient(initialClientData); // Reset form

    // We don't save on every client add anymore, user will click "Save Company Profile"
    // This provides a better UX than a save on every single client addition.
    toast({ title: "Client Staged", description: `${clientToAdd.clientName} is ready to be saved.` });
  };

  const handleRemoveClient = (clientId: string) => {
    setClients(prev => prev.filter(c => c.id !== clientId));
    toast({ title: "Client Removed", description: "Client has been removed from the list." });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    const fullProfile: Omit<CompanyProfile, 'id'> = { ...companyData, clients };
    const result = await saveCompanyProfile(fullProfile);

    if (result.success) {
        toast({ title: "Success", description: "Company profile has been saved successfully." });
    } else {
        toast({ variant: "destructive", title: "Error", description: result.error });
    }
    setIsSaving(false);
  };

  const companyFormFields = [
    { label: "Company Name", key: "companyName" },
    { label: "Company Registration Number", key: "registrationNumber" },
    { label: "VAT Number", key: "vatNumber" },
    { label: "SARS Registration Number", key: "sarsNumber" },
    { label: "UIF Registration Number", key: "uifNumber" },
    { label: "SDL Reference Number", key: "sdlNumber" },
    { label: "Provident Fund Registration Number", key: "providentFundNumber" },
    { label: "PSIRA Registration Number", key: "psiraNumber" },
    { label: "Compensation Fund Number", key: "compensationFundNumber" },
    { label: "CIDB Registration Number", key: "cidbNumber" },
    { label: "B-BBEE Level", key: "bbbeeLevel" },
  ];

  if (isLoading) {
    return <div className="flex justify-center items-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
        <Card>
            <CardHeader>
                <CardTitle>Security Services Company Setup</CardTitle>
                <CardDescription>
                Capture all required registration details for compliance and operational readiness.
                </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {companyFormFields.map(({ label, key }) => (
                    <div key={key} className="grid gap-2">
                    <Label htmlFor={key}>{label}</Label>
                    <Input
                        id={key}
                        value={companyData[key as keyof typeof companyData]}
                        onChange={e => handleCompanyChange(key as keyof typeof companyData, e.target.value)}
                        placeholder={`Enter ${label}`}
                    />
                    </div>
                ))}
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Clients Setup</CardTitle>
                <CardDescription>Add and manage your clients.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 items-end">
                    <div className="grid gap-2 md:col-span-2">
                        <Label>Client Name</Label>
                        <Input value={newClient.clientName} onChange={(e) => handleClientChange("clientName", e.target.value)} placeholder="Client Co." />
                    </div>
                    <div className="grid gap-2 md:col-span-2">
                        <Label>Client Address</Label>
                        <Input value={newClient.clientAddress} onChange={(e) => handleClientChange("clientAddress", e.target.value)} placeholder="123 Business Rd" />
                    </div>
                     <div className="grid gap-2">
                        <Label>Contact Name</Label>
                        <Input value={newClient.contactName} onChange={(e) => handleClientChange("contactName", e.target.value)} placeholder="John Doe" />
                    </div>
                     <div className="grid gap-2">
                        <Label>Title</Label>
                        <Input value={newClient.title} onChange={(e) => handleClientChange("title", e.target.value)} placeholder="Manager" />
                    </div>
                    <div className="grid gap-2">
                        <Label>Contact Number</Label>
                        <Input value={newClient.contactNumber} onChange={(e) => handleClientChange("contactNumber", e.target.value)} placeholder="555-1234" />
                    </div>
                    <Button type="button" variant="outline" onClick={handleAddClient} disabled={isSaving}><PlusCircle className="mr-2 h-4 w-4" /> Add Client</Button>
                </div>

                <div className="border rounded-lg overflow-hidden">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Client Name</TableHead>
                                <TableHead>Address</TableHead>
                                <TableHead>Contact Name</TableHead>
                                <TableHead>Title</TableHead>
                                <TableHead>Contact Number</TableHead>
                                <TableHead className="w-12 text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {clients.length === 0 ? (
                                <TableRow><TableCell colSpan={6} className="text-center text-muted-foreground">No clients added yet.</TableCell></TableRow>
                            ) : (
                                clients.map((client) => (
                                    <TableRow key={client.id}>
                                        <TableCell className="font-medium">{client.clientName}</TableCell>
                                        <TableCell>{client.clientAddress}</TableCell>
                                        <TableCell>{client.contactName}</TableCell>
                                        <TableCell>{client.title}</TableCell>
                                        <TableCell>{client.contactNumber}</TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="icon" onClick={() => handleRemoveClient(client.id)}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>

        <div className="flex justify-end">
            <Button type="submit" disabled={isSaving}>
                {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Company Profile
            </Button>
        </div>
    </form>
  );
}
