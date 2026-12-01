"use client";

import dynamic from "next/dynamic";
import { useRef, useState, useSyncExternalStore } from "react";
import { AssistantMark } from "./assistant-mark";
import "./chat.css";

const ChatPanel = dynamic(() => import("./chat-panel"), { ssr: false });
const welcomeKey = "portfolio:chat-welcome-dismissed";

function subscribeToWelcomePreference(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

function shouldShowWelcome() {
  try {
    return localStorage.getItem(welcomeKey) !== "true";
  } catch {
    return true;
  }
}

export function Chat({ name, email }: { name: string; email: string }) {
  const [opened, setOpened] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const showWelcome = useSyncExternalStore(
    subscribeToWelcomePreference,
    shouldShowWelcome,
    () => false,
  );
  const trigger = useRef<HTMLButtonElement>(null);

  function dismissWelcome() {
    setDismissed(true);
    try {
      localStorage.setItem(welcomeKey, "true");
    } catch {
      // The welcome note stays dismissed for this page when storage is blocked.
    }
    trigger.current?.focus();
  }

  return (
    <>
      {showWelcome && !dismissed && !opened && (
        <aside className="chat-welcome" aria-label="Meet the AI assistant">
          <p>
            Hi, I’m {name.split(" ")[0]}’s AI assistant. Ask me anything about
            her work!
          </p>
          <button
            type="button"
            aria-label="Dismiss welcome message"
            onClick={dismissWelcome}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </aside>
      )}
      <button
        ref={trigger}
        type="button"
        className="button primary chat-launcher"
        aria-label="Ask my AI assistant"
        aria-haspopup="dialog"
        aria-expanded={opened}
        onClick={() => {
          setLoaded(true);
          setOpened(true);
        }}
      >
        <AssistantMark />
      </button>
      {loaded && (
        <ChatPanel
          open={opened}
          name={name}
          email={email}
          onClose={() => {
            setOpened(false);
            trigger.current?.focus();
          }}
        />
      )}
    </>
  );
}
