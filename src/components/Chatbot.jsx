import React, { useEffect, useRef, useState } from "react";
import { FaArrowUp, FaCopy, FaRedo, FaTimes } from "react-icons/fa";
import "../styles/chatbot.css";

const mascot = "/images/chatbot-icon.png";

const API_URL = (
  import.meta.env.VITE_API_URL || "https://rubium-backened.onrender.com"
).replace(/\/$/, "");

const starterQuestions = [
  "What services does Rubium AI provide?",
  "Tell me about AI chatbot development",
  "What can Rubium AI automate?",
];

function getLocalFallbackReply(query) {
  const q = query.toLowerCase();

  if (/\b(hi|hello|hey)\b/.test(q) && q.length < 24) {
    return "Hi! Welcome to Rubium AI. Ask me about our 11 engineering services, interactive Labs demos, delivery timelines, or booking a discovery call.";
  }

  if (q.includes("service") || q.includes("provide") || q.includes("build")) {
    return [
      "Rubium AI provides 11 core capabilities:",
      "AI engineering",
      "AI agents",
      "Automation",
      "Web development",
      "Mobile applications",
      "SaaS development",
      "UI / UX design",
      "Enterprise software",
      "Cloud solutions",
      "DevOps",
      "Data engineering",
      "",
      "Explore all services at /services or book a call at /contact.",
    ].join("\n");
  }

  if (q.includes("chatbot") || q.includes("agent")) {
    return "Rubium AI builds AI agents and conversational assistants connected to your approved documents, ticketing tools, and customer records, with human review before replies go out. Try the simulated agent demo at /labs#agent.";
  }

  if (q.includes("automate") || q.includes("automation") || q.includes("workflow")) {
    return "Rubium AI automates intake validation, ticket routing, reply drafting for teammate approval, CRM/tool syncing, and SLA reminders until tasks are resolved.";
  }

  if (q.includes("time") || q.includes("long") || q.includes("duration") || q.includes("week")) {
    return "A focused AI agent typically takes 4–6 weeks, while a full enterprise platform typically runs 4–6 months depending on scope, data readiness, and integrations.";
  }

  if (q.includes("team") || q.includes("founder") || q.includes("rohit") || q.includes("abhay") || q.includes("kamini")) {
    return "Rubium AI is led by Rohit Jain (Chairman & Founder), Kamini Jain (Co-Founder & CMO), and Abhay Jha (CTO & Co-Founder), alongside our full-stack, backend, and growth team in Gurugram. Meet everyone at /company.";
  }

  if (q.includes("contact") || q.includes("call") || q.includes("book") || q.includes("email") || q.includes("whatsapp")) {
    return "You can book a discovery call at /contact, email hello.rubiumai@gmail.com, or message us on WhatsApp. Typical response time is under 4 business hours.";
  }

  return "Rubium AI builds AI agents, automation workflows, custom web/mobile apps, cloud systems, and enterprise software. For project-specific questions while the live assistant reconnects, visit /services, try /labs, or book a call at /contact.";
}

function Message({ message, onCopy }) {
  const isBot = message.role === "bot";
  const lines = message.text.split("\n");

  return (
    <div className={`message-row ${isBot ? "bot-row" : "user-row"}`}>
      {isBot && (
        <div className="mini-avatar">
          <img src={mascot} alt="Rubium AI" />
        </div>
      )}

      <div className={`message ${isBot ? "bot-message" : "user-message"}`}>
        <div className="message-text">
          {lines.map((line, index) => (
            <React.Fragment key={index}>
              {line}
              {index < lines.length - 1 && <br />}
            </React.Fragment>
          ))}
        </div>

        {isBot && message.copyable && message.text && (
          <button
            type="button"
            className="copy-button"
            onClick={() => onCopy(message.text)}
            aria-label="Copy response"
          >
            <FaCopy />
          </button>
        )}
      </div>
    </div>
  );
}

