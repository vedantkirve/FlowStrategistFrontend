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
      className="flex items-center justify-center relative rounded-lg"
      style={{
        width: "200px",
        height: "100px",
        backgroundColor: "#9ca3af", // Light grey background
        border: "3px solid #6b7280", // Darker grey border
        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
        color: "#ffffff",
      }}
    >
      {/* Clock icon on the left */}
      <div className="absolute left-3 flex items-center justify-center">
        <Clock size={20} color="#ffffff" />
      </div>

      {/* Label text - centered with left padding for icon */}
      <div
        className="font-bold text-center text-white break-words"
        style={{
          fontSize: "14px",
          width: "100%",
          padding: "0 12px 0 40px", // Left padding for icon
          wordWrap: "break-word",
          overflowWrap: "break-word",
          lineHeight: "1.4",
        }}
      >
        {label}
      </div>

      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 bg-white border-2 border-gray-600 hover:border-blue-500 transition-colors"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 bg-white border-2 border-gray-600 hover:border-blue-500 transition-colors"
      />
    </div>
  );
}

