import { Handle, Position } from "reactflow";
import { Clock } from "lucide-react";

interface MonitorNodeProps {
  data: {
    label?: string;
    monitor?: {
      type: string;
      value?: number | string;
    };
  };
}

export function MonitorNode({ data }: MonitorNodeProps) {
  const label = data.label || "Monitor";

  return (
    <div
      className="relative flex items-center justify-center select-none"
      style={{
        width: "220px",            // adjust to taste
        height: "60px",            // pill height similar to screenshot
        borderRadius: 9999,        // pill
        backgroundColor: "#ffffff",// white pill (matches screenshot)
        border: "2px solid #E5E7EB", // subtle light border
        boxShadow:
          "0 6px 10px -6px rgba(0,0,0,0.35), 0 1px 0 rgba(0,0,0,0.02)",
        padding: "0 14px",
        gap: "8px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        className="flex items-center font-medium"
        style={{
          fontSize: "13px",
          color: "#374151", // dark-gray text
          lineHeight: 1,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
          width: "100%",
          justifyContent: "center",
        }}
      >
        <Clock size={16} color="#6b7280" className="mr-2" />
        <span style={{ display: "inline-block", transform: "translateY(-1px)", marginLeft: "8px" , fontSize: "14px"}}>
          {label}
        </span>
      </div>

      {/* Top handle (outside the pill) */}
      <Handle
        id="top"
        type="target"
        position={Position.Top}
        style={{
          width: 10,
          height: 10,
          borderRadius: 9999,
          background: "#ffffff",
          border: "2px solid #6b7280",
          boxShadow: "0 1px 0 rgba(0,0,0,0.05)",
          top: -6,                // pull it outside the pill
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10,
        }}
      />

      {/* Bottom handle */}
      <Handle
        id="bottom"
        type="source"
        position={Position.Bottom}
        style={{
          width: 10,
          height: 10,
          borderRadius: 9999,
          background: "#ffffff",
          border: "2px solid #6b7280",
          bottom: -6,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10,
        }}
      />

      {/* Left handle */}
      <Handle
        id="left"
        type="source"
        position={Position.Left}
        style={{
          width: 10,
          height: 10,
          borderRadius: 9999,
          background: "#ffffff",
          border: "2px solid #6b7280",
          left: -6,
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 10,
        }}
      />

      {/* Right handle */}
      <Handle
        id="right"
        type="source"
        position={Position.Right}
        style={{
          width: 10,
          height: 10,
          borderRadius: 9999,
          background: "#ffffff",
          border: "2px solid #6b7280",
          right: -6,
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 10,
        }}
      />
    </div>
  );
}
