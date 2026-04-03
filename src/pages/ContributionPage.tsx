import { TrendingUp, CheckCircle2, Users, Zap } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from "recharts";

const stats = [
  { label: "Tasks Completed", value: "47", icon: CheckCircle2, change: "+12%", color: "text-success" },
  { label: "Activity Score", value: "92", icon: Zap, change: "+8%", color: "text-primary" },
  { label: "Collaboration", value: "88%", icon: Users, change: "+5%", color: "text-accent" },
  { label: "Velocity", value: "3.2x", icon: TrendingUp, change: "+15%", color: "text-warning" },
];

const barData = [
  { name: "Sarah", tasks: 18 },
  { name: "Marcus", tasks: 15 },
  { name: "Emily", tasks: 14 },
];

const lineData = [
  { day: "Mon", activity: 65 },
  { day: "Tue", activity: 78 },
  { day: "Wed", activity: 82 },
  { day: "Thu", activity: 70 },
  { day: "Fri", activity: 95 },
  { day: "Sat", activity: 40 },
  { day: "Sun", activity: 55 },
];

const contributions = [
  { user: "Sarah", score: 92, avatar: "S", color: "from-pink-500 to-rose-500" },
  { user: "Marcus", score: 85, avatar: "M", color: "from-primary to-accent" },
  { user: "Emily", score: 78, avatar: "E", color: "from-emerald-500 to-teal-500" },
];

export default function ContributionPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-foreground">Contribution Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Team performance analytics and insights</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className="glass rounded-2xl p-4 hover-lift"
            style={{ animation: `slide-up 0.4s ease-out ${i * 0.08}s forwards`, opacity: 0 }}
          >
            <div className="flex items-center justify-between mb-3">
              <s.icon className={`h-5 w-5 ${s.color}`} />
              <span className="text-[10px] font-semibold text-success bg-success/10 rounded-md px-1.5 py-0.5">{s.change}</span>
            </div>
            <p className="text-2xl font-bold text-foreground">{s.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        {/* Bar Chart */}
        <div className="glass rounded-2xl p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Tasks per Team Member</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData}>
              <XAxis dataKey="name" tick={{ fill: "hsl(220 15% 55%)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "hsl(220 15% 55%)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  background: "hsl(230 25% 11%)",
                  border: "1px solid hsl(230 20% 18%)",
                  borderRadius: "12px",
                  fontSize: 12,
                  color: "hsl(220 20% 95%)",
                }}
              />
              <Bar dataKey="tasks" fill="hsl(252 87% 67%)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart */}
        <div className="glass rounded-2xl p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Activity Over Time</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(230 20% 18%)" />
              <XAxis dataKey="day" tick={{ fill: "hsl(220 15% 55%)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "hsl(220 15% 55%)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  background: "hsl(230 25% 11%)",
                  border: "1px solid hsl(230 20% 18%)",
                  borderRadius: "12px",
                  fontSize: 12,
                  color: "hsl(220 20% 95%)",
                }}
              />
              <Line type="monotone" dataKey="activity" stroke="hsl(210 100% 60%)" strokeWidth={2} dot={{ fill: "hsl(210 100% 60%)", r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Contribution Scores */}
      <div className="glass rounded-2xl p-5">
        <h3 className="text-sm font-semibold text-foreground mb-4">Contribution Scores</h3>
        <div className="space-y-4">
          {contributions.map((c, i) => (
            <div key={c.user} className="flex items-center gap-3" style={{ animation: `slide-up 0.4s ease-out ${i * 0.1}s forwards`, opacity: 0 }}>
              <div className={`h-8 w-8 rounded-lg bg-gradient-to-br ${c.color} flex items-center justify-center flex-shrink-0`}>
                <span className="text-xs font-semibold text-primary-foreground">{c.avatar}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-foreground">{c.user}</span>
                  <span className="text-sm font-semibold text-foreground">{c.score}%</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-1000"
                    style={{ width: `${c.score}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
