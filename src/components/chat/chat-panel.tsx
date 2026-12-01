"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";

import { AssistantMark } from "./assistant-mark";

import { AssistantReply } from "./assistant-reply";

type Message = { role: "user" | "assistant"; content: string };
type Failure = "limited" | "unavailable";

export default function ChatPanel({
  open,
  name,
  email,
  onClose,
}: {
  open: boolean;
  name: string;
  email: string;
  onClose: () => void;
}) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [failure, setFailure] = useState<Failure | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);
  const active = useRef<AbortController | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && dialog && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
    }
    if (!open && dialog?.open) dialog.close();
  }, [open]);

  useEffect(() => () => active.current?.abort(), []);

  useEffect(() => {
    const list = messagesRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, streaming]);

  function close() {
    active.current?.abort();
    dialogRef.current?.close();
    onClose();
  }

  async function send(value: string) {
    const content = value.trim();
    if (!content || content.length > 500 || active.current) return;

    const controller = new AbortController();
    active.current = controller;
    const history: Message[] = [...messages, { role: "user", content }];
    setMessages(history);
    setInput("");
    setFailure(null);
    setStreaming(true);
    let answer = "";
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.slice(-10).map((message) => ({
            ...message,
            content: message.content.trim().slice(0, 500),
          })),
        }),
        signal: controller.signal,
      });
      if (response.status === 429) {
        setFailure("limited");
        return;
      }
      if (!response.ok || !response.body) throw new Error("Chat unavailable");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      try {
        while (true) {
          const { done, value } = await reader.read();
          const chunk = done
            ? decoder.decode()
            : decoder.decode(value, { stream: true });
          const characters = Array.from(chunk);
          const reducedMotion = window.matchMedia?.(
            "(prefers-reduced-motion: reduce)",
          ).matches;
          const step = reducedMotion
            ? characters.length
            : Math.max(3, Math.ceil(characters.length / 28));
          for (let i = 0; i < characters.length; i += step) {
            controller.signal.throwIfAborted();
            answer += characters.slice(i, i + step).join("");
            if (answer.trim())
              setMessages([...history, { role: "assistant", content: answer }]);
            if (i + step < characters.length)
              await new Promise((resolve) => setTimeout(resolve, 22));
          }
          if (done) break;
        }
      } finally {
        reader.releaseLock();
      }
      if (!answer.trim()) throw new Error("Empty chat reply");
    } catch {
      if (!controller.signal.aborted) {
        setMessages(history);
        setFailure("unavailable");
      }
    } finally {
      if (answer && !answer.trim()) setMessages(history);
      active.current = null;
      setStreaming(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send(input);
  }

  return (
    <dialog
      ref={dialogRef}
      className="chat-panel"
      closedby="any"
      aria-label="AI assistant"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
    >
      <header className="chat-header">
        <div>
          <h2>{name.split(" ")[0]}’s AI assistant</h2>
          <details className="chat-info">
            <summary>About this assistant</summary>
            <p>
              Answers come from this portfolio’s content. AI can make mistakes.
              Your messages are processed by a third-party AI provider.
            </p>
          </details>
        </div>
        <button
          className="chat-icon-button chat-close"
          type="button"
          aria-label="Close"
          onClick={close}
        >
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
      </header>
      <div
        className="chat-messages"
        ref={messagesRef}
        role="log"
        aria-live="polite"
        aria-label="Conversation"
        tabIndex={0}
      >
        {messages.length === 0 && (
          <div className="chat-suggestions" aria-label="Suggested questions">
            <div className="chat-intro">
              <div className="chat-avatar" aria-hidden="true">
                <AssistantMark />
              </div>
              <h3>What would you like to know?</h3>
              <p>
                Ask me about {name.split(" ")[0]}’s projects, skills, or
                experience.
              </p>
            </div>
            {[
              `What are ${name.split(" ")[0]}'s main skills?`,
              "Which projects use FastAPI?",
              "How can I contact the portfolio owner?",
            ].map((question) => (
              <button
                type="button"
                key={question}
                onClick={() => {
                  inputRef.current?.focus();
                  void send(question);
                }}
              >
                {question} <span aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
        )}
        {messages.map((message, index) => (
          <div
            key={index}
            aria-busy={
              message.role === "assistant" &&
              streaming &&
              index === messages.length - 1
            }
            className={`chat-message chat-message-${message.role}`}
          >
            <span className="sr-only">
              {message.role === "user" ? "You: " : "Assistant: "}
            </span>
            {message.role === "assistant" ? (
              <AssistantReply
                text={message.content}
                partial={streaming && index === messages.length - 1}
              />
            ) : (
              message.content
            )}
          </div>
        ))}
        {streaming && messages.at(-1)?.role === "user" && (
          <div className="chat-thinking" role="status">
            <span className="sr-only">Thinking…</span>
            <i />
            <i />
            <i />
          </div>
        )}
        {failure === "limited" && (
          <p>You&apos;re sending messages too fast, try again in a minute.</p>
        )}
        {failure === "unavailable" && (
          <p>
            The assistant is unavailable right now. You can still reach me by{" "}
            <a href={`mailto:${email}`}>email</a>.
          </p>
        )}
      </div>
      <form className="chat-form" onSubmit={submit}>
        <div className="chat-compose-pill">
          <label className="sr-only" htmlFor="chat-message">
            Your message
          </label>
          <input
            ref={inputRef}
            autoComplete="off"
            name="message"
            id="chat-message"
            placeholder="Ask a question"
            maxLength={500}
            value={input}
            onChange={(event) => setInput(event.target.value)}
          />
          {!streaming && (
            <button
              className="button primary chat-icon-button"
              type="submit"
              aria-label="Send"
              disabled={streaming || !input.trim()}
            >
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m21 3-7 18-4-7-7-4 18-7ZM21 3 10 14" />
              </svg>
            </button>
          )}
          {streaming && (
            <button
              className="chat-icon-button chat-stop"
              aria-label="Stop"
              type="button"
              onClick={() => {
                inputRef.current?.focus();
                active.current?.abort();
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                aria-hidden="true"
              >
                <rect width="14" height="14" rx="3" fill="currentColor" />
              </svg>
            </button>
          )}
        </div>
        <div className="chat-voice">
          {" "}
          <button
            className="chat-icon-button chat-mic"
            type="button"
            aria-disabled="true"
            aria-label="Voice input"
            aria-describedby="chat-voice-note"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <rect x="9" y="2" width="6" height="13" rx="3" />
              <path d="M5.5 10.5v1a6.5 6.5 0 0 0 13 0v-1M12 18v4m-3 0h6" />
            </svg>
          </button>
          <small role="tooltip" id="chat-voice-note">
            Voice input coming soon.
          </small>
        </div>
      </form>
    </dialog>
  );
}
