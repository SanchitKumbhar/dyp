import { useState, useCallback, useRef } from "react";
import { CheckCircle2, AlertCircle, Circle, ZoomIn, ZoomOut, Maximize2, Move } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

interface WorkflowNode {
  id: string;
  label: string;
  status: "done" | "active" | "blocked" | "pending";
  x: number;
  y: number;
}

interface Edge {
  from: string;
  to: string;
}

const initialNodes: WorkflowNode[] = [
  { id: "db", label: "Database Schema", status: "done", x: 0, y: 1 },
  { id: "auth", label: "Auth API", status: "done", x: 1, y: 0 },
  { id: "backend", label: "Backend Logic", status: "active", x: 1, y: 2 },
  { id: "frontend", label: "Frontend UI", status: "active", x: 2, y: 0 },
  { id: "payment", label: "Payment Module", status: "blocked", x: 2, y: 2 },
  { id: "integration", label: "Integration", status: "pending", x: 3, y: 1 },
  { id: "testing", label: "Testing", status: "pending", x: 4, y: 1 },
  { id: "deploy", label: "Deploy", status: "pending", x: 5, y: 1 },
];

const edges: Edge[] = [
  { from: "db", to: "auth" },
  { from: "db", to: "backend" },
  { from: "auth", to: "frontend" },
  { from: "backend", to: "payment" },
  { from: "frontend", to: "integration" },
  { from: "payment", to: "integration" },
  { from: "integration", to: "testing" },
  { from: "testing", to: "deploy" },
];

const statusConfig = {
  done: { icon: CheckCircle2, color: "text-success", bg: "bg-success/15 border-success/30", line: "bg-success/50" },
  active: { icon: Circle, color: "text-accent", bg: "bg-accent/15 border-accent/30 animate-pulse-glow", line: "bg-accent/50" },
  blocked: { icon: AlertCircle, color: "text-destructive", bg: "bg-destructive/15 border-destructive/30", line: "bg-destructive/50" },
  pending: { icon: Circle, color: "text-muted-foreground", bg: "bg-secondary border-border/50", line: "bg-muted-foreground/30" },
};

const SCALE_X = 140;
const SCALE_Y = 120;
const NODE_W = 120;
const OFFSET = 20;
const MIN_ZOOM = 0.3;
const MAX_ZOOM = 2;

