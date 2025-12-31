"use client";

import { useState, useTransition, useEffect } from 'react';
import { useFormState } from 'react-dom';
import { useToast } from '@/hooks/use-toast';
import { submitForAnalysis } from '@/app/actions';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { AnalysisResultCard } from './analysis-result-card';
import type { AnalysisResult } from '@/lib/types';
import { Loader2, Link, Mail, MessageSquare } from 'lucide-react';
import { RecentActivityTable } from './recent-activity-table';

const initialState: AnalysisResult = {
  id: '',
  type: 'URL',
  content: '',
  timestamp: '',
  isMalicious: false,
  threatLevel: 'none',
  details: { reason: '' },
  error: undefined,
};

type AnalysisType = 'url' | 'email' | 'message';

export function AnalysisView() {
  const [activeTab, setActiveTab] = useState<AnalysisType>('url');
  const [isPending, startTransition] = useTransition();
  const [formState, formAction] = useFormState(submitForAnalysis.bind(null, activeTab), initialState);
  
  const [latestResult, setLatestResult] = useState<AnalysisResult | null>(null);
  const [recentScans, setRecentScans] = useState<AnalysisResult[]>([]);

  const { toast } = useToast();

  useEffect(() => {
    if (formState && formState.id) { // A successful analysis has an ID
      if (formState.error) {
        toast({
          variant: "destructive",
          title: "Analysis Failed",
          description: formState.error,
        });
        // Clear the error so it doesn't reappear on tab switch
        formState.error = undefined; 
      } else {
        setLatestResult(formState);
        setRecentScans(prev => [formState, ...prev].slice(0, 5));
      }
    } else if (formState?.error) {
       toast({
          variant: "destructive",
          title: "Analysis Failed",
          description: formState.error,
        });
        // Clear the error
        formState.error = undefined; 
    }
  }, [formState, toast]);

  const analysisTabs: { type: AnalysisType; label: string; icon: React.ReactNode; placeholder: string; inputType: 'input' | 'textarea' }[] = [
    { type: 'url', label: 'URL', icon: <Link className="mr-2 h-4 w-4" />, placeholder: 'https://example.com', inputType: 'input' },
    { type: 'email', label: 'Email', icon: <Mail className="mr-2 h-4 w-4" />, placeholder: 'Paste full email content here...', inputType: 'textarea' },
    { type: 'message', label: 'Message', icon: <MessageSquare className="mr-2 h-4 w-4" />, placeholder: 'Paste call transcript or message here...', inputType: 'textarea' },
  ];

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Threat Analyzer</CardTitle>
            <CardDescription>Select a content type and submit for analysis.</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as AnalysisType)} className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                {analysisTabs.map(tab => (
                  <TabsTrigger key={tab.type} value={tab.type}>
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
              {analysisTabs.map(tab => (
                <TabsContent key={tab.type} value={tab.type}>
                  <form action={(formData) => {
                    startTransition(() => formAction(formData));
                    const form = document.getElementById(`form-${tab.type}`) as HTMLFormElement;
                    form?.reset();
                  }} id={`form-${tab.type}`}>
                    <div className="grid gap-4 py-4">
                      <label htmlFor="content" className="sr-only">{tab.label}</label>
                      {tab.inputType === 'input' ? (
                        <Input id="content" name="content" placeholder={tab.placeholder} required />
                      ) : (
                        <Textarea id="content" name="content" placeholder={tab.placeholder} className="min-h-[150px]" required />
                      )}
                    </div>
                    <Button type="submit" disabled={isPending} className="w-full">
                      {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Analyze'}
                    </Button>
                  </form>
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-2">
        <div className="grid gap-8">
            <AnalysisResultCard result={latestResult} />
            <RecentActivityTable scans={recentScans} />
        </div>
      </div>
    </div>
  );
}
