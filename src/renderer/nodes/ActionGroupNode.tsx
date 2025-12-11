import { Handle, Position } from "reactflow";
import { Target } from "lucide-react";

interface ActionGroupNodeProps {
  data: {
    label?: string;
  };
}

export function ActionGroupNode({ data }: ActionGroupNodeProps) {
  const label = data.label || "Target: 50% • SL: 10%";

  return (
    <div
      className="relative"
      style={{
        width: "240px",                 // adjust if you want wider/narrower
        height: "62px",                 // matches the short rounded rect
        borderRadius: 12,               // soft rounded corners
        backgroundColor: "#FFF6E6",     // pale cream background
        border: "3px solid #EA580C",    // orange outline (matches screenshot)
        boxShadow: "0 8px 18px rgba(0,0,0,0.18)",
        display: "flex",
        alignItems: "center",
        padding: "0 16px",
        gap: 12,
        boxSizing: "border-box",
      }}
    >
      {/* Icon container (left) */}
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: 8,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(234,88,12,0.08)", // subtle orange wash behind icon
          flexShrink: 0,
        }}
      >
        <Target size={18} color="#EA580C" />
      </div>

      {/* Label */}
      <div
        style={{
          fontWeight: 700,
          fontSize: 14,
          color: "#C2410C", // slightly darker orange for text contrast
          lineHeight: 1.2,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {label}
      </div>

      {/* Handles: small white discs with darker border, positioned just outside edges */}
      <Handle
        id="top"
        type="target"
        position={Position.Top}
        style={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: "#ffffff",
          border: "2px solid #475569",
          top: "-8px",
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
          border: "2px solid #475569",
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
          border: "2px solid #475569",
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
          border: "2px solid #475569",
          right: "-8px",
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 10,
        }}
      />
    </div>
  );
}
