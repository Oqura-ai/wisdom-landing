'use client';

import { useState } from 'react';

/** The supported agents, and one button that copies the setup prompt (the prompt itself is not shown). */
export function SetupPrompt({ text }: { text: string }) {
  const [label, setLabel] = useState('Copy setup prompt');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setLabel('Copied. Paste it into your agent');
    } catch {
      setLabel('Copy failed, try again');
    }
    setTimeout(() => setLabel('Copy setup prompt'), 2200);
  };
  return (
    <div className="setup">
      <ul className="agents" aria-label="Supported agents">
        <li>
          <img src="/agents/claude-code.svg" alt="" width={28} height={28} />
          Claude Code
        </li>
        <li>
          <img src="/agents/codex.png" alt="" width={28} height={28} />
          Codex
        </li>
        <li>
          <img src="/agents/pi.svg" alt="" width={28} height={28} />
          Pi
        </li>
      </ul>
      <button className="setup-copy" type="button" onClick={copy} aria-live="polite">
        <span className="p" aria-hidden="true">
          &gt;
        </span>
        {label}
      </button>
    </div>
  );
}
