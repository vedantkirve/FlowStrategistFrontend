import { Handle, Position } from "reactflow";
import { Sun } from "lucide-react";

export function StartNode({ data }: { data: { label?: string } }) {
  return (
    <div
      className="relative"
      style={{
        width: "130px",
        height: "130px",
        borderRadius: "50%",
        backgroundColor: "#1F2A3A",            // deep navy like screenshot
        border: "3px solid #233346",           // slightly lighter outline
        boxShadow: "0 6px 18px rgba(0,0,0,0.45)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#ffffff",
      }}
    >
      {/* Icon + label */}
      <div style={{ textAlign: "center", lineHeight: 1.3 }}>
        <Sun size={28} color="#ffffff" style={{ marginBottom: "6px" }} />
        <div style={{ fontSize: "14px", fontWeight: 600 }}>
          {data.label || "9:15 AM"}
        </div>
      </div>

      {/* Handles - white circles around the perimeter */}
      <Handle
        id="top"
        type="source"
        position={Position.Top}
        style={{
          width: 12,
          height: 12,
          background: "#ffffff",
          borderRadius: "50%",
          border: "2px solid #1F2A3A",
          top: "-8px",
        }}
      />

      <Handle
        id="bottom"
        type="source"
        position={Position.Bottom}
        style={{
          width: 12,
          height: 12,
          background: "#ffffff",
          borderRadius: "50%",
          border: "2px solid #1F2A3A",
          bottom: "-8px",
        }}
      />

      <Handle
        id="left"
        type="source"
        position={Position.Left}
        style={{
          width: 12,
          height: 12,
          background: "#ffffff",
          borderRadius: "50%",
          border: "2px solid #1F2A3A",
          left: "-8px",
        }}
      />

      <Handle
        id="right"
        type="source"
        position={Position.Right}
        style={{
          width: 12,
          height: 12,
          background: "#ffffff",
          borderRadius: "50%",
          border: "2px solid #1F2A3A",
          right: "-8px",
        }}
      />
    </div>
  );
}
