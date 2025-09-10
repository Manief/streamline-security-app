"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { runAnalysis } from "./actions";
import type { AnalyzeIncidentPatternsOutput } from "@/ai/flows/analyze-incident-patterns";
import { Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const formSchema = z.object({
  incidentData: z.string().min(1, "Incident data is required."),
  patrolPatterns: z.string().min(1, "Patrol patterns are required."),
});

const sampleIncidentData = JSON.stringify([
    { "timestamp": "2023-10-26T02:00:00Z", "location": "North Gate", "description": "Unauthorized access attempt." },
    { "timestamp": "2023-10-27T23:10:00Z", "location": "Warehouse B", "description": "Broken window found." },
    { "timestamp": "2023-10-28T02:30:00Z", "location": "North Gate", "description": "Suspicious vehicle reported." }
], null, 2);

const samplePatrolPatterns = JSON.stringify([
    { "timestamp": "2023-10-26T01:00:00Z", "location": "Perimeter", "personnel": "Guard A" },
    { "timestamp": "2023-10-26T03:00:00Z", "location": "Perimeter", "personnel": "Guard B" },
    { "timestamp": "2023-10-27T23:00:00Z", "location": "Warehouse Area", "personnel": "Guard C" },
    { "timestamp": "2023-10-28T01:00:00Z", "location": "North Gate", "personnel": "Guard A" }
], null, 2);

export function AIAnalysisClient() {
  const [analysisResult, setAnalysisResult] = useState<AnalyzeIncidentPatternsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      incidentData: sampleIncidentData,
      patrolPatterns: samplePatrolPatterns,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAnalysisResult(null);
    try {
      const result = await runAnalysis(values);
      setAnalysisResult(result);
    } catch (error) {
      console.error("Analysis failed:", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="incidentData"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Incident Data (JSON)</FormLabel>
                  <FormControl>
                    <Textarea {...field} rows={12} placeholder="Enter incident data as a JSON string." className="font-mono text-xs"/>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="patrolPatterns"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Patrol Patterns (JSON)</FormLabel>
                  <FormControl>
                    <Textarea {...field} rows={12} placeholder="Enter patrol patterns as a JSON string." className="font-mono text-xs" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Analyze Patterns
          </Button>
        </form>
      </Form>

      {isLoading && <div className="flex justify-center items-center py-10"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}

      {analysisResult && (
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Analysis Results</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
                <AccordionItem value="item-1">
                    <AccordionTrigger>Summary</AccordionTrigger>
                    <AccordionContent className="prose max-w-none text-muted-foreground">
                        <p>{analysisResult.summary}</p>
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                    <AccordionTrigger>Anomalies</AccordionTrigger>
                    <AccordionContent className="prose max-w-none text-muted-foreground">
                        <ul className="list-disc pl-5 space-y-1">
                            {analysisResult.anomalies.map((item, index) => <li key={index}>{item}</li>)}
                        </ul>
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                    <AccordionTrigger>Correlations</AccordionTrigger>
                    <AccordionContent className="prose max-w-none text-muted-foreground">
                       <ul className="list-disc pl-5 space-y-1">
                            {analysisResult.correlations.map((item, index) => <li key={index}>{item}</li>)}
                        </ul>
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4">
                    <AccordionTrigger>Recommendations</AccordionTrigger>
                    <AccordionContent className="prose max-w-none text-muted-foreground">
                        <ul className="list-disc pl-5 space-y-1">
                            {analysisResult.recommendations.map((item, index) => <li key={index}>{item}</li>)}
                        </ul>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
