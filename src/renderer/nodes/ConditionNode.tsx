import { Handle, Position } from "reactflow";

interface ConditionNodeProps {
  data: {
    label?: string;
    condition?: { indicator?: string; operator?: string; value?: number | string };
  };
}

export function ConditionNode({ data }: ConditionNodeProps) {
  const condition = data.condition;
  const displayText = condition?.indicator
    ? `${condition.indicator} ${condition.operator || ""} ${condition.value || ""}`.trim()
    : data.label || "RSI < 30";
  const subText = "(Condition)";

  return (
    <div
      className="relative"
      style={{
        // Outer bounding box for React Flow node (controls handle locations)
        width: "150px",   // adjust overall node size
        height: "150px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "auto",
      }}
    >
      {/* Rotated square -> produces a true diamond with correct border */}
      <div
        style={{
          width: "102px",               // size of the rotated square
          height: "102px",
          transform: "rotate(45deg)",   // rotate to form diamond
          background: "#D1FADF",        // fill color (light mint)
          border: "4px solid #10B981",  // bright green outline
          boxShadow: "0 6px 14px rgba(0,0,0,0.18)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Content container rotated back so text/icon are upright */}
        <div
          style={{
            transform: "rotate(-45deg)", // counter-rotate content
            width: "100%",               // use full rotated-square interior
            textAlign: "center",
            pointerEvents: "none",       // don't block handle drag
            padding: "12px 8px",
            boxSizing: "border-box",
          }}
        >
          {/* Top bar-chart icon */}
          <div
            style={{
              display: "flex",
              alignItems: "end",
              justifyContent: "center",
              gap: "6px",
              marginBottom: "8px",
            }}
          >
            <div style={{ width: 4, height: 10, borderRadius: 2, background: "#059669" }} />
            <div style={{ width: 4, height: 14, borderRadius: 2, background: "#059669" }} />
            <div style={{ width: 4, height: 18, borderRadius: 2, background: "#059669" }} />
          </div>

          {/* Main text */}
          <div
            style={{
              fontWeight: 700,
              color: "#065f46",
              fontSize: "13px",
              lineHeight: 1.2,
              whiteSpace: "pre-wrap",
              wordWrap: "break-word",
              maxWidth: "86px",
              margin: "0 auto",
            }}
          >
            {displayText}
          </div>

          {/* Subtext */}
          <div
            style={{
              marginTop: 6,
              fontSize: "11px",
              fontWeight: 600,
              color: "#065f46",
              opacity: 0.9,
            }}
          >
            {subText}
          </div>
        </div>
      </div>

      {/* Handles — placed relative to the node bounding box (outside the diamond) */}
      <Handle
        id="top"
        type="target"
        position={Position.Top}
        style={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: "#ffffff",
          border: "2px solid #374151",
          top: "-8px",                // pull outside the bounding box
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10,
        }}
      />
      <Handle
        id="bottom"
        type="source"
        position={Position.Bottom}
        style={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: "#ffffff",
          border: "2px solid #374151",
          bottom: "-8px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10,
        }}
      />
      <Handle
        id="left"
        type="source"
        position={Position.Left}
        style={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: "#ffffff",
          border: "2px solid #374151",
          left: "-8px",
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 10,
        }}
      />
      <Handle
        id="right"
        type="source"
        position={Position.Right}
        style={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: "#ffffff",
          border: "2px solid #374151",
          right: "-8px",
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 10,
        }}
      />
    </div>
  );
}
