import { Handle, Position } from "reactflow";
import { Target } from "lucide-react";

interface ActionGroupNodeProps {
  data: {
    label?: string;
    actions?: Array<{
      type: string;
      value?: number;
      unit?: string;
    }>;
  };
}

export function ActionGroupNode({ data }: ActionGroupNodeProps) {
  const label = data.label || "Action Group";

  return (
    <div
      className="flex items-center justify-center relative rounded-lg"
      style={{
        width: "200px",
        height: "100px",
        backgroundColor: "#f97316", // Orange background
        border: "3px solid #ea580c", // Darker orange border
        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
        color: "#ffffff",
      }}
    >
      {/* Target icon on the left */}
      <div className="absolute left-3 flex items-center justify-center">
        <Target size={20} color="#ffffff" />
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
        id="top"
        type="target"
        position={Position.Top}
        className="w-3 h-3 bg-white border-2 border-gray-600 hover:border-blue-500 transition-colors"
      />
      <Handle
        id="bottom"
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 bg-white border-2 border-gray-600 hover:border-blue-500 transition-colors"
      />
      <Handle
        id="left"
        type="source"
        position={Position.Left}
        className="w-3 h-3 bg-white border-2 border-gray-600 hover:border-blue-500 transition-colors"
      />
      <Handle
        id="right"
        type="source"
        position={Position.Right}
        className="w-3 h-3 bg-white border-2 border-gray-600 hover:border-blue-500 transition-colors"
      />
    </div>
  );
}
