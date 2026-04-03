import { useState, useCallback } from "react";
import { MoreHorizontal, Plus, Link2, Clock, Edit, Check, GripVertical } from "lucide-react";

interface Task {
  id: string;
  title: string;
  assignee: string;
  deadline: string;
  priority: "high" | "medium" | "low";
  deps: number;
}

interface Column {
  id: string;
  title: string;
  color: string;
  tasks: Task[];
}

const initialColumns: Column[] = [
  {
    id: "todo", title: "To Do", color: "bg-muted-foreground", tasks: [
      { id: "t1", title: "Design landing page", assignee: "S", deadline: "Apr 5", priority: "medium", deps: 0 },
      { id: "t2", title: "Write API documentation", assignee: "E", deadline: "Apr 6", priority: "low", deps: 1 },
    ]
  },
  {
    id: "progress", title: "In Progress", color: "bg-accent", tasks: [
      { id: "t3", title: "User auth integration", assignee: "S", deadline: "Apr 3", priority: "high", deps: 0 },
      { id: "t4", title: "Dashboard components", assignee: "M", deadline: "Apr 4", priority: "high", deps: 2 },
    ]
  },
  {
    id: "blocked", title: "Blocked", color: "bg-destructive", tasks: [
      { id: "t5", title: "Payment module", assignee: "E", deadline: "Apr 4", priority: "high", deps: 1 },
    ]
  },
  {
    id: "done", title: "Done", color: "bg-success", tasks: [
      { id: "t6", title: "Database schema", assignee: "M", deadline: "Apr 1", priority: "medium", deps: 0 },
      { id: "t7", title: "CI/CD pipeline", assignee: "S", deadline: "Apr 2", priority: "low", deps: 0 },
    ]
  },
];

const priorityStyles: Record<string, string> = {
  high: "bg-destructive/20 text-destructive",
  medium: "bg-warning/20 text-warning",
  low: "bg-success/20 text-success",
};

export default function TasksPage() {
  const [columns, setColumns] = useState<Column[]>(initialColumns);
  const [dragItem, setDragItem] = useState<{ colId: string; taskId: string } | null>(null);
  const [dragOverCol, setDragOverCol] = useState<string | null>(null);

  const handleDragStart = useCallback((colId: string, taskId: string) => {
    setDragItem({ colId, taskId });
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent, colId: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDragOverCol(colId);
  }, []);

  const handleDragLeave = useCallback(() => {
    setDragOverCol(null);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent, targetColId: string) => {
    e.preventDefault();
    setDragOverCol(null);
    if (!dragItem || dragItem.colId === targetColId) {
      setDragItem(null);
      return;
    }

    setColumns(prev => {
      const next = prev.map(col => ({ ...col, tasks: [...col.tasks] }));
      const srcCol = next.find(c => c.id === dragItem.colId);
      const dstCol = next.find(c => c.id === targetColId);
      if (!srcCol || !dstCol) return prev;

      const taskIdx = srcCol.tasks.findIndex(t => t.id === dragItem.taskId);
      if (taskIdx === -1) return prev;

      const [task] = srcCol.tasks.splice(taskIdx, 1);
      dstCol.tasks.push(task);
      return next;
    });
    setDragItem(null);
  }, [dragItem]);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold text-foreground">Task Board</h1>
        <button className="flex items-center gap-1.5 text-sm font-medium bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-xl transition-colors">
          <Plus className="h-3.5 w-3.5" /> Add Task
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {columns.map((col, ci) => (
          <div
            key={col.id}
            className={`flex flex-col min-h-[200px] rounded-2xl p-2 transition-colors duration-200 ${
              dragOverCol === col.id ? "bg-primary/5 ring-2 ring-primary/20" : ""
            }`}
            onDragOver={(e) => handleDragOver(e, col.id)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, col.id)}
          >
            <div className="flex items-center gap-2 mb-3 px-2">
              <span className={`h-2.5 w-2.5 rounded-full ${col.color}`} />
              <h3 className="text-sm font-semibold text-foreground">{col.title}</h3>
              <span className="text-xs text-muted-foreground ml-auto">{col.tasks.length}</span>
            </div>

            <div className="space-y-3 flex-1">
              {col.tasks.map((task, ti) => (
                <div
                  key={task.id}
                  draggable
                  onDragStart={() => handleDragStart(col.id, task.id)}
                  onDragEnd={() => { setDragItem(null); setDragOverCol(null); }}
                  className={`glass rounded-2xl p-4 cursor-grab active:cursor-grabbing group transition-all duration-200 ${
                    dragItem?.taskId === task.id ? "opacity-40 scale-95" : "hover-lift"
                  }`}
                  style={{ animation: `slide-up 0.4s ease-out ${(ci * 0.1 + ti * 0.05)}s forwards`, opacity: 0 }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-2 flex-1 min-w-0">
                      <GripVertical className="h-4 w-4 text-muted-foreground/40 mt-0.5 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <h4 className="text-sm font-medium text-foreground leading-snug">{task.title}</h4>
                    </div>
                    <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-secondary rounded-lg">
                      <MoreHorizontal className="h-3.5 w-3.5 text-muted-foreground" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 mt-3">
                    <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-md ${priorityStyles[task.priority]}`}>
                      {task.priority}
                    </span>
                    {task.deps > 0 && (
                      <span className="flex items-center gap-0.5 text-[10px] text-muted-foreground">
                        <Link2 className="h-3 w-3" /> {task.deps}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/30">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>{task.deadline}</span>
                    </div>
                    <div className="h-6 w-6 rounded-md bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <span className="text-[10px] font-semibold text-primary-foreground">{task.assignee}</span>
                    </div>
                  </div>

                  <div className="flex gap-1.5 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="flex items-center gap-1 text-[10px] font-medium text-muted-foreground hover:text-foreground bg-secondary/50 rounded-lg px-2 py-1 transition-colors">
                      <Edit className="h-2.5 w-2.5" /> Edit
                    </button>
                    <button className="flex items-center gap-1 text-[10px] font-medium text-muted-foreground hover:text-success bg-secondary/50 rounded-lg px-2 py-1 transition-colors">
                      <Check className="h-2.5 w-2.5" /> Done
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
