import { useState } from "react";
import { Send, Sparkles, User, Clock, Tag } from "lucide-react";

const messages = [
  { id: 1, user: "Sarah", avatar: "S", color: "from-pink-500 to-rose-500", text: "Hey team, I've finished the API integration for user auth. Ready for review!", time: "10:24 AM", aiTask: null },
  { id: 2, user: "Marcus", avatar: "M", color: "from-primary to-accent", text: "Great! I'll need that before I can start the frontend dashboard. Can we deploy to staging by Thursday?", time: "10:26 AM", aiTask: { name: "Deploy to staging", assignee: "Marcus", deadline: "Thursday", dep: "API Integration" } },
  { id: 3, user: "Emily", avatar: "E", color: "from-emerald-500 to-teal-500", text: "I'm blocked on the payment module — waiting for the Stripe keys from ops.", time: "10:28 AM", aiTask: { name: "Obtain Stripe API keys", assignee: "Ops Team", deadline: "ASAP", dep: "Payment Module" } },
  { id: 4, user: "Sarah", avatar: "S", color: "from-pink-500 to-rose-500", text: "Let me ping them. Also @Marcus, the test suite needs updating for the new endpoints.", time: "10:30 AM", aiTask: { name: "Update test suite", assignee: "Marcus", deadline: "Friday", dep: "Auth API" } },
  { id: 5, user: "Marcus", avatar: "M", color: "from-primary to-accent", text: "Got it. I'll add that to my sprint. Should be doable by end of week.", time: "10:31 AM", aiTask: null },
];

const aiSuggestions = [
  { name: "Deploy to staging", assignee: "Marcus", deadline: "Thu", dep: "API Integration", priority: "high" },
  { name: "Obtain Stripe keys", assignee: "Ops Team", deadline: "ASAP", dep: "Payment Module", priority: "high" },
  { name: "Update test suite", assignee: "Marcus", deadline: "Fri", dep: "Auth API", priority: "medium" },
];

export default function ChatPage() {
  const [input, setInput] = useState("");

  return (
    <div className="flex flex-col lg:flex-row gap-4 h-[calc(100vh-7rem)]">
      {/* Chat Area */}
      <div className="flex-1 flex flex-col glass rounded-2xl overflow-hidden">
        <div className="px-5 py-3 border-b border-border/50">
          <h2 className="font-semibold text-foreground text-sm"># project-alpha</h2>
          <p className="text-xs text-muted-foreground">3 members online</p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, i) => (
            <div key={msg.id} className="flex gap-3 animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
              <div className={`h-8 w-8 rounded-lg bg-gradient-to-br ${msg.color} flex items-center justify-center flex-shrink-0`}>
                <span className="text-xs font-semibold text-primary-foreground">{msg.avatar}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-foreground">{msg.user}</span>
                  <span className="text-xs text-muted-foreground">{msg.time}</span>
                </div>
                <p className="text-sm text-secondary-foreground mt-0.5 leading-relaxed">{msg.text}</p>
                {msg.aiTask && (
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-primary bg-primary/10 rounded-lg px-2.5 py-1 w-fit">
                    <Sparkles className="h-3 w-3" />
                    <span className="font-medium">AI detected task: {msg.aiTask.name}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="p-3 border-t border-border/50">
          <div className="flex items-center gap-2 bg-secondary/50 rounded-xl px-4 py-2.5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message... AI will detect tasks automatically"
              className="flex-1 bg-transparent text-sm outline-none text-foreground placeholder:text-muted-foreground"
            />
            <button className="p-2 rounded-lg bg-primary hover:bg-primary/90 transition-colors">
              <Send className="h-3.5 w-3.5 text-primary-foreground" />
            </button>
          </div>
        </div>
      </div>

      {/* AI Suggestions Panel */}
      <div className="w-full lg:w-80 glass rounded-2xl p-4 flex flex-col">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="h-4 w-4 text-primary" />
          <h3 className="font-semibold text-sm text-foreground">AI Task Suggestions</h3>
        </div>

        <div className="space-y-3 flex-1 overflow-y-auto">
          {aiSuggestions.map((task, i) => (
            <div key={i} className="bg-secondary/50 rounded-xl p-3.5 hover-lift cursor-pointer border border-border/30" style={{ animation: `slide-up 0.4s ease-out ${i * 0.1}s forwards`, opacity: 0 }}>
              <div className="flex items-start justify-between gap-2">
                <h4 className="text-sm font-medium text-foreground">{task.name}</h4>
                <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-md ${
                  task.priority === "high" ? "bg-destructive/20 text-destructive" : "bg-warning/20 text-warning"
                }`}>{task.priority}</span>
              </div>
              <div className="mt-2.5 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <User className="h-3 w-3" />
                  <span>{task.assignee}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span>{task.deadline}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Tag className="h-3 w-3" />
                  <span>{task.dep}</span>
                </div>
              </div>
              <button className="mt-3 w-full text-xs font-medium text-primary bg-primary/10 hover:bg-primary/20 rounded-lg py-1.5 transition-colors">
                Add to Board →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
