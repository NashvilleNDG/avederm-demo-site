"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { answerClinicQuestion, chatPrompts, type ChatReply } from "@/lib/clinic-chat";
import styles from "./ClinicChat.module.css";

type Message = ChatReply & { from: "clinic" | "visitor" };

export default function ClinicChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const trigger = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const conversation = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) field.current?.focus();
  }, [open]);

  useEffect(() => {
    const log = conversation.current;
    if (log) {
      log.scrollTop = log.scrollHeight;
      const body = log.parentElement;
      if (body) body.scrollTop = body.scrollHeight;
    }
  }, [messages, open]);

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  function ask(question: string) {
    const text = question.trim();
    if (!text) return;
    setMessages((previous) => [
      ...previous,
      { from: "visitor", text },
      { from: "clinic", ...answerClinicQuestion(text) },
    ]);
    setInput("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    ask(input);
  }

  return (
    <div className={styles.widget}>
      <section
        className={styles.panel}
        id="clinic-chat-panel"
        role="dialog"
        aria-labelledby="clinic-chat-title"
        hidden={!open}
        onKeyDown={(event) => {
          if (event.key === "Escape") close();
        }}
      >
        <header className={styles.header}>
          <h2 id="clinic-chat-title">Avenue Dermatology chat</h2>
          <button type="button" className={styles.close} aria-label="Close chat" onClick={close}>×</button>
        </header>
        <div className={styles.body}>
          <p className={styles.intro}>Ask about Avenue Dermatology’s appointments, hours, services, or pricing. Please keep personal and medical details out of chat.</p>
          <div className={styles.prompts} aria-label="Suggested questions" role="group">
            {chatPrompts.map((prompt) => (
              <button key={prompt} type="button" onClick={() => ask(prompt)}>{prompt}</button>
            ))}
          </div>
          <div ref={conversation} className={styles.log} role="log" aria-label="Conversation">
            {messages.map((message, index) => (
              <div key={index} className={message.from === "visitor" ? styles.visitor : styles.reply}>
                <p><span className={styles.srOnly}>{message.from === "visitor" ? "You: " : "Clinic assistant: "}</span>{message.text}</p>
                {message.link && <a href={message.link.href}>{message.link.label}</a>}
              </div>
            ))}
          </div>
        </div>
        <form className={styles.form} onSubmit={submit}>
          <label className={styles.srOnly} htmlFor="clinic-chat-question">Your question</label>
          <input id="clinic-chat-question" ref={field} value={input} onChange={(event) => setInput(event.target.value)} maxLength={240} placeholder="Type a question" autoComplete="off" />
          <button type="submit" disabled={!input.trim()}>Send</button>
        </form>
      </section>
      <button
        ref={trigger}
        type="button"
        className={styles.launcher}
        aria-haspopup="dialog"
        aria-controls="clinic-chat-panel"
        aria-expanded={open}
        onClick={() => open ? close() : setOpen(true)}
      >
        {open ? "Close chat" : "Chat with us"}
      </button>
    </div>
  );
}
