'use client';

import { useState } from 'react';

const STARTER_QUESTIONS = [
  'What is David most known for across his executive and board career?',
  'How did he lead organisations through major transformation and turnaround cycles?',
  'What sectors has he worked in and where can he add the most value today?',
];

export default function DigitalTwinChat() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        "Hello, I am David's Digital Twin. Ask me anything about my career journey, leadership experience, board work, or strategic focus.",
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  async function sendMessage(rawText) {
    const text = rawText.trim();
    if (!text || isLoading) {
      return;
    }

    setError('');
    const nextMessages = [...messages, { role: 'user', content: text }];
    setMessages(nextMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/digital-twin-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages }),
      });

      const data = await response.json();
      if (!response.ok) {
        const detail = typeof data?.detail === 'string' ? ` ${data.detail}` : '';
        throw new Error((data?.error || 'Request failed.') + detail);
      }

      setMessages((prev) => [...prev, { role: 'assistant', content: data.answer }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong while contacting the Digital Twin.');
    } finally {
      setIsLoading(false);
    }
  }

  function onSubmit(e) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <section className="section" id="digital-twin">
      <div className="section-title-wrap">
        <p className="section-kicker">Digital Twin</p>
        <h2>Ask AI questions about David&apos;s career.</h2>
      </div>

      <p className="section-copy">
        This assistant is tuned to David&apos;s profile and experience, so you can quickly explore leadership impact,
        governance strengths, sector depth and transformation track record.
      </p>

      <div className="starter-row">
        {STARTER_QUESTIONS.map((q) => (
          <button key={q} type="button" className="starter-btn" onClick={() => sendMessage(q)} disabled={isLoading}>
            {q}
          </button>
        ))}
      </div>

      <div className="chat-window" role="log" aria-live="polite">
        {messages.map((m, idx) => (
          <article key={`${m.role}-${idx}`} className={`chat-msg ${m.role}`}>
            <p className="chat-role">{m.role === 'assistant' ? 'Digital Twin' : 'You'}</p>
            <p className="chat-text">{m.content}</p>
          </article>
        ))}
        {isLoading ? <p className="chat-thinking">Digital Twin is thinking...</p> : null}
      </div>

      <form className="chat-form" onSubmit={onSubmit}>
        <label htmlFor="chatInput" className="sr-only">
          Ask about David
        </label>
        <textarea
          id="chatInput"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about career milestones, board leadership, transformation outcomes, or strategic priorities..."
          rows={3}
          disabled={isLoading}
        />
        <button type="submit" className="btn btn-primary" disabled={isLoading || !input.trim()}>
          {isLoading ? 'Sending...' : 'Ask Digital Twin'}
        </button>
      </form>

      {error ? <p className="chat-error">{error}</p> : null}
    </section>
  );
}
