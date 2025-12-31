'use server';

/**
 * @fileOverview Analyzes URLs for malicious content, spam, and phishing attempts.
 *
 * - analyzeUrl - A function that handles the URL analysis process.
 * - AnalyzeUrlInput - The input type for the analyzeUrl function.
 * - AnalyzeUrlOutput - The return type for the analyzeUrl function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeUrlInputSchema = z.object({
  url: z.string().url().describe('The URL to analyze.'),
});
export type AnalyzeUrlInput = z.infer<typeof AnalyzeUrlInputSchema>;

const AnalyzeUrlOutputSchema = z.object({
  isMalicious: z.boolean().describe('Whether the URL is malicious or not.'),
  threatType: z.string().describe('The type of threat detected (e.g., phishing, spam, malware).'),
  confidenceLevel: z.number().describe('The confidence level of the analysis (0-1).'),
  reason: z.string().describe('Reasoning behind the analysis results.'),
});
export type AnalyzeUrlOutput = z.infer<typeof AnalyzeUrlOutputSchema>;

export async function analyzeUrl(input: AnalyzeUrlInput): Promise<AnalyzeUrlOutput> {
  return analyzeUrlFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeUrlPrompt',
  input: {schema: AnalyzeUrlInputSchema},
  output: {schema: AnalyzeUrlOutputSchema},
  prompt: `You are a security expert analyzing URLs for potential threats.

  Analyze the following URL and determine if it is malicious, spam, or a phishing attempt.
  Provide a threat type, a confidence level, and a reason for your analysis.

  URL: {{{url}}}
  \n
  Based on your analysis, set isMalicious to true if the URL is determined to be a threat, otherwise set it to false.
  Consider the following aspects when analyzing the URL:
    - URL structure and domain reputation
    - Presence of suspicious keywords or patterns
    - Redirection behavior
    - Website content and associated resources
  `,
});

const analyzeUrlFlow = ai.defineFlow(
  {
    name: 'analyzeUrlFlow',
    inputSchema: AnalyzeUrlInputSchema,
    outputSchema: AnalyzeUrlOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
