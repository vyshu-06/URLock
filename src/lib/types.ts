export type AnalysisResult = {
  id: string;
  type: 'URL' | 'Email' | 'Message';
  content: string;
  timestamp: string;
  isMalicious: boolean;
  threatLevel: 'high' | 'medium' | 'low' | 'none';
  details: {
    reason: string;
    threatType?: string;
    confidenceLevel?: number;
  };
  error?: string;
};
