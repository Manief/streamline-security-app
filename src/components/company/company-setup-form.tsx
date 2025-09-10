"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { useState } from "react";

type FormData = {
    companyName: string;
    registrationNumber: string;
    vatNumber: string;
    sarsNumber: string;
    uifNumber: string;
    sdlNumber: string;
    providentFundNumber: string;
    psiraNumber: string;
    compensationFundNumber: string;
    cidbNumber: string;
    bbbeeLevel: string;
};

export function CompanySetupForm() {
  const [formData, setFormData] = useState<FormData>({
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
  });

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitted:", formData);
    // Add validation, API call, or export logic here
  };

  return (
    <Card className="max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle>Security Services Company Setup</CardTitle>
        <CardDescription>
          Capture all required registration details for compliance and operational readiness.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {[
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
          ].map(({ label, key }) => (
            <div key={key} className="grid gap-2">
              <Label htmlFor={key}>{label}</Label>
              <Input
                id={key}
                value={formData[key as keyof typeof formData]}
                onChange={e => handleChange(key as keyof FormData, e.target.value)}
                placeholder={`Enter ${label}`}
              />
            </div>
          ))}

          <Button type="submit" className="w-full">
            Submit Company Details
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
