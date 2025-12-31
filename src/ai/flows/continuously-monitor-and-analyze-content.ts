// Continuously monitor and analyze content
'use server';

/**
 * @fileOverview A flow for continuously monitoring and analyzing content (URLs, emails, messages) for malicious content, spam, and phishing attempts.
 *
 * - continuouslyMonitorAndAnalyzeContent - A function that initiates the content monitoring and analysis process.
 * - ContentAnalysisInput - The input type for the continuouslyMonitorAndAnalyzeContent function.
 * - ContentAnalysisOutput - The return type for the continuouslyMonitorAndAnalyzeContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContentAnalysisInputSchema = z.object({
  contentType: z.enum(['url', 'email', 'message']).describe('The type of content to analyze (URL, email, or message).'),
  content: z.string().describe('The content to be analyzed.'),
});
export type ContentAnalysisInput = z.infer<typeof ContentAnalysisInputSchema>;

const ContentAnalysisOutputSchema = z.object({
  isMalicious: z.boolean().describe('Whether the content is identified as malicious.'),
  threatLevel: z.enum(['low', 'medium', 'high']).describe('The threat level of the content.'),
  analysisReport: z.string().describe('A detailed report of the content analysis.'),
});
export type ContentAnalysisOutput = z.infer<typeof ContentAnalysisOutputSchema>;

export async function continuouslyMonitorAndAnalyzeContent(input: ContentAnalysisInput): Promise<ContentAnalysisOutput> {
  return continuouslyMonitorAndAnalyzeContentFlow(input);
}

const contentAnalysisPrompt = ai.definePrompt({
  name: 'contentAnalysisPrompt',
  input: {schema: ContentAnalysisInputSchema},
  output: {schema: ContentAnalysisOutputSchema},
  prompt: `You are an AI model specialized in analyzing content for malicious activity, spam, and phishing attempts.

  Analyze the following content and determine if it is malicious. Provide a threat level (low, medium, or high) and a detailed analysis report.

  Content Type: {{{contentType}}}
  Content: {{{content}}}

  Respond in a JSON format.
  `,
});

const continuouslyMonitorAndAnalyzeContentFlow = ai.defineFlow(
  {
    name: 'continuouslyMonitorAndAnalyzeContentFlow',
    inputSchema: ContentAnalysisInputSchema,
    outputSchema: ContentAnalysisOutputSchema,
  },
  async input => {
    const {output} = await contentAnalysisPrompt(input);
    return output!;
  }
);
