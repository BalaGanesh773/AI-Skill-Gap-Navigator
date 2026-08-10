"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UploadCloud, FileText } from "lucide-react";

export default function UploadResumePage() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  async function handleUpload() {
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append("resume", file);
    await fetch("/api/resume/upload", { method: "POST", body: formData });
    setUploading(false);
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Upload your resume</h1>
        <p className="text-muted">PDF or DOCX, up to 10MB. We&apos;ll extract your skills automatically.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Resume file</CardTitle>
          <CardDescription>Drag and drop or browse</CardDescription>
        </CardHeader>
        <CardContent>
          <label className="flex cursor-pointer flex-col items-center gap-3 rounded-xl border-2 border-dashed border-border p-10 text-center transition-colors hover:border-primary">
            <UploadCloud className="text-primary" size={32} />
            <span className="text-sm text-muted">
              {file ? (
                <span className="flex items-center gap-2 text-foreground"><FileText size={16} /> {file.name}</span>
              ) : (
                "Click to select a PDF or DOCX file"
              )}
            </span>
            <input
              type="file"
              accept=".pdf,.docx"
              className="hidden"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            />
          </label>
          <Button className="mt-6 w-full" disabled={!file || uploading} onClick={handleUpload}>
            {uploading ? "Analyzing resume..." : "Upload & analyze"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
