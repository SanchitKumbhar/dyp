const days = ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5"];

interface TimelineTask {
  name: string;
  assignee: string;
  start: number;
  duration: number;
  row: number;
  status: "done" | "active" | "delayed" | "upcoming";
}

const tasks: TimelineTask[] = [
  { name: "Database Schema", assignee: "M", start: 0, duration: 1, row: 0, status: "done" },
  { name: "Auth API", assignee: "S", start: 1, duration: 1.5, row: 0, status: "done" },
  { name: "Backend Logic", assignee: "M", start: 1, duration: 2, row: 1, status: "active" },
  { name: "Frontend UI", assignee: "S", start: 2, duration: 2, row: 2, status: "upcoming" },
  { name: "Payment Module", assignee: "E", start: 2.5, duration: 1.5, row: 3, status: "delayed" },
  { name: "Integration", assignee: "M", start: 3.5, duration: 1, row: 0, status: "upcoming" },
  { name: "Testing", assignee: "S", start: 4, duration: 1, row: 1, status: "upcoming" },
];

const statusStyles = {
  done: "bg-success/20 border-success/40 text-success",
  active: "bg-accent/20 border-accent/40 text-accent",
  delayed: "bg-destructive/20 border-destructive/40 text-destructive",
  upcoming: "bg-primary/15 border-primary/30 text-primary",
};

export default function TimelinePage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-foreground">AI Schedule Timeline</h1>
        <p className="text-sm text-muted-foreground mt-1">Optimized task scheduling with AI-powered adjustments</p>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-5">
        {Object.entries(statusStyles).map(([key, cls]) => (
          <div key={key} className="flex items-center gap-1.5 text-xs">
            <span className={`h-3 w-8 rounded-md border ${cls}`} />
            <span className="text-muted-foreground capitalize">{key}</span>
          </div>
        ))}
      </div>

      <div className="glass rounded-2xl p-5 overflow-x-auto">
        <div className="min-w-[700px]">
          {/* Day headers */}
          <div className="grid grid-cols-5 gap-0 mb-2">
            {days.map(d => (
              <div key={d} className="text-xs font-semibold text-muted-foreground text-center py-2">{d}</div>
            ))}
          </div>

          {/* Grid lines */}
          <div className="relative" style={{ height: 4 * 56 + 8 }}>
            {/* Vertical grid lines */}
            {days.map((_, i) => (
              <div
                key={i}
                className="absolute top-0 bottom-0 border-l border-border/30"
                style={{ left: `${(i / 5) * 100}%` }}
              />
            ))}

            {/* Rows bg */}
            {[0, 1, 2, 3].map(r => (
              <div
                key={r}
                className={`absolute left-0 right-0 ${r % 2 === 0 ? "bg-secondary/20" : ""}`}
                style={{ top: r * 56, height: 56 }}
              />
            ))}

            {/* Task bars */}
            {tasks.map((task, i) => (
              <div
                key={i}
                className={`absolute rounded-xl border px-3 py-1.5 flex items-center gap-2 hover-lift cursor-pointer ${statusStyles[task.status]}`}
                style={{
                  left: `${(task.start / 5) * 100}%`,
                  width: `${(task.duration / 5) * 100}%`,
                  top: task.row * 56 + 8,
                  height: 40,
                  animation: `slide-up 0.4s ease-out ${i * 0.06}s forwards`,
                  opacity: 0,
                }}
              >
                <div className="h-5 w-5 rounded-md bg-current/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-[9px] font-bold">{task.assignee}</span>
                </div>
                <span className="text-[11px] font-medium truncate">{task.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
