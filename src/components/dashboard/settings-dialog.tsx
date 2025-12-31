"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/componentsuid/separator";

export function SettingsDialog({ children }: { children: React.ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">User-Defined Rules</DialogTitle>
          <DialogDescription>
            Define custom rules for content analysis. This feature is not yet implemented.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="keywords" className="text-right">
              Keywords
            </Label>
            <Input id="keywords" placeholder="e.g., urgent, password, prize" className="col-span-3" disabled />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <p className="text-sm text-right">Flags</p>
            <div className="col-span-3 space-y-2">
                <div className="flex items-center space-x-2">
                    <Switch id="flag-tlds" disabled />
                    <Label htmlFor="flag-tlds">Flag rare TLDs (.zip, .mov)</Label>
                </div>
                 <div className="flex items-center space-x-2">
                    <Switch id="flag-shorteners" disabled />
                    <Label htmlFor="flag-shorteners">Flag URL shorteners</Label>
                </div>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button disabled type="submit">Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
