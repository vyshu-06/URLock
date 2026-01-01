"use client";

import { useState } from "react";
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
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

export function SettingsDialog({ children }: { children: React.ReactNode }) {
  const [showUrlNotifications, setShowUrlNotifications] = useState(true);
  const [showEmailNotifications, setShowEmailNotifications] = useState(true);
  const [showMessageNotifications, setShowMessageNotifications] = useState(false);

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">Notification Settings</DialogTitle>
          <DialogDescription>
            Control which notifications you want to receive.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
            <p className="text-sm font-medium text-foreground">Show notifications for successful scans</p>
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <Label htmlFor="url-notifications" className="flex flex-col gap-1">
                        <span>URL Scans</span>
                        <span className="font-normal text-muted-foreground text-xs">Receive alerts for completed URL analyses.</span>
                    </Label>
                    <Switch
                        id="url-notifications"
                        checked={showUrlNotifications}
                        onCheckedChange={setShowUrlNotifications}
                    />
                </div>
                <div className="flex items-center justify-between">
                     <Label htmlFor="email-notifications" className="flex flex-col gap-1">
                        <span>Email Scans</span>
                        <span className="font-normal text-muted-foreground text-xs">Receive alerts for completed email analyses.</span>
                    </Label>
                    <Switch
                        id="email-notifications"
                        checked={showEmailNotifications}
                        onCheckedChange={setShowEmailNotifications}
                    />
                </div>
                <div className="flex items-center justify-between">
                     <Label htmlFor="message-notifications" className="flex flex-col gap-1">
                        <span>Message Scans</span>
                        <span className="font-normal text-muted-foreground text-xs">Receive alerts for completed message analyses.</span>
                    </Label>
                    <Switch
                        id="message-notifications"
                        checked={showMessageNotifications}
                        onCheckedChange={setShowMessageNotifications}
                    />
                </div>
            </div>
        </div>
        <DialogFooter>
          <Button>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
