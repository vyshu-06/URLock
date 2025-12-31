'use server';

/**
 * @fileOverview Email scanning flow for detecting phishing attempts and malicious attachments.
 *
 * - scanEmailForPhishingAttempts - Function to scan emails for threats.
 * - ScanEmailInput - Input type for the scanEmailForPhishingAttempts function.
 * - ScanEmailOutput - Return type for the scanEmailForPhishingAttempts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ScanEmailInputSchema = z.object({
  emailContent: z.string().describe('The full content of the email to be scanned.'),
});
export type ScanEmailInput = z.infer<typeof ScanEmailInputSchema>;

const ScanEmailOutputSchema = z.object({
  isPhishing: z.boolean().describe('Whether the email is identified as a phishing attempt.'),
  threatLevel: z.string().describe('The level of threat detected in the email (e.g., high, medium, low).'),
  reason: z.string().describe('The reason for the phishing detection, including details of any malicious attachments or suspicious links.'),
});
export type ScanEmailOutput = z.infer<typeof ScanEmailOutputSchema>;

export async function scanEmailForPhishingAttempts(input: ScanEmailInput): Promise<ScanEmailOutput> {
  return scanEmailFlow(input);
}

const scanEmailPrompt = ai.definePrompt({
  name: 'scanEmailPrompt',
  input: {schema: ScanEmailInputSchema},
  output: {schema: ScanEmailOutputSchema},
  prompt: `You are an AI expert in identifying phishing attempts and malicious content in emails. Analyze the email content provided and determine if it is a phishing attempt. Assess the threat level and provide a reason for your analysis. 

Email Content: {{{emailContent}}}

Respond in a structured JSON format according to the schema. Be concise and provide specific details.
`,
});

const scanEmailFlow = ai.defineFlow(
  {
    name: 'scanEmailFlow',
    inputSchema: ScanEmailInputSchema,
    outputSchema: ScanEmailOutputSchema,
  },
  async input => {
    const {output} = await scanEmailPrompt(input);
    return output!;
  }
);
