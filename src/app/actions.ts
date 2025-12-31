'use server';

import { z } from 'zod';
import { analyzeUrl, type AnalyzeUrlOutput } from '@/ai/flows/analyze-url-for-malicious-content';
import { scanEmailForPhishingAttempts, type ScanEmailOutput } from '@/ai/flows/scan-email-for-phishing-attempts';
import { analyzeCallMessage, type AnalyzeCallMessageOutput } from '@/ai/flows/analyze-call-message-for-suspicious-content';
import type { AnalysisResult } from '@/lib/types';

const urlSchema = z.object({
  content: z.string().url('Please enter a valid URL.'),
});

const textSchema = z.object({
  content: z.string().min(1, 'Content cannot be empty.'),
});

function normalizeThreatLevel(level: string): AnalysisResult['threatLevel'] {
  const lowerLevel = level.toLowerCase();
  if (['high', 'medium', 'low', 'none'].includes(lowerLevel)) {
    return lowerLevel as AnalysisResult['threatLevel'];
  }
  return 'none';
}

function createErrorResponse(message: string) {
  return { id: '', type: 'URL', content: '', timestamp: '', isMalicious: false, threatLevel: 'none' as const, details: { reason: '' }, error: message };
}

export async function submitForAnalysis(
  type: 'url' | 'email' | 'message',
  prevState: any,
  formData: FormData
): Promise<AnalysisResult> {
  try {
    let result: AnalysisResult;

    if (type === 'url') {
      const validatedFields = urlSchema.safeParse({ content: formData.get('content') });
      if (!validatedFields.success) {
        return createErrorResponse(validatedFields.error.flatten().fieldErrors.content?.[0] || 'Invalid input.');
      }
      const aiResult = await analyzeUrl({ url: validatedFields.data.content });
      result = {
        id: crypto.randomUUID(),
        type: 'URL',
        content: validatedFields.data.content,
        timestamp: new Date().toISOString(),
        isMalicious: aiResult.isMalicious,
        threatLevel: aiResult.isMalicious ? 'high' : 'none',
        details: {
          reason: aiResult.reason,
          threatType: aiResult.threatType,
          confidenceLevel: aiResult.confidenceLevel,
        },
      };
    } else if (type === 'email') {
      const validatedFields = textSchema.safeParse({ content: formData.get('content') });
      if (!validatedFields.success) {
        return createErrorResponse(validatedFields.error.flatten().fieldErrors.content?.[0] || 'Invalid input.');
      }
      const aiResult = await scanEmailForPhishingAttempts({ emailContent: validatedFields.data.content });
      result = {
        id: crypto.randomUUID(),
        type: 'Email',
        content: validatedFields.data.content.substring(0, 100) + '...',
        timestamp: new Date().toISOString(),
        isMalicious: aiResult.isPhishing,
        threatLevel: normalizeThreatLevel(aiResult.threatLevel),
        details: {
          reason: aiResult.reason,
        },
      };
    } else if (type === 'message') {
      const validatedFields = textSchema.safeParse({ content: formData.get('content') });
      if (!validatedFields.success) {
        return createErrorResponse(validatedFields.error.flatten().fieldErrors.content?.[0] || 'Invalid input.');
      }
      const aiResult = await analyzeCallMessage({ content: validatedFields.data.content });
      result = {
        id: crypto.randomUUID(),
        type: 'Message',
        content: validatedFields.data.content.substring(0, 100) + '...',
        timestamp: new Date().toISOString(),
        isMalicious: aiResult.isSuspicious,
        threatLevel: normalizeThreatLevel(aiResult.threatLevel),
        details: {
          reason: aiResult.reason,
        },
      };
    } else {
      return createErrorResponse('Invalid analysis type.');
    }
    
    return result;

  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return createErrorResponse(`Failed to analyze. Please try again. ${errorMessage}`);
  }
}