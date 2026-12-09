import { useEffect, useRef, useState, type FormEvent } from "react";
import "./chatbot.css";

type Message = { role: "user" | "assistant"; content: string };

const welcome: Message = {
  role: "assistant",
  content: "Welcome! Ask me about NFL teams, recorded game results, or player statistics. Include a season or week to narrow your search."
};

const suggestions = [
  "Saints game results",
  "Chiefs vs Eagles",
  "Patrick Mahomes passing yards",
  "Saints team information"
];

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([welcome]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const end = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  useEffect(() => {
    end.current?.scrollIntoView?.({ block: "nearest" });
  }, [messages, loading, error]);

  async function send(question: string) {
    question = question.trim();

    if (!question || busy.current || question.length > 1000) return;

    busy.current = true;
    setInput("");
    setError("");
    setLoading(true);

    setMessages(previous => [
      ...previous,
      { role: "user", content: question }
    ]);

    const controller = new AbortController();
    const timeout = window.setTimeout(
      () => controller.abort(), 15000
    );

    try {
      const response = await fetch("/api/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question }),
        signal: controller.signal
      });

      const data = await response.json();

      if (!response.ok || typeof data.answer !== "string") {
        throw new Error(data.error || "Unable to get an answer.");
      }

      setMessages(previous => [
        ...previous,
        { role: "assistant", content: data.answer }
      ]);

    } catch (err) {
      setError(
        err instanceof Error && err.name === "AbortError"
          ? "The request timed out. Please try again."
          : "Unable to retrieve NFL information. Please try again."
      );

      setInput(question);

    } finally {
      window.clearTimeout(timeout);
      busy.current = false;
      setLoading(false);
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    void send(input);
  }

  return (
    <section className="nfl-chat">
      <header className="nfl-chat-header">
        <div>
          <h1>NFL Chatbot</h1>
          <p>Explore recorded NFL statistics and results.</p>
        </div>

        <button
          type="button"
          disabled={loading}
          onClick={() => {
            setMessages([welcome]);
            setInput("");
            setError("");
          }}
        >
          Clear chat
        </button>
      </header>

      <div
        className="nfl-chat-log"
        role="log"
        aria-label="Chat messages"
        aria-live="polite"
      >
        {messages.map((message, index) => (
          <article
            key={index}
            className={`nfl-bubble ${message.role}`}
          >
            <strong>
              {message.role === "user" ? "You" : "NFL Chatbot"}
            </strong>
            <p>{message.content}</p>
          </article>
        ))}

        {loading && (
          <p role="status" className="nfl-bubble assistant">
            Looking up recorded statistics...
          </p>
        )}

        <div ref={end} />
      </div>

      <div
        className="nfl-suggestions"
        aria-label="Suggested questions"
      >
        {suggestions.map(question => (
          <button
            type="button"
            key={question}
            disabled={loading}
            onClick={() => void send(question)}
          >
            {question}
          </button>
        ))}
      </div>

      {error && (
        <p role="alert" className="nfl-chat-error">
          {error}
        </p>
      )}

      <form className="nfl-chat-form" onSubmit={submit}>
        <input
          aria-label="NFL question"
          value={input}
          onChange={event => setInput(event.target.value)}
          placeholder="Ask about a team or player..."
          disabled={loading}
          maxLength={1000}
        />

        <button
          type="submit"
          disabled={loading || !input.trim()}
        >
          Send
        </button>
      </form>

      <small>
        Answers depend on available database records and may not
        reflect live results.
      </small>
    </section>
  );
}
