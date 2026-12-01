"use client";

import dynamic from "next/dynamic";
import { useRef, useState, useSyncExternalStore } from "react";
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
        <svg
          width="45"
          height="45"
          viewBox="0 0 32 32"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M3 9a1 1 0 0 1 2 0v3.2a12 12 0 0 0 0 8.6 4.5 4.5 0 0 1-2-7.9V9Zm26 0a1 1 0 0 0-2 0v3.2a12 12 0 0 1 0 8.6 4.5 4.5 0 0 0 2-7.9V9Z" />
          <path
            fillRule="evenodd"
            d="M16 5C9.8 5 5.2 9.6 5.2 15.7c0 3.2 1.2 6.1 3.3 8.1-.1 1.2-.5 2.2-1.3 3.1 1.7-.1 3-.7 4-1.5 1.4.6 3 1 4.8 1 6.2 0 10.8-4.6 10.8-10.7S22.2 5 16 5Zm-5.1 5.3h10.2c2.2 0 3.2 2.6 3.2 5.3s-1 5.3-3.2 5.3H10.9c-2.2 0-3.2-2.6-3.2-5.3s1-5.3 3.2-5.3Z"
          />
          <path
            d="M10.7 15.4q1.4-2.1 2.8 0m5 0q1.4-2.1 2.8 0m-6.6 2q1.3 1.4 2.6 0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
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
