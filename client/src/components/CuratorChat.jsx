import React, { useState, useEffect, useRef } from "react";
import { ArrowUp, X } from "lucide-react";

const topics = [
  { label:"Private viewing", match:/view|salon|invitation|passcode/, action:"room",
    text:"Have an invitation code? Enter it in the private viewing room. For an in-person visit, request a consultation and choose your salon." },
  { label:"Advisory fees", match:/fees?|cost|commission|pricing/, action:"consult",
    text:"The advisory fee is typically 3–5% of a private acquisition. An advisor can explain the scope and terms for your collection." },
  { label:"Art storage", match:/storage|custody|freeport|vault|conservation/, action:"consult",
    text:"We can discuss climate-controlled storage, transport and conservation. Tell your advisor about the medium, size and current location of your work." },
  { label:"Convergence", match:/convergence|emerald/, action:"art",
    text:"Émile Vaneau painted Convergence in 2024 using emerald pigment and gold leaf. Open the work to inspect its surface or explore its provenance." },
  { label:"Membership", match:/member|join|apply|application/, action:"membership",
    text:"Start with your collector profile, then choose your interests, acquisition budget and preferred way to meet." }
];

export default function CuratorChat({ onOpenConcierge, onOpenPVR, onSelectArtworkId, onMembership }) {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);
  const [messages, setMessages] = useState([{text:"Welcome to Aureum. What would you like to explore?"}]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const timer = useRef();
  const log = useRef();
  const launcher = useRef();
  const field = useRef();
  useEffect(() => {
    const hero = document.getElementById("hero");
    const observer = new IntersectionObserver(([entry]) => setShow(!entry.isIntersecting));
    observer.observe(hero);
    return () => { clearTimeout(timer.current); observer.disconnect(); };
  }, []);
  useEffect(() => {
    if (open) field.current?.focus({ preventScroll:true });
  }, [open]);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, open, typing]);

  const actions = {
    consult:["Request a consultation",onOpenConcierge],
    membership:["Apply for membership",onMembership],
    room:["Open viewing room",onOpenPVR],
    art:["Explore Convergence",() => onSelectArtworkId("art-convergence")]
  };
  function send(question) {
    const text = question.trim();
    if (!text || typing) return;
    const topic = topics.find(t => t.match.test(text)) || {
      text:"For tailored advice, request a consultation. Include your question in the form so the advisor receives it.", action:"consult"
    };
    setMessages(old => [...old, { user:true, text }]);
    setTyping(true);
    timer.current = setTimeout(() => {
      setMessages(old => [...old, { text:topic.text, action:topic.action }]);
      setTyping(false);
    }, 650);
  }
  function close() {
    setOpen(false);
    requestAnimationFrame(() => launcher.current?.focus({ preventScroll:true }));
  }

  return <>
    {show && !open && <button className="chat-launch" ref={launcher} aria-label="Open concierge chat" onClick={() => setOpen(true)}>
      <img src="/aureum.svg" alt=""/><span>Concierge</span>
    </button>}
    {open && <aside className="concierge" aria-label="Concierge chat" onKeyDown={e => { if (e.key === "Escape") close(); }}>
      <header>
        <img src="/aureum.svg" alt=""/>
        <div><h2>Concierge</h2><small>Automated guide</small></div>
        <button aria-label="Close chat" onClick={close}><X size={19}/></button>
      </header>
      <div className="dialogue" role="log" ref={log}>
        {messages.map((message,i) => (
          <div className={message.user ? "question" : "answer"} key={i}>
            <p>{message.text}</p>
            {message.action && <button onClick={() => { setOpen(false); actions[message.action][1](); }}>
              {actions[message.action][0]} ↗
            </button>}
          </div>
        ))}
        {typing && <div className="typing" role="status" aria-label="Preparing response"><i/><i/><i/></div>}
      </div>
      <div className="topics">{topics.map(t =>
        <button key={t.label} disabled={typing} onClick={() => send(t.label)}>{t.label}</button>
      )}</div>
      <form onSubmit={event => { event.preventDefault(); if (!typing) { send(input); setInput(""); } }}>
        <input ref={field} aria-label="Message" placeholder="Ask about the collection…" value={input} onChange={e => setInput(e.target.value)}/>
        <button aria-label="Send message" disabled={typing || !input.trim()}><ArrowUp size={20}/></button>
      </form>
    </aside>}
  </>;
}
