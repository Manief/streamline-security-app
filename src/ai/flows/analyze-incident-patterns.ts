'use server';

/**
 * @fileOverview An AI agent for analyzing incident data and patrol patterns to identify potential security risks.
 *
 * - analyzeIncidentPatterns - A function that triggers the analysis process.
 * - AnalyzeIncidentPatternsInput - The input type for the analyzeIncidentPatterns function.
 * - AnalyzeIncidentPatternsOutput - The return type for the analyzeIncidentPatterns function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeIncidentPatternsInputSchema = z.object({
  incidentData: z
    .string()
    .describe('A JSON string containing incident data, including timestamps, locations, and descriptions.'),
  patrolPatterns: z
    .string()
    .describe('A JSON string containing patrol patterns data, including timestamps, locations, and personnel.'),
});
export type AnalyzeIncidentPatternsInput = z.infer<typeof AnalyzeIncidentPatternsInputSchema>;

const AnalyzeIncidentPatternsOutputSchema = z.object({
  summary: z
    .string()
    .describe('A summary of the analysis, highlighting potential security risks and recommended improvements.'),
  anomalies: z
    .array(z.string())
    .describe('An array of identified anomalies in the incident data and patrol patterns.'),
  correlations: z
    .array(z.string())
    .describe('An array of identified correlations between incident data and patrol patterns.'),
  recommendations: z
    .array(z.string())
    .describe('An array of recommendations for improving security measures based on the analysis.'),
});
export type AnalyzeIncidentPatternsOutput = z.infer<typeof AnalyzeIncidentPatternsOutputSchema>;

export async function analyzeIncidentPatterns(input: AnalyzeIncidentPatternsInput): Promise<AnalyzeIncidentPatternsOutput> {
  return analyzeIncidentPatternsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeIncidentPatternsPrompt',
  input: {schema: AnalyzeIncidentPatternsInputSchema},
  output: {schema: AnalyzeIncidentPatternsOutputSchema},
  prompt: `You are an AI security analyst tasked with analyzing incident data and patrol patterns to identify potential security risks.

  Analyze the provided incident data and patrol patterns, looking for correlations, anomalies, and potential vulnerabilities.

  Incident Data: {{{incidentData}}}
  Patrol Patterns: {{{patrolPatterns}}}

  Provide a summary of your analysis, highlighting potential security risks and recommended improvements.
  Identify any anomalies in the data and any correlations between incident data and patrol patterns.
  Provide specific, actionable recommendations for improving security measures.

  Ensure your output is well-formatted and easy to understand.
  `,
});

const analyzeIncidentPatternsFlow = ai.defineFlow(
  {
    name: 'analyzeIncidentPatternsFlow',
    inputSchema: AnalyzeIncidentPatternsInputSchema,
    outputSchema: AnalyzeIncidentPatternsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
