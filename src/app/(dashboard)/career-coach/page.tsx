"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };

export default function CareerCoachPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hi! I'm your AI career coach. Ask me anything about your roadmap, skills, or next steps." }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!input.trim()) return;
    const next = [...messages, { role: "user" as const, content: input }];
    setMessages(next);
    setInput("");
    setLoading(true);
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: next })
    });
    const data = await res.json();
    setMessages([...next, { role: "assistant", content: data.reply ?? "Sorry, I couldn't respond." }]);
    setLoading(false);
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">AI career coach</h1>
        <p className="text-muted">Ask about your roadmap, skills, or next steps.</p>
      </div>

      <Card className="flex h-[60vh] flex-col">
        <CardHeader><CardTitle className="text-base">Chat</CardTitle></CardHeader>
        <CardContent className="flex flex-1 flex-col justify-between gap-4">
          <div className="flex-1 space-y-4 overflow-y-auto pr-1">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
                <span
                  className={
                    m.role === "user"
                      ? "inline-block rounded-2xl bg-primary px-4 py-2 text-sm text-primary-foreground"
                      : "inline-block rounded-2xl bg-muted/10 px-4 py-2 text-sm"
                  }
                >
                  {m.content}
                </span>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="What should I learn after React?"
            />
            <Button onClick={sendMessage} disabled={loading}><Send size={16} /></Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
