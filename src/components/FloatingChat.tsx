"use client";

import { useState, useRef, useEffect } from "react";
import { useChat } from "@ai-sdk/react";
import { TextStreamChatTransport } from "ai";
import { MessageCircle, X, Send, Bot, User, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const chatTransport = new TextStreamChatTransport({
  api: "/api/chat",
});

export function FloatingChat() {
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, status } = useChat({
    transport: chatTransport,
  });

  const isLoading = status === "streaming" || status === "submitted";

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Extract text from a message's parts
  const getMessageText = (msg: (typeof messages)[0]) => {
    return msg.parts
      .filter((part): part is { type: "text"; text: string } => part.type === "text")
      .map((part) => part.text)
      .join("");
  };

  const handleSend = () => {
    if (!inputValue.trim() || isLoading) return;
    sendMessage({
      parts: [{ type: "text", text: inputValue.trim() }],
    });
    setInputValue("");
  };

  // Include welcome message + actual messages
  const welcomeText =
    "Halo! 👋 Saya **EduBot**, asisten biaya kuliah Indonesia.\n\nTanya saya soal:\n• Perbandingan UKT antar kampus\n• Prediksi biaya kuliah\n• Rekomendasi prodi sesuai budget";

  const allMessages = [
    { id: "welcome", role: "assistant" as const, text: welcomeText },
    ...messages.map((msg) => ({
      id: msg.id,
      role: msg.role as "user" | "assistant",
      text: getMessageText(msg),
    })),
  ];

  return (
    <>
      {/* Floating Button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-chart-1 to-chart-3 text-white shadow-lg shadow-chart-3/25 transition-all hover:scale-110 hover:shadow-xl hover:shadow-chart-3/30"
        >
          <MessageCircle className="h-6 w-6" />
        </button>
      )}

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-6 right-6 z-50 flex h-[500px] w-[380px] flex-col overflow-hidden rounded-2xl border border-border/60 bg-background shadow-2xl shadow-black/20">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border/40 bg-gradient-to-r from-chart-3/10 to-chart-1/10 px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-chart-1 to-chart-3">
                <Bot className="h-4 w-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold">EduBot</p>
                <p className="text-xs text-muted-foreground">AI Asisten Biaya Kuliah</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setOpen(false)}
              className="h-8 w-8"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Messages — native scrollable div */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="flex flex-col gap-4">
              {allMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2 ${
                    msg.role === "user" ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-gradient-to-br from-chart-1/20 to-chart-3/20"
                    }`}
                  >
                    {msg.role === "user" ? (
                      <User className="h-3.5 w-3.5" />
                    ) : (
                      <Bot className="h-3.5 w-3.5 text-chart-2" />
                    )}
                  </div>
                  <div
                    className={`max-w-[260px] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "rounded-br-md bg-primary text-primary-foreground"
                        : "rounded-bl-md bg-muted"
                    }`}
                  >
                    {msg.text.split("\n").map((line: string, i: number) => (
                      <p key={i} className={i > 0 ? "mt-1" : ""}>
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
              {isLoading && allMessages[allMessages.length - 1]?.role !== "assistant" && (
                <div className="flex gap-2">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-chart-1/20 to-chart-3/20">
                    <Bot className="h-3.5 w-3.5 text-chart-2" />
                  </div>
                  <div className="rounded-2xl rounded-bl-md bg-muted px-3.5 py-2.5">
                    <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                  </div>
                </div>
              )}
              {/* Anchor for auto-scroll */}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input */}
          <div className="border-t border-border/40 p-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Tanya soal biaya kuliah..."
                className="flex-1 rounded-xl border border-border/60 bg-muted/50 px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-chart-2/50 focus:ring-1 focus:ring-chart-2/20"
              />
              <Button
                type="submit"
                size="icon"
                disabled={!inputValue.trim() || isLoading}
                className="h-10 w-10 shrink-0 rounded-xl bg-gradient-to-r from-chart-1 to-chart-3 hover:opacity-90"
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