export default function WorkflowPage() {
  const [nodes, setNodes] = useState<WorkflowNode[]>(initialNodes);
  const [dragging, setDragging] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const dragOffset = useRef({ x: 0, y: 0 });
  const panStart = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  const nodeMap = Object.fromEntries(nodes.map(n => [n.id, n]));

  const getNodePos = (node: WorkflowNode) => ({
    px: node.x * SCALE_X + OFFSET,
    py: node.y * SCALE_Y + OFFSET,
  });

  const handlePointerDown = useCallback((e: React.PointerEvent, nodeId: string) => {
    e.preventDefault();
    e.stopPropagation();
    const node = nodes.find(n => n.id === nodeId);
    if (!node || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const { px, py } = getNodePos(node);
    dragOffset.current = {
      x: (e.clientX - rect.left) / zoom - px,
      y: (e.clientY - rect.top) / zoom - py,
    };
    setDragging(nodeId);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, [nodes, zoom]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (dragging && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const rawX = (e.clientX - rect.left) / zoom - dragOffset.current.x;
      const rawY = (e.clientY - rect.top) / zoom - dragOffset.current.y;

      setNodes(prev => prev.map(n =>
        n.id === dragging
          ? { ...n, x: (rawX - OFFSET) / SCALE_X, y: (rawY - OFFSET) / SCALE_Y }
          : n
      ));
      return;
    }

    if (isPanning) {
      const dx = e.clientX - panStart.current.x;
      const dy = e.clientY - panStart.current.y;
      setPan({ x: panStart.current.panX + dx, y: panStart.current.panY + dy });
    }
  }, [dragging, isPanning, zoom]);

  const handlePointerUp = useCallback(() => {
    setDragging(null);
    setIsPanning(false);
  }, []);

  const handleCanvasPointerDown = useCallback((e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("[data-node]")) return;
    setIsPanning(true);
    panStart.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, [pan]);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.08 : 0.08;
    setZoom(z => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, z + delta)));
  }, []);

  const handleZoomIn = () => setZoom(z => Math.min(MAX_ZOOM, z + 0.15));
  const handleZoomOut = () => setZoom(z => Math.max(MIN_ZOOM, z - 0.15));
  const handleFitView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const containerWidth = Math.max(800, ...nodes.map(n => n.x * SCALE_X + OFFSET + NODE_W + 40));
  const containerHeight = Math.max(360, ...nodes.map(n => n.y * SCALE_Y + OFFSET + 100));

  return (
    <div>
      <div className="mb-6 flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-xl font-semibold text-foreground">Workflow Graph</h1>
          <p className="text-sm text-muted-foreground mt-1">Drag nodes to rearrange • Scroll to zoom • Drag canvas to pan</p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" className="h-8 w-8 rounded-xl border-border/50" onClick={handleZoomOut}>
            <ZoomOut className="h-4 w-4" />
          </Button>
          <div className="w-24">
            <Slider
              value={[zoom]}
              min={MIN_ZOOM}
              max={MAX_ZOOM}
              step={0.05}
              onValueChange={([v]) => setZoom(v)}
            />
          </div>
          <Button variant="outline" size="icon" className="h-8 w-8 rounded-xl border-border/50" onClick={handleZoomIn}>
            <ZoomIn className="h-4 w-4" />
          </Button>
          <span className="text-xs text-muted-foreground w-12 text-center tabular-nums">{Math.round(zoom * 100)}%</span>
          <Button variant="outline" size="icon" className="h-8 w-8 rounded-xl border-border/50" onClick={handleFitView}>
            <Maximize2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 mb-6">
        {Object.entries(statusConfig).map(([key, val]) => (
          <div key={key} className="flex items-center gap-1.5 text-xs">
            <val.icon className={`h-3.5 w-3.5 ${val.color}`} />
            <span className="text-muted-foreground capitalize">{key}</span>
          </div>
        ))}
        <div className="flex items-center gap-1.5 text-xs ml-auto">
          <Move className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-muted-foreground">Click & drag canvas to pan</span>
        </div>
      </div>

      <div
        ref={viewportRef}
        className="glass rounded-2xl overflow-hidden"
        style={{ cursor: isPanning ? "grabbing" : "grab" }}
        onWheel={handleWheel}
      >
        <div
          ref={containerRef}
          className="relative select-none origin-top-left"
          style={{
            width: containerWidth,
            height: containerHeight,
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transition: isPanning || dragging ? "none" : "transform 0.2s ease-out",
          }}
          onPointerDown={handleCanvasPointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
        >
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
            {edges.map((edge, i) => {
              const from = nodeMap[edge.from];
              const to = nodeMap[edge.to];
              if (!from || !to) return null;
              const { px: fx, py: fy } = getNodePos(from);
              const { px: tx, py: ty } = getNodePos(to);
              const x1 = fx + NODE_W / 2;
              const y1 = fy + 30;
              const x2 = tx + NODE_W / 2;
              const y2 = ty + 30;
              const midX = (x1 + x2) / 2;
              return (
                <path
                  key={i}
                  d={`M ${x1 + 40} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2 - 40} ${y2}`}
                  fill="none"
                  stroke={from.status === "done" ? "hsl(142 72% 50% / 0.4)" :
                          from.status === "blocked" ? "hsl(0 72% 56% / 0.4)" :
                          "hsl(230 20% 30%)"}
                  strokeWidth="2"
                  strokeDasharray={from.status === "pending" ? "6 4" : "none"}
                  className="transition-all duration-150"
                >
                  {from.status === "active" && (
                    <animate attributeName="stroke-dashoffset" from="20" to="0" dur="1s" repeatCount="indefinite" />
                  )}
                </path>
              );
            })}
          </svg>

          {nodes.map((node, i) => {
            const config = statusConfig[node.status];
            const Icon = config.icon;
            const { px, py } = getNodePos(node);
            const isDragging = dragging === node.id;
            return (
              <div
                key={node.id}
                data-node
                onPointerDown={(e) => handlePointerDown(e, node.id)}
                className={`absolute rounded-2xl border px-4 py-3 ${config.bg} transition-shadow duration-150 ${
                  isDragging ? "cursor-grabbing shadow-2xl scale-105 z-20" : "cursor-grab hover-lift z-10"
                }`}
                style={{
                  left: px,
                  top: py,
                  width: NODE_W,
                  zIndex: isDragging ? 20 : 1,
                  animation: !dragging ? `slide-up 0.4s ease-out ${i * 0.08}s forwards` : undefined,
                  opacity: dragging ? 1 : undefined,
                  touchAction: "none",
                }}
              >
                <Icon className={`h-4 w-4 ${config.color} mb-1.5`} />
                <span className="text-xs font-medium text-foreground leading-tight block">{node.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
