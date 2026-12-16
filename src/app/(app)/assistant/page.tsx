"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bot,
  Loader2,
  MessageSquarePlus,
  Mic,
  MicOff,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useApp } from "@/components/providers/app-providers";
import { useFarmData } from "@/components/providers/farm-data-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ConfigAlert } from "@/components/ui/config-alert";
import { NativeSelect } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export default function AssistantPage() {
  const { language, pick, notify } = useApp();
  const { profile, crops, conversations, saveConversationTurn } = useFarmData();

  const [chatLang, setChatLang] = useState<"en" | "hi" | "hinglish">(
    language === "hi" ? "hi" : "en"
  );
  const [activeConvId, setActiveConvId] = useState<string | undefined>(undefined);
  const [messages, setMessages] = useState<ChatTurn[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [geminiReady, setGeminiReady] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [listening, setListening] = useState(false);
  const [speakingIdx, setSpeakingIdx] = useState<number | null>(null);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    fetch("/api/health")
      .then((r) => r.json())
      .then((d) => setGeminiReady(Boolean(d?.integrations?.gemini)))
      .catch(() => {});
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages.length]);

  const suggestedQuestions =
    chatLang === "hi"
      ? [
          "गेहूं में पहली सिंचाई (CRI अवस्था) कब और कैसे करें?",
          "मेरी सोयाबीन की पत्तियों पर पीले धब्बे हैं, क्या जांच करूं?",
          "खरीफ फसल के लिए मिट्टी की जांच और संतुलित खाद की सलाह दें।",
          "PMFBY फसल बीमा और PM-KISAN के लिए कौन से दस्तावेज़ चाहिए?",
        ]
      : chatLang === "hinglish"
      ? [
          "Gehu me pehli sinchai (CRI stage) kab aur kaise karein?",
          "Soybean ki pattiyon par peele dhabbe dikh rahe hain, kya check karun?",
          "Drip irrigation lagane par PMKSY subsidy kaise milti hai?",
        ]
      : [
          "When is the best time for Crown Root Initiation (CRI) irrigation in wheat?",
          "What preventive IPM steps reduce pod borer risk in chickpea?",
          "How should I interpret NPK values from my Soil Health Card?",
          "What weather conditions are unsafe for foliar pesticide spraying?",
        ];

  const loadConversation = (id: string) => {
    const found = conversations.find((c) => c.id === id);
    if (!found) return;
    setActiveConvId(found.id);
    setMessages(
      found.messages.map((m) => ({ role: m.role, content: m.content }))
    );
    setErrorMsg(null);
  };

  const startNewChat = () => {
    setActiveConvId(undefined);
    setMessages([]);
    setErrorMsg(null);
  };

  const sendMessage = async (textOverride?: string) => {
    const text = (textOverride ?? input).trim();
    if (!text || sending) return;

    setErrorMsg(null);
    const nextHistory: ChatTurn[] = [...messages, { role: "user", content: text }];
    setMessages(nextHistory);
    if (!textOverride) setInput("");
    setSending(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory,
          language: chatLang,
          farmContext: {
            state: profile.state,
            district: profile.district,
            crops: crops
              .filter((c) => c.status === "active")
              .map((c) => c.crop_name),
          },
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.configured === false) setGeminiReady(false);
        setErrorMsg(data.error || "Unable to get response from Gemini AI.");
        setSending(false);
        return;
      }

      const assistantReply = String(data.reply);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: assistantReply },
      ]);

      const convId = await saveConversationTurn({
        conversationId: activeConvId,
        title: text.slice(0, 48),
        language: chatLang,
        userMessage: text,
        assistantMessage: assistantReply,
      });
      if (!activeConvId && convId) {
        setActiveConvId(convId);
      }
    } catch {
      setErrorMsg(
        pick(
          "Network error while contacting AI Assistant.",
          "AI सहायक से जुड़ने में नेटवर्क त्रुटि हुई।"
        )
      );
    } finally {
      setSending(false);
    }
  };

  const toggleVoiceInput = () => {
    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRec) {
      notify({
        title: pick("Voice input not supported", "वॉइस इनपुट समर्थित नहीं है"),
        description: pick(
          "Use Chrome or Edge on desktop/mobile for microphone dictation.",
          "माइक के लिए Chrome या Edge ब्राउज़र का उपयोग करें।"
        ),
        variant: "warning",
      });
      return;
    }

    const rec = new SpeechRec();
    rec.lang = chatLang === "hi" ? "hi-IN" : "en-IN";
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    rec.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      if (transcript) {
        setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);

    recognitionRef.current = rec;
    setListening(true);
    rec.start();
  };

  const speakText = (text: string, idx: number) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      notify({
        title: pick("Speech playback unavailable", "ऑडियो प्लेबैक उपलब्ध नहीं है"),
        variant: "warning",
      });
      return;
    }
    window.speechSynthesis.cancel();
    if (speakingIdx === idx) {
      setSpeakingIdx(null);
      return;
    }
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = chatLang === "hi" ? "hi-IN" : "en-IN";
    utter.onend = () => setSpeakingIdx(null);
    utter.onerror = () => setSpeakingIdx(null);
    setSpeakingIdx(idx);
    window.speechSynthesis.speak(utter);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-2.5">
            <Bot className="h-7 w-7 text-emerald-600" />
            {pick("AI Agriculture & Voice Assistant", "AI कृषि और वॉइस सहायक")}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {pick(
              "Ask about crops, soil, irrigation, pests, or schemes in English, Hindi, or Hinglish.",
              "फसल, मिट्टी, सिंचाई, कीट या सरकारी योजनाओं के बारे में अंग्रेजी, हिन्दी या हिंग्लिश में पूछें।"
            )}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <NativeSelect
            className="w-40"
            value={chatLang}
            onChange={(e) =>
              setChatLang(e.target.value as "en" | "hi" | "hinglish")
            }
          >
            <option value="en">English</option>
            <option value="hi">हिन्दी (Hindi)</option>
            <option value="hinglish">Hinglish</option>
          </NativeSelect>
          <Button variant="outline" onClick={startNewChat} className="gap-1.5">
            <MessageSquarePlus className="h-4 w-4" />
            {pick("New Chat", "नई चैट")}
          </Button>
        </div>
      </div>

      {!geminiReady ? (
        <ConfigAlert
          serviceName="Google Gemini AI Assistant"
          envKeys={["GEMINI_API_KEY"]}
          configured={false}
          description={pick(
            "Add your GEMINI_API_KEY in .env.local to enable live Gemini agricultural Q&A.",
            "लाइव AI कृषि सलाह के लिए .env.local में GEMINI_API_KEY जोड़ें।"
          )}
          docsHint="Get a key from Google AI Studio (https://aistudio.google.com/apikey) and restart the Next.js server."
        />
      ) : null}

      <div className="grid lg:grid-cols-12 gap-5">
        {/* Conversation History */}
        <Card className="glass-card lg:col-span-3 h-fit">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">
              {pick("Saved Conversations", "पिछली बातचीत")}
            </CardTitle>
            <CardDescription className="text-xs">
              {profile.district}, {profile.state}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 max-h-96 overflow-y-auto">
            {conversations.length === 0 ? (
              <p className="text-xs text-muted-foreground py-3">
                {pick(
                  "Your conversation history will appear here.",
                  "आपकी बातचीत का इतिहास यहां दिखेगा।"
                )}
              </p>
            ) : (
              conversations.map((conv) => (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => loadConversation(conv.id)}
                  className={`w-full text-left rounded-xl border p-2.5 text-xs transition-colors ${
                    activeConvId === conv.id
                      ? "bg-emerald-500/12 border-emerald-500/40 font-semibold"
                      : "hover:bg-secondary/60"
                  }`}
                >
                  <p className="truncate">{conv.title}</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    {conv.messages.length} msgs • {conv.language.toUpperCase()}
                  </p>
                </button>
              ))
            )}
          </CardContent>
        </Card>

        {/* Main Chat Surface */}
        <Card className="glass-card lg:col-span-9 flex flex-col min-h-[540px]">
          <CardHeader className="border-b border-border/60 pb-3 flex flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Badge>
                <Sparkles className="h-3 w-3" />
                Gemini Agriculture AI
              </Badge>
              <span className="text-xs text-muted-foreground">
                {pick(
                  "Guidance only — verify chemical doses with KVK",
                  "केवल सलाह — रासायनिक मात्रा की KVK से पुष्टि करें"
                )}
              </span>
            </div>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col justify-between p-4 sm:p-5 gap-4">
            <div className="space-y-4 overflow-y-auto max-h-[420px] pr-1">
              {messages.length === 0 ? (
                <div className="space-y-4 py-4">
                  <p className="text-sm text-muted-foreground">
                    {pick(
                      "Try a suggested question or type/speak your own farming question below:",
                      "नीचे दिए गए सुझाव चुनें या अपना कृषि प्रश्न लिखें/बोलें:"
                    )}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {suggestedQuestions.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => sendMessage(q)}
                        className="text-left rounded-xl border bg-secondary/50 hover:bg-secondary p-3 text-xs font-medium transition-colors"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((m, idx) => (
                  <div
                    key={`${m.role}-${idx}`}
                    className={`flex flex-col ${
                      m.role === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`rounded-2xl px-4 py-3 text-sm max-w-[90%] sm:max-w-[80%] whitespace-pre-wrap leading-relaxed ${
                        m.role === "user"
                          ? "bg-emerald-600 text-white"
                          : "bg-muted/70 border text-foreground"
                      }`}
                    >
                      {m.content}
                    </div>
                    {m.role === "assistant" ? (
                      <button
                        type="button"
                        onClick={() => speakText(m.content, idx)}
                        className="mt-1 inline-flex items-center gap-1 text-[11px] text-muted-foreground hover:text-foreground px-1"
                      >
                        {speakingIdx === idx ? (
                          <>
                            <VolumeX className="h-3.5 w-3.5" />
                            {pick("Stop audio", "ऑडियो रोकें")}
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-3.5 w-3.5" />
                            {pick("Listen", "सुनें")}
                          </>
                        )}
                      </button>
                    ) : null}
                  </div>
                ))
              )}

              {sending ? (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin text-emerald-600" />
                  {pick("Analyzing agronomy context...", "कृषि सलाह तैयार की जा रही है...")}
                </div>
              ) : null}

              {errorMsg ? (
                <div
                  role="alert"
                  className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs text-red-800 dark:border-red-900 dark:bg-red-950/50 dark:text-red-200"
                >
                  {errorMsg}
                </div>
              ) : null}

              <div ref={messagesEndRef} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="flex flex-col sm:flex-row gap-2.5 pt-2 border-t border-border/60"
            >
              <Textarea
                rows={2}
                placeholder={
                  chatLang === "hi"
                    ? "अपना कृषि प्रश्न यहां लिखें..."
                    : chatLang === "hinglish"
                    ? "Apna sawal Hinglish me likhein..."
                    : "Ask about crops, soil, fertilizers, pests, irrigation..."
                }
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                className="min-h-[56px] flex-1"
              />
              <div className="flex sm:flex-col gap-2 justify-end">
                <Button
                  type="button"
                  variant={listening ? "destructive" : "outline"}
                  size="icon"
                  onClick={toggleVoiceInput}
                  aria-label="Toggle voice input"
                  title={pick("Voice input", "वॉइस इनपुट")}
                >
                  {listening ? (
                    <MicOff className="h-4 w-4" />
                  ) : (
                    <Mic className="h-4 w-4" />
                  )}
                </Button>
                <Button
                  type="submit"
                  disabled={sending || !input.trim()}
                  className="gap-1.5"
                >
                  <Send className="h-4 w-4" />
                  <span className="sm:hidden">{pick("Send", "भेजें")}</span>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
