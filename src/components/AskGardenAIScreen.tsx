import React, { useState, useRef, useEffect } from "react";
import { ChatMessage, Plant } from "../types";
import { APP_IMAGES } from "../data/initialData";
import ReactMarkdown from "react-markdown";

interface AskGardenAIScreenProps {
  plants: Plant[];
  onOpenDiagnosis: () => void;
}

export const AskGardenAIScreen: React.FC<AskGardenAIScreenProps> = ({
  plants,
  onOpenDiagnosis,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "msg-1",
      role: "user",
      content:
        "My tomato plant leaves are turning yellow at the bottom and curling upwards. I water it every day. What's wrong?",
      timestamp: "10:14 AM",
    },
    {
      id: "msg-2",
      role: "assistant",
      content:
        "Based on your description, this sounds like a classic case of overwatering or poor drainage, rather than a disease. Here is a breakdown of the diagnosis:",
      timestamp: "10:14 AM",
      diagnosticData: {
        title: "Diagnostic Report",
        confidence: 85,
        causes: ["Root suffocation (Overwatering)", "Poor soil drainage"],
        checks: ["Soil moisture 2 inches deep", "Drainage holes in pot"],
        actions: [
          "Reduce watering to every 3–4 days",
          "Let top 2 inches dry out completely",
        ],
      },
    },
  ]);

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || input;
    if ((!text.trim() && !selectedImage) || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      image: selectedImage || undefined,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setSelectedImage(null);
    setIsLoading(true);

    try {
      const gardenContext = {
        activeCrops: plants.map((p) => ({
          name: p.name,
          stage: p.stage,
          moisture: p.moisture,
          dli: p.dli,
          health: p.healthIndex,
        })),
      };

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: messages.slice(-4),
          gardenContext,
          imageBase64: userMsg.image,
          mimeType: "image/jpeg",
        }),
      });

      const data = await response.json();

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: "assistant",
        content: data.reply || "I've analyzed your garden data.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        diagnosticData: data.diagnosticData || null,
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: "assistant",
        content:
          "For optimal growth, ensure regular moisture monitoring and maintain balanced light exposure according to your crop's current stage.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickPrompt = (promptText: string) => {
    if (promptText === "Diagnose a plant") {
      onOpenDiagnosis();
      return;
    }
    handleSendMessage(promptText);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const copyToClipboard = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const toggleFeedback = (id: string, isLike: boolean) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === id ? { ...msg, isLiked: msg.isLiked === isLike ? null : isLike } : msg
      )
    );
  };

  return (
    <div className="flex-1 flex flex-col h-[calc(100vh-64px)] md:h-screen md:ml-72 pt-16 md:pt-0 bg-[#f9faf6] relative overflow-hidden">
      {/* Chat Header */}
      <div className="px-4 md:px-10 py-5 border-b border-[#e2e3e0] bg-[#f9faf6]/90 backdrop-blur-md sticky top-0 z-10">
        <h1 className="font-heading text-2xl md:text-3xl text-[#012d1d] font-bold flex items-center gap-2.5">
          <span>Ask Garden AI</span>
          <span className="text-2xl">🌱</span>
        </h1>
        <p className="text-xs md:text-sm text-[#414844] mt-0.5">
          Your personal precision farming assistant.
        </p>
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto px-4 md:px-10 py-6 pb-36">
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Welcome Intro if only 2 initial messages or on clean chat */}
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <div className="w-16 h-16 bg-[#1b4332] rounded-full flex items-center justify-center mb-4 shadow-sm">
              <span
                className="material-symbols-outlined text-3xl text-white"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                psychology
              </span>
            </div>
            <h2 className="font-heading text-xl md:text-2xl font-bold text-[#1a1c1a] mb-2">
              How can I help your garden today?
            </h2>

            {/* Quick action buttons */}
            <div className="flex flex-wrap justify-center gap-2.5 mt-4">
              <button
                onClick={() => handleQuickPrompt("Diagnose a plant")}
                className="px-4 py-2 bg-[#e2e3e0] hover:bg-[#aeeecb] hover:text-[#316e52] rounded-full text-xs font-semibold text-[#1a1c1a] transition-all flex items-center gap-1.5 border border-[#c1c8c2] hover:border-transparent cursor-pointer shadow-2xs"
              >
                <span className="material-symbols-outlined text-sm">search</span>
                <span>Diagnose a plant</span>
              </button>

              <button
                onClick={() => handleQuickPrompt("What should I grow on my balcony?")}
                className="px-4 py-2 bg-[#e2e3e0] hover:bg-[#aeeecb] hover:text-[#316e52] rounded-full text-xs font-semibold text-[#1a1c1a] transition-all flex items-center gap-1.5 border border-[#c1c8c2] hover:border-transparent cursor-pointer shadow-2xs"
              >
                <span className="material-symbols-outlined text-sm">spa</span>
                <span>What should I grow?</span>
              </button>

              <button
                onClick={() =>
                  handleQuickPrompt("How do I optimize light and nutrient levels for Thai Dragon Chilli?")
                }
                className="px-4 py-2 bg-[#e2e3e0] hover:bg-[#aeeecb] hover:text-[#316e52] rounded-full text-xs font-semibold text-[#1a1c1a] transition-all flex items-center gap-1.5 border border-[#c1c8c2] hover:border-transparent cursor-pointer shadow-2xs"
              >
                <span className="material-symbols-outlined text-sm">trending_up</span>
                <span>Optimize my garden</span>
              </button>
            </div>
          </div>

          {/* Rendered Messages */}
          {messages.map((msg) => (
            <div key={msg.id} className="space-y-3">
              {msg.role === "user" ? (
                /* User Message */
                <div className="flex gap-3 justify-end items-start">
                  <div className="max-w-[85%] md:max-w-[70%]">
                    {msg.image && (
                      <img
                        src={msg.image}
                        alt="Attached"
                        className="w-48 h-48 rounded-xl object-cover mb-2 border border-[#e2e3e0] ml-auto shadow-sm"
                      />
                    )}
                    <div className="bg-[#e2e3e0] text-[#1a1c1a] rounded-2xl rounded-tr-xs px-5 py-3.5 shadow-2xs text-sm leading-relaxed font-medium">
                      {msg.content}
                    </div>
                    <span className="text-[10px] text-[#717973] block text-right mt-1">
                      {msg.timestamp}
                    </span>
                  </div>
                  <img
                    alt="User Avatar"
                    className="w-8 h-8 rounded-full object-cover shrink-0 shadow-xs border border-[#e8e8e5]"
                    src={APP_IMAGES.avatarUserChat}
                  />
                </div>
              ) : (
                /* AI Message */
                <div className="flex gap-3 items-start">
                  <div className="w-8 h-8 rounded-full bg-[#1b4332] text-white flex items-center justify-center shrink-0 shadow-xs mt-1">
                    <span
                      className="material-symbols-outlined text-sm"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      psychology
                    </span>
                  </div>

                  <div className="max-w-[90%] md:max-w-[80%] space-y-3">
                    <div className="text-sm text-[#1a1c1a] leading-relaxed bg-white rounded-2xl rounded-tl-xs p-4 shadow-soft border border-[#e8e8e5]">
                      <div className="markdown-body text-sm space-y-2">
                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                      </div>

                      {/* Structured Diagnostic Card */}
                      {msg.diagnosticData && (
                        <div className="mt-4 bg-[#f9faf6] rounded-xl border border-[#e2e3e0] p-4 shadow-2xs">
                          <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#e2e3e0]">
                            <h3 className="font-heading text-xs font-bold text-[#012d1d] flex items-center gap-1.5">
                              <span className="material-symbols-outlined text-base text-[#2c694e]">
                                vital_signs
                              </span>
                              <span>{msg.diagnosticData.title}</span>
                            </h3>
                            <span className="bg-[#aeeecb] text-[#316e52] px-2.5 py-0.5 rounded-full text-[11px] font-bold flex items-center gap-1">
                              <span className="material-symbols-outlined text-xs">check_circle</span>
                              <span>Confidence: {msg.diagnosticData.confidence}%</span>
                            </span>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                            {/* Col 1 */}
                            <div>
                              <h4 className="text-[11px] font-bold text-[#414844] uppercase tracking-wider mb-2 flex items-center gap-1">
                                <span className="material-symbols-outlined text-sm text-[#ba1a1a]">
                                  help
                                </span>
                                <span>Possible Causes</span>
                              </h4>
                              <ul className="space-y-1.5 text-[#1a1c1a]">
                                {msg.diagnosticData.causes.map((c, i) => (
                                  <li key={i} className="flex items-start gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#ba1a1a] mt-1.5 shrink-0"></span>
                                    <span>{c}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Col 2 */}
                            <div>
                              <h4 className="text-[11px] font-bold text-[#414844] uppercase tracking-wider mb-2 flex items-center gap-1">
                                <span className="material-symbols-outlined text-sm text-[#00452d]">
                                  search
                                </span>
                                <span>What to check</span>
                              </h4>
                              <ul className="space-y-1.5 text-[#1a1c1a]">
                                {msg.diagnosticData.checks.map((ck, i) => (
                                  <li key={i} className="flex items-start gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#00452d] mt-1.5 shrink-0"></span>
                                    <span>{ck}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Col 3 */}
                            <div>
                              <h4 className="text-[11px] font-bold text-[#414844] uppercase tracking-wider mb-2 flex items-center gap-1">
                                <span className="material-symbols-outlined text-sm text-[#2c694e]">
                                  build
                                </span>
                                <span>What to do</span>
                              </h4>
                              <ul className="space-y-1.5 text-[#1a1c1a]">
                                {msg.diagnosticData.actions.map((act, i) => (
                                  <li key={i} className="flex items-start gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#2c694e] mt-1.5 shrink-0"></span>
                                    <span>{act}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Message Actions */}
                    <div className="flex items-center gap-2 text-xs text-[#717973] px-1">
                      <button
                        onClick={() => toggleFeedback(msg.id, true)}
                        className={`p-1 rounded-md hover:bg-[#e2e3e0] transition-colors ${
                          msg.isLiked === true ? "text-[#2c694e] font-bold" : ""
                        }`}
                        title="Helpful"
                      >
                        <span className="material-symbols-outlined text-[16px]">thumb_up</span>
                      </button>
                      <button
                        onClick={() => toggleFeedback(msg.id, false)}
                        className={`p-1 rounded-md hover:bg-[#e2e3e0] transition-colors ${
                          msg.isLiked === false ? "text-[#ba1a1a] font-bold" : ""
                        }`}
                        title="Not helpful"
                      >
                        <span className="material-symbols-outlined text-[16px]">thumb_down</span>
                      </button>
                      <button
                        onClick={() => copyToClipboard(msg.id, msg.content)}
                        className="p-1 rounded-md hover:bg-[#e2e3e0] transition-colors ml-auto flex items-center gap-1"
                        title="Copy response"
                      >
                        <span className="material-symbols-outlined text-[16px]">
                          {copiedId === msg.id ? "check" : "content_copy"}
                        </span>
                        {copiedId === msg.id && <span className="text-[10px]">Copied</span>}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Loading Indicator */}
          {isLoading && (
            <div className="flex gap-3 items-center">
              <div className="w-8 h-8 rounded-full bg-[#1b4332] text-white flex items-center justify-center shrink-0 animate-pulse">
                <span className="material-symbols-outlined text-sm">psychology</span>
              </div>
              <div className="bg-white rounded-2xl px-4 py-3 shadow-soft border border-[#e8e8e5] flex items-center gap-2 text-xs text-[#414844]">
                <span className="w-2 h-2 rounded-full bg-[#2c694e] animate-ping"></span>
                <span>Garden AI is analyzing botanical data...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-[#f9faf6] via-[#f9faf6] to-transparent pt-6 pb-4 md:pb-6 px-4 md:px-10">
        <div className="max-w-3xl mx-auto">
          {/* Image preview before send */}
          {selectedImage && (
            <div className="relative inline-block mb-2">
              <img
                src={selectedImage}
                alt="Selected preview"
                className="w-16 h-16 rounded-lg object-cover border-2 border-[#1b4332] shadow-sm"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-2 -right-2 w-5 h-5 bg-[#ba1a1a] text-white rounded-full flex items-center justify-center text-xs shadow-sm"
              >
                ✕
              </button>
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="relative bg-white rounded-2xl shadow-md border border-[#e2e3e0] flex items-center p-2 focus-within:ring-2 focus-within:ring-[#1b4332] focus-within:border-transparent transition-all"
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageUpload}
              accept="image/*"
              className="hidden"
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="p-2.5 text-[#717973] hover:text-[#012d1d] hover:bg-[#f3f4f1] rounded-xl transition-colors shrink-0 cursor-pointer"
              title="Attach leaf photo"
            >
              <span className="material-symbols-outlined text-[20px]">add_photo_alternate</span>
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Message Garden AI..."
              className="w-full bg-transparent border-0 focus:outline-hidden px-3 text-sm text-[#1a1c1a] placeholder-[#717973]"
            />

            <button
              type="submit"
              disabled={(!input.trim() && !selectedImage) || isLoading}
              className="p-2.5 bg-[#012d1d] text-white hover:bg-[#00452d] disabled:opacity-40 rounded-xl shadow-xs transition-all shrink-0 ml-1 cursor-pointer active:scale-95"
              title="Send message"
            >
              <span className="material-symbols-outlined text-[20px]">send</span>
            </button>
          </form>

          <p className="text-center text-[11px] text-[#717973] mt-2">
            Garden AI can make mistakes. Consider verifying critical agronomy decisions.
          </p>
        </div>
      </div>
    </div>
  );
};
