import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-call-message-for-suspicious-content.ts';
import '@/ai/flows/analyze-url-for-malicious-content.ts';
import '@/ai/flows/continuously-monitor-and-analyze-content.ts';
import '@/ai/flows/scan-email-for-phishing-attempts.ts';