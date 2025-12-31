"use client";

import type { AnalysisResult } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from '@/lib/utils';

export function RecentActivityTable({ scans }: { scans: AnalysisResult[] }) {

  const threatLevelColors: Record<AnalysisResult['threatLevel'], string> = {
    high: 'bg-destructive/80 hover:bg-destructive text-destructive-foreground',
    medium: 'bg-accent/80 hover:bg-accent text-accent-foreground',
    low: 'bg-primary/80 hover:bg-primary text-primary-foreground',
    none: 'bg-secondary hover:bg-secondary text-secondary-foreground',
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>
          A log of the last 5 analyses performed.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Content</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {scans.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center">
                    No recent activity.
                  </TableCell>
                </TableRow>
              ) : (
                scans.map((scan) => (
                  <TableRow key={scan.id}>
                    <TableCell className="font-medium">{scan.type}</TableCell>
                    <TableCell className="font-mono text-xs max-w-[200px] truncate">{scan.content}</TableCell>
                    <TableCell>
                      <Badge className={cn("capitalize", threatLevelColors[scan.threatLevel])}>
                        {scan.threatLevel}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(scan.timestamp), { addSuffix: true })}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
