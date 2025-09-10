"use server";

import { analyzeIncidentPatterns } from "@/ai/flows/analyze-incident-patterns";
import type { AnalyzeIncidentPatternsInput } from "@/ai/flows/analyze-incident-patterns";

export async function runAnalysis(input: AnalyzeIncidentPatternsInput) {
    try {
        JSON.parse(input.incidentData);
        JSON.parse(input.patrolPatterns);
    } catch (e) {
        throw new Error("Invalid JSON format in one of the inputs.");
    }
    
    const result = await analyzeIncidentPatterns(input);
    return result;
}
