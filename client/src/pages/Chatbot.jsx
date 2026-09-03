import React, { useState } from 'react';
import { BotMessageSquare, Send, Sparkles, User, MessageSquare, Terminal } from 'lucide-react';
import ModulePlaceholder from '../components/common/ModulePlaceholder';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';

export default function Chatbot() {
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: "Hello Alex! I am your AI Career Mentor. I have reviewed your current Skill Twin score (84) and target goal (Full Stack Developer). How can I assist you today with resume refinement, roadmap questions, or mock interviews?",
      time: 'Just now'
    }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { sender: 'user', text: input, time: 'Just now' };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    // Placeholder reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: `[Gemini AI Placeholder] In the upcoming AI integration phase, I will run intelligent context-aware reasoning on your Skill Twin vectors to answer: "${userMsg.text}".`,
          time: 'Just now'
        }
      ]);
    }, 500);
  };

  return (
    <ModulePlaceholder
      moduleName="Personal AI Career Chatbot"
      icon={BotMessageSquare}
      description="24/7 intelligent career advisor equipped with deep knowledge of your Skill Twin, university placements, and tech industry standards."
      plannedFeatures={[
        "Google Gemini API integration with student Skill Twin RAG (Retrieval-Augmented Generation)",
        "Resume bullet point optimizer & STAR method feedback",
        "Salary negotiation coach & interview roleplaying",
        "Continuous memory of past test scores, mock interviews, and roadmap progress"
      ]}
      apiEndpoints={[
        { method: 'POST', path: '/api/chatbot/message', status: 'Scaffolded' },
        { method: 'GET', path: '/api/chatbot/history', status: 'Scaffolded' }
      ]}
    >
      <div className="glass-card rounded-2xl border border-slate-800 flex flex-col h-[520px] overflow-hidden">
        {/* Chat Header */}
        <div className="p-4 border-b border-slate-800 bg-slate-900/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-brand-600/20 border border-brand-500/40 text-brand-400">
              <BotMessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-white flex items-center gap-2">
                <span>Aura — AI Career Co-Pilot</span>
                <Badge variant="brand" size="sm">Gemini AI Stub</Badge>
              </h3>
              <p className="text-[11px] text-slate-400">Context: Full Stack Developer Track • Alex Morgan</p>
            </div>
          </div>
        </div>

        {/* Message Log */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex gap-3 text-xs max-w-2xl ${
                msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''
              }`}
            >
              <div
                className={`p-2 rounded-xl h-fit flex-shrink-0 ${
                  msg.sender === 'user'
                    ? 'bg-slate-800 text-slate-200'
                    : 'bg-brand-950 border border-brand-800/60 text-brand-400'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <BotMessageSquare className="w-4 h-4" />}
              </div>

              <div
                className={`p-3 rounded-2xl leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-brand-600 text-white rounded-tr-none'
                    : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none'
                }`}
              >
                <p>{msg.text}</p>
                <span className="text-[10px] text-slate-400 mt-1 block text-right">{msg.time}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Chat Input */}
        <form onSubmit={handleSend} className="p-3 border-t border-slate-800 bg-slate-900/90 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything about your roadmap, resume tips, or system design..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
          <Button type="submit" variant="primary" size="md" iconRight={Send}>
            Send
          </Button>
        </form>
      </div>
    </ModulePlaceholder>
  );
}
