import { useState } from "react";
import { Code, Palette, TestTube, Sparkles, Terminal, ChevronRight } from "lucide-react";

const actions = [
  { label: "Generate Backend Code", icon: Code, desc: "AI writes API endpoints and business logic" },
  { label: "Suggest UI Design", icon: Palette, desc: "Get design recommendations for your app" },
  { label: "Create Test Cases", icon: TestTube, desc: "Auto-generate unit and integration tests" },
];

const sampleOutput = `// Generated: Express API for User Authentication
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const router = express.Router();

router.post('/auth/register', async (req, res) => {
  const { email, password, name } = req.body;
  
  // Validate input
  if (!email || !password) {
    return res.status(400).json({ 
      error: 'Email and password required' 
    });
  }

  // Hash password
  const salt = await bcrypt.genSalt(12);
  const hash = await bcrypt.hash(password, salt);

  // Create user record
  const user = await db.users.create({
    email, name, password: hash
  });

  // Generate JWT token
  const token = jwt.sign(
    { id: user.id, email },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  res.json({ user, token });
});`;

export default function AIPanelPage() {
  const [activeAction, setActiveAction] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [output, setOutput] = useState("");

  const handleAction = (label: string) => {
    setActiveAction(label);
    setIsProcessing(true);
    setOutput("");
    
    // Simulate AI processing
    setTimeout(() => {
      setIsProcessing(false);
      setOutput(sampleOutput);
    }, 1500);
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-foreground">AI Execution Panel</h1>
        <p className="text-sm text-muted-foreground mt-1">Generate code, designs, and tests with AI</p>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {actions.map((action, i) => (
          <button
            key={action.label}
            onClick={() => handleAction(action.label)}
            className={`glass rounded-2xl p-5 text-left hover-lift transition-all group ${
              activeAction === action.label ? "gradient-border glow" : ""
            }`}
            style={{ animation: `slide-up 0.4s ease-out ${i * 0.08}s forwards`, opacity: 0 }}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 rounded-xl bg-primary/15">
                <action.icon className="h-4 w-4 text-primary" />
              </div>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground ml-auto group-hover:translate-x-0.5 transition-transform" />
            </div>
            <h3 className="text-sm font-semibold text-foreground">{action.label}</h3>
            <p className="text-xs text-muted-foreground mt-1">{action.desc}</p>
          </button>
        ))}
      </div>

      {/* Output Area */}
      <div className="glass rounded-2xl overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-3 border-b border-border/50">
          <Terminal className="h-4 w-4 text-primary" />
          <span className="text-sm font-semibold text-foreground">AI Output</span>
          {activeAction && (
            <span className="text-xs text-muted-foreground ml-auto">{activeAction}</span>
          )}
        </div>

        <div className="p-5 min-h-[300px] font-mono text-sm">
          {!activeAction && (
            <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
              <Sparkles className="h-8 w-8 mb-3 text-primary/40" />
              <p className="text-sm">Select an action above to generate output</p>
            </div>
          )}

          {isProcessing && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-primary text-sm">
                <Sparkles className="h-4 w-4 animate-spin" />
                <span>AI is processing...</span>
              </div>
              <div className="space-y-2">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="shimmer h-4 rounded-md" style={{ width: `${60 + Math.random() * 35}%` }} />
                ))}
              </div>
            </div>
          )}

          {output && !isProcessing && (
            <pre className="text-secondary-foreground/80 whitespace-pre-wrap leading-relaxed animate-fade-in">
              <code>{output}</code>
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}
