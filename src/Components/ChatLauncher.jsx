import React, { useEffect, useState } from "react";
import "./chatlauncher.css";

/*
  Tawk.to live chat - shown on every page (mounted once in App.jsx).
  - Tawk's own floating bubble is hidden; a small custom button (support-headset SVG)
    sits at the bottom-right instead and opens the real Tawk chat window.
  - Script is loaded once and loaded only once for the whole site.
*/
const TAWK_SRC = "https://embed.tawk.to/6adc4ed8e50dc83473a36b6d/1k5m97vvk";
const SCRIPT_ID = "tawk-script";

const hideBubble = () => {
  try {
    window.Tawk_API?.hideWidget?.();
  } catch {
    /* widget not ready yet */
  }
};

function ChatLauncher() {
  const [open, setOpen] = useState(false); // chat window currently open
  const [wantsOpen, setWantsOpen] = useState(false); // clicked before script finished loading

  useEffect(() => {
    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = window.Tawk_LoadStart || new Date();
    const api = window.Tawk_API;

    api.onLoad = () => {
      hideBubble();
      if (window.__tawkWantsOpen) {
        window.__tawkWantsOpen = false;
        api.showWidget?.();
        api.maximize?.();
      }
    };
    api.onChatMaximized = () => setOpen(true);
    api.onChatMinimized = () => {
      setOpen(false);
      hideBubble();
    };

    if (!document.getElementById(SCRIPT_ID)) {
      const s1 = document.createElement("script");
      s1.id = SCRIPT_ID;
      s1.async = true;
      s1.src = TAWK_SRC;
      s1.charset = "UTF-8";
      s1.setAttribute("crossorigin", "*");
      const s0 = document.getElementsByTagName("script")[0];
      s0.parentNode.insertBefore(s1, s0);
    } else {
      hideBubble(); // script already loaded earlier -> keep Tawk's own bubble hidden
    }

    return () => {
      // app unmounted: close + hide the chat
      try {
        window.Tawk_API?.minimize?.();
      } catch {
        /* noop */
      }
      hideBubble();
      window.__tawkWantsOpen = false;
    };
  }, []);

  const openChat = () => {
    const api = window.Tawk_API;
    if (api && typeof api.maximize === "function") {
      api.showWidget?.();
      api.maximize();
      setOpen(true);
    } else {
      // script still loading -> open as soon as it is ready
      window.__tawkWantsOpen = true;
      setWantsOpen(true);
    }
  };

  useEffect(() => {
    if (!wantsOpen) return;
    const t = setTimeout(() => setWantsOpen(false), 4000);
    return () => clearTimeout(t);
  }, [wantsOpen]);

  if (open) return null;

  return (
    <button
      type="button"
      className="chat-launcher"
      onClick={openChat}
      aria-label="Chat with our support team"
      title="Chat with us"
    >
      <span className="chat-launcher-pulse" aria-hidden="true" />
      <svg
        className="chat-launcher-icon"
        viewBox="0 0 24 24"
        width="26"
        height="26"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
        <rect x="3" y="13" width="4" height="6" rx="1.6" />
        <rect x="17" y="13" width="4" height="6" rx="1.6" />
        <path d="M19.5 19v.6a2.4 2.4 0 0 1-2.4 2.4H14" />
        <rect x="11" y="20.6" width="3.2" height="2.8" rx="1.2" fill="currentColor" />
      </svg>
      <span className="chat-launcher-dot" aria-hidden="true" />
      <span className="chat-launcher-tip">Chat with us</span>
    </button>
  );
}

export default ChatLauncher;
