"use client";

import type { AnalysisResult } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { AlertTriangle, ShieldCheck, ShieldAlert } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export function AnalysisResultCard({ result }: { result: AnalysisResult | null }) {
  const threatConfig = {
    high: {
      label: 'High Threat',
      color: 'bg-destructive text-destructive-foreground',
      borderColor: 'border-destructive',
      Icon: AlertTriangle,
    },
    medium: {
      label: 'Medium Threat',
      color: 'bg-accent text-accent-foreground',
      borderColor: 'border-accent',
      Icon: ShieldAlert,
    },
    low: {
      label: 'Low Threat',
      color: 'bg-primary text-primary-foreground',
      borderColor: 'border-primary',
      Icon: ShieldAlert,
    },
    none: {
      label: 'No Threat Detected',
      color: 'bg-secondary text-secondary-foreground',
      borderColor: 'border-border',
      Icon: ShieldCheck,
    },
  };

  const config = result ? threatConfig[result.threatLevel] || threatConfig.none : threatConfig.none;
  const confidence = result?.details.confidenceLevel !== undefined ? result.details.confidenceLevel * 100 : null;

  return (
    <Card className="min-h-[268px]">
      <CardHeader>
        <CardTitle>Analysis Result</CardTitle>
        <CardDescription>The latest scan result is displayed below.</CardDescription>
      </CardHeader>
      <CardContent>
        <AnimatePresence mode="wait">
          <motion.div
            key={result?.id || 'empty'}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {!result ? (
              <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted p-8 text-center h-[120px]">
                <p className="text-sm text-muted-foreground">Submit content to see the analysis result here.</p>
              </div>
            ) : (
              <Card className={cn("transition-colors", config.borderColor)}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{result.type} Analysis</CardTitle>
                  <config.Icon className="h-5 w-5 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <Badge className={cn(config.color)}>{config.label}</Badge>
                    {result.details.threatType && (
                      <Badge variant="outline">{result.details.threatType}</Badge>
                    )}
                  </div>
                  <p className="mt-4 text-xs text-muted-foreground break-all">
                    Scanned: <span className="font-mono">{result.content}</span>
                  </p>
                  <p className="mt-2 text-sm">{result.details.reason}</p>
                  {confidence !== null && (
                    <div className="mt-4">
                      <div className="flex justify-between text-xs text-muted-foreground mb-1">
                        <span>Confidence Level</span>
                        <span>{confidence.toFixed(0)}%</span>
                      </div>
                      <Progress value={confidence} aria-label={`${confidence}% confidence`} />
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </motion.div>
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
