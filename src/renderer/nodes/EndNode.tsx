import { Handle, Position } from "reactflow";

export function EndNode({ data }: { data: { label?: string } }) {
  return (
    <div
      className="relative"
      style={{
        width: "130px",
        height: "130px",
        borderRadius: "50%",
        backgroundColor: "#1F2A3A",
        border: "3px solid #233346",
        boxShadow: "0 6px 18px rgba(0,0,0,0.45)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#ffffff",
      }}
    >
      {/* Stop Icon + Label */}
      <div style={{ textAlign: "center", lineHeight: 1.3 }}>
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          style={{ marginBottom: "6px" }}
        >
          <circle cx="12" cy="12" r="9" />
          <rect x="9" y="9" width="6" height="6" fill="#ffffff" stroke="none" />
        </svg>

        <div style={{ fontSize: "14px", fontWeight: 600 }}>
          {data.label || "Complete"}
        </div>
      </div>

      {/* Handles */}
      <Handle
        id="top"
        type="target"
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
        type="target"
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
        type="target"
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
        type="target"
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