function Chatbot() {
  const [open, setOpen] = useState(false);

  const [conversationId, setConversationId] = useState(() => {
    try {
      const saved = window.sessionStorage.getItem("rubiumConversationId");
      if (saved) return saved;
    } catch {
      // Ignore storage errors
    }

    const id =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `rubium-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

    try {
      window.sessionStorage.setItem("rubiumConversationId", id);
    } catch {
      // Ignore storage errors
    }

    return id;
  });

  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "bot",
      text: "Hi! I'm the Rubium AI assistant. How can I help you today?",
      copyable: true,
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const messagesContainer = useRef(null);
  const inputRef = useRef(null);
  const warmedUpRef = useRef(false);
  const activeAbortRef = useRef(null);

  const warmBackend = () => {
    if (warmedUpRef.current) return;
    warmedUpRef.current = true;
    fetch(`${API_URL}/api/health`, { method: "GET" }).catch(() => {});
  };

  useEffect(() => {
    const container = messagesContainer.current;
    if (!container) return;

    container.scrollTo({
      top: container.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  useEffect(() => {
    if (!open) return undefined;
    warmBackend();
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 80);

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => {
        setCopied(false);
      }, 1400);
    } catch {
      // Ignore clipboard errors
    }
  };

  const updateBotMessage = (botId, text, copyable = true) => {
    setMessages((current) => {
      const exists = current.some((m) => m.id === botId);
      if (!exists) {
        return [...current, { id: botId, role: "bot", text, copyable }];
      }
      return current.map((m) =>
        m.id === botId ? { ...m, text, copyable } : m
      );
    });
  };

  const tryStreamChat = async (text, botId, signal) => {
    const response = await fetch(`${API_URL}/api/chat/stream`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "text/event-stream",
      },
      body: JSON.stringify({ conversationId, message: text }),
      signal,
    });

    if (!response.ok || !response.body) {
      return false;
    }

    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("text/event-stream")) {
      return false;
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let accumulated = "";

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      const events = buffer.split("\n\n");
      buffer = events.pop() || "";

      for (const evt of events) {
        for (const line of evt.split("\n")) {
          if (!line.startsWith("data:")) continue;
          const payloadStr = line.slice(5).trim();
          if (!payloadStr || payloadStr === "[DONE]") continue;
          try {
            const payload = JSON.parse(payloadStr);
            if (payload.error) {
              throw new Error(payload.error);
            }
            if (payload.delta) {
              accumulated += payload.delta;
              setLoading(false);
              updateBotMessage(botId, accumulated, true);
            }
          } catch {
            // Ignore malformed chunk
          }
        }
      }
    }

    return accumulated.trim().length > 0;
  };

  const sendMessage = async (event, suppliedText) => {
    event?.preventDefault();
    const text = (suppliedText ?? input).trim();
    if (!text || loading) return;

    setInput("");
    const userMsgId = Date.now();
    const botMsgId = userMsgId + 1;

    setMessages((current) => [
      ...current,
      { id: userMsgId, role: "user", text },
    ]);
    setLoading(true);

    activeAbortRef.current?.abort();
    const controller = new AbortController();
    activeAbortRef.current = controller;
    const timeoutId = window.setTimeout(() => controller.abort(), 9000);

    try {
      const streamed = await tryStreamChat(text, botMsgId, controller.signal);
      if (streamed) return;

      const response = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ conversationId, message: text }),
        signal: controller.signal,
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.reply) {
        throw new Error(
          data.error || "The assistant could not process your request."
        );
      }

      updateBotMessage(botMsgId, data.reply, true);
    } catch {
      updateBotMessage(botMsgId, getLocalFallbackReply(text), true);
    } finally {
      window.clearTimeout(timeoutId);
      setLoading(false);
      window.setTimeout(() => {
        inputRef.current?.focus();
      }, 40);
    }
  };

  const clearChat = () => {
    activeAbortRef.current?.abort();
    const newConversationId =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `rubium-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

    setConversationId(newConversationId);

    try {
      window.sessionStorage.setItem("rubiumConversationId", newConversationId);
    } catch {
      // Ignore storage errors
    }

    setMessages([
      {
        id: Date.now(),
        role: "bot",
        text: "Hi! I'm the Rubium AI assistant. How can I help you today?",
        copyable: true,
      },
    ]);

    setInput("");
    setLoading(false);
    inputRef.current?.focus();
  };

  return (
    <div className="chatbot-root">
      {open && (
        <section className="chat-widget" aria-label="Rubium AI chatbot">
          <header className="chat-header">
            <div className="assistant-avatar">
              <img src={mascot} alt="Rubium AI assistant" />
              <span className="online-dot" />
            </div>

            <div className="assistant-title">
              <strong>Rubium AI Assistant</strong>
              <span>
                <i /> Fast reply
              </span>
            </div>

            <button
              type="button"
              className="clear-button"
              onClick={clearChat}
              title="Start a new chat"
              aria-label="Start a new chat"
            >
              <FaRedo className="clear-icon" />
            </button>

            <button
              type="button"
              className="close-button"
              onClick={() => setOpen(false)}
              title="Close chat"
              aria-label="Close chatbot"
            >
              <FaTimes />
            </button>
          </header>

          <div
            ref={messagesContainer}
            className="messages"
            role="log"
            aria-live="polite"
          >
            <div className="welcome-line">
              <span>Rubium AI</span>
              <time>Assistant</time>
            </div>

            {messages.map((message) => (
              <Message
                key={message.id}
                message={message}
                onCopy={copyText}
              />
            ))}

            {messages.length === 1 && (
              <div className="starter-area">
                <p>Try asking:</p>
                <div className="starter-list">
                  {starterQuestions.map((question) => (
                    <button
                      type="button"
                      key={question}
                      onClick={() => sendMessage(null, question)}
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {loading && (
              <div className="message-row bot-row">
                <div className="mini-avatar">
                  <img src={mascot} alt="Rubium AI" />
                </div>
                <div className="message bot-message typing-message">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
          </div>

          <form className="composer" onSubmit={sendMessage}>
            <div className="input-box">
              <input
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask Rubium AI anything..."
                aria-label="Message Rubium AI"
                autoComplete="off"
              />

              <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label="Send message"
              >
                <FaArrowUp />
              </button>
            </div>

            <div className="composer-note">
              <span>Rubium AI Assistant</span>
              {copied && <span className="copied">Copied</span>}
            </div>
          </form>
        </section>
      )}

      {!open && (
        <button
          type="button"
          className="chatbot-float"
          onMouseEnter={warmBackend}
          onFocus={warmBackend}
          onClick={() => setOpen(true)}
          aria-label="Open Rubium AI chatbot"
        >
          <span className="chatbot-tooltip">Chat with us</span>
          <img src={mascot} alt="Open Rubium AI chatbot" />
        </button>
      )}
    </div>
  );
}

export default Chatbot;
