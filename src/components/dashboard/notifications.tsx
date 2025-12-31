"use client";

import { Bell } from 'lucide-react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function Notifications() {
  const { toasts } = useToast();

  const threatLevelColors: Record<string, string> = {
    high: 'bg-destructive/80 hover:bg-destructive text-destructive-foreground',
    medium: 'bg-accent/80 hover:bg-accent text-accent-foreground',
    low: 'bg-primary/80 hover:bg-primary text-primary-foreground',
    none: 'bg-secondary hover:bg-secondary text-secondary-foreground',
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="relative flex items-center justify-center p-2 rounded-full hover:bg-accent hover:text-accent-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
          <Bell className="h-5 w-5" />
          {toasts.length > 0 && (
            <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-primary animate-pulse" />
          )}
          <span className="sr-only">Notifications</span>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="end">
        <div className="grid gap-2">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Notifications</h4>
            <p className="text-sm text-muted-foreground">
              Most recent analysis results.
            </p>
          </div>
          <div className="grid gap-4 mt-2">
            {toasts.length === 0 ? (
              <p className="text-sm text-center text-muted-foreground">No new notifications.</p>
            ) : (
               toasts.map((toast) => {
                 const result = (toast as any).result as any; // A bit of a hack to get the result
                 if (!result) return null;
                 
                 return (
                  <div key={toast.id} className="grid grid-cols-[25px_1fr] items-start pb-4 last:mb-0 last:pb-0">
                    <span className="flex h-2 w-2 translate-y-1 rounded-full bg-primary" />
                    <div className="grid gap-1">
                      <p className="text-sm font-medium leading-none">
                        {result.type} Scan: <Badge className={cn("capitalize text-xs", threatLevelColors[result.threatLevel])}>{result.threatLevel}</Badge>
                      </p>
                      <p className="text-sm text-muted-foreground truncate">{result.content}</p>
                    </div>
                  </div>
                 )
              })
            )}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
