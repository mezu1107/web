import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";

interface Msg { role: "user" | "assistant"; content: string }

export const ChatbotWidget = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [leadId, setLeadId] = useState<string | undefined>();
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: "Hi! 👋 I'm AM-Bot. Tell me — what kind of help are you looking for? (e.g. SEO, website, social media, ads)" },
  ]);
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, open]);

  const send = async () => {
    const text = input.trim();
    if (!text || busy) return;
    const next = [...messages, { role: "user" as const, content: text }];
    setMessages(next); setInput(""); setBusy(true);
    try {
      const { data, error } = await supabase.functions.invoke("chatbot", { body: { messages: next, leadId } });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      if (data?.leadId) setLeadId(data.leadId);
      setMessages([...next, { role: "assistant", content: data.message || "..." }]);
    } catch (e: any) {
      setMessages([...next, { role: "assistant", content: "Sorry, I had trouble. Please try the contact form or call 0317-3712950." }]);
    } finally { setBusy(false); }
  };

  return (
    <>
      <button onClick={() => setOpen(!open)} aria-label="Chat with AI"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full gradient-primary text-white shadow-elegant flex items-center justify-center hover:scale-110 transition-smooth">
        {open ? <X /> : <MessageCircle />}
      </button>

      {open && (
        <Card className="fixed bottom-24 right-6 z-50 w-[calc(100vw-3rem)] sm:w-96 h-[500px] flex flex-col shadow-elegant border-2 overflow-hidden">
          <div className="gradient-primary text-white p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center"><Sparkles className="w-5 h-5" /></div>
            <div><div className="font-bold">AM-Bot</div><div className="text-xs opacity-90">Online · 24/7</div></div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-muted/20">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm ${m.role === "user" ? "bg-primary text-primary-foreground rounded-br-sm" : "bg-white border border-border rounded-bl-sm"}`}>
                  {m.content}
                </div>
              </div>
            ))}
            {busy && <div className="text-xs text-muted-foreground">AM-Bot is typing…</div>}
            <div ref={endRef} />
          </div>
          <div className="p-3 border-t flex gap-2">
            <Input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Type a message…" disabled={busy} />
            <Button size="icon" variant="hero" onClick={send} disabled={busy}><Send className="w-4 h-4" /></Button>
          </div>
        </Card>
      )}
    </>
  );
};
