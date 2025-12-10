import { BaseEdge, getBezierPath, EdgeLabelRenderer } from "reactflow";
import type { EdgeProps } from "reactflow";

interface StrategyEdgeProps extends EdgeProps {
  data?: {
    logic?: "AND" | "OR" | null;
    label?: string;
    isRecheck?: boolean;
    isNo?: boolean;
  };
  label?: string;
}

export function StrategyEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style,
  markerEnd,
  data,
  label,
}: StrategyEdgeProps) {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const logic = data?.logic;
  // Prioritize data.label over label prop for consistency
  const edgeLabel = data?.label || label || "";
  const isRecheck = data?.isRecheck || false;
  const isNo = data?.isNo || false;
  
  // Comprehensive logging for ALL labeled edges
  if (edgeLabel || isNo || isRecheck || logic) {
    console.log(`\n[StrategyEdge] ========== RENDERING EDGE ==========`);
    console.log(`  Edge ID: ${id}`);
    console.log(`  label prop: "${label}"`);
    console.log(`  data.label: "${data?.label}"`);
    console.log(`  data.isNo: ${data?.isNo}`);
    console.log(`  data.isRecheck: ${data?.isRecheck}`);
    console.log(`  data.logic: ${data?.logic}`);
    console.log(`  Final edgeLabel: "${edgeLabel}"`);
    console.log(`  Final isNo: ${isNo}`);
    console.log(`  Final isRecheck: ${isRecheck}`);
    console.log(`  Final logic: ${logic}`);
    console.log(`  Style (from props):`, style);
    console.log(`[StrategyEdge] =====================================\n`);
  }

  // Determine edge style - use provided style from transformer, but allow override
  const edgeStyle = {
    strokeWidth: 2,
    ...style, // Use style from transformer (already has correct colors)
  };
  
  // Only add dasharray for RECHECK edges
  if (isRecheck && !edgeStyle.strokeDasharray) {
    edgeStyle.strokeDasharray = "5,5";
  }

  // Determine if we should show a label
  const shouldShowLabel = Boolean(logic || edgeLabel);
  // For NO edges, always try to show the label even if edgeLabel is empty (fallback to "NO")
  const displayLabel = edgeLabel || (isNo ? "NO" : "");

  return (
    <>
      <BaseEdge id={id} path={edgePath} markerEnd={markerEnd} style={edgeStyle} />
      {(logic || displayLabel) && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: "absolute",
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              fontSize: 12,
              pointerEvents: "all",
            }}
            className="nodrag nopan"
          >
            {logic && (
              <div
                style={{
                  background: logic === "AND" ? "#3b82f6" : "#f97316",
                  color: "#ffffff",
                  padding: "4px 12px",
                  borderRadius: "12px",
                  border: "2px solid #ffffff",
                  fontWeight: "700",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.3)",
                }}
              >
                {logic}
              </div>
            )}
            {displayLabel && !logic && (
              <div
                style={{
                  background: isRecheck ? "#9ca3af" : isNo ? "#6b7280" : "rgba(0,0,0,0.7)",
                  color: "#ffffff",
                  padding: "4px 12px",
                  borderRadius: "12px",
                  fontWeight: "700",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.3)",
                  whiteSpace: "nowrap", // Prevent text wrapping
                  zIndex: 1000, // Ensure label is above other elements
                }}
              >
                {displayLabel}
              </div>
            )}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
}

