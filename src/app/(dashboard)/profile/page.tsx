"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Profile</h1>
        <p className="text-muted">Tell us about yourself for better recommendations</p>
      </div>

      <Card>
        <CardHeader className="flex-row items-center gap-4 space-y-0">
          <Avatar className="h-16 w-16">
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div>
            <CardTitle>Jane Doe</CardTitle>
            <CardDescription>jane@example.com</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label>Country</Label>
            <Input placeholder="India" />
          </div>
          <div className="space-y-1.5">
            <Label>University</Label>
            <Input placeholder="Anna University" />
          </div>
          <div className="space-y-1.5">
            <Label>Experience level</Label>
            <Input placeholder="Fresher" />
          </div>
          <div className="space-y-1.5">
            <Label>Dream career</Label>
            <Input placeholder="AI Engineer" />
          </div>
          <div className="sm:col-span-2">
            <Button>Save profile</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
