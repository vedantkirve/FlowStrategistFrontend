import { Handle, Position } from "reactflow";

interface ParallelNodeProps {
  data: {
    label?: string;
    legs?: Array<{
      action: "buy" | "sell";
      type: "call" | "put";
      strike: string;
    }>;
  };
}

export function ParallelNode({ data }: ParallelNodeProps) {
  const label = data.label || "Parallel";
  
  return (
    <div
      className="flex items-center justify-center relative rounded-lg"
      style={{
        width: "200px",
        height: "100px",
        backgroundColor: "#fbbf24", // Yellow/amber background
        border: "3px solid #f59e0b", // Darker amber border
        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
        color: "#ffffff",
      }}
    >
      <div 
        className="font-bold text-center text-white break-words"
        style={{
          fontSize: "13px",
          width: "100%",
          padding: "0 12px",
          wordWrap: "break-word",
          overflowWrap: "break-word",
          lineHeight: "1.4",
        }}
      >
        {label}
      </div>
      <Handle id="top" type="target" position={Position.Top} className="w-3 h-3 bg-white border-2 border-gray-600 hover:border-blue-500 transition-colors" />
      <Handle id="bottom" type="source" position={Position.Bottom} className="w-3 h-3 bg-white border-2 border-gray-600 hover:border-blue-500 transition-colors" />
      <Handle id="left" type="source" position={Position.Left} className="w-3 h-3 bg-white border-2 border-gray-600 hover:border-blue-500 transition-colors" />
      <Handle id="right" type="source" position={Position.Right} className="w-3 h-3 bg-white border-2 border-gray-600 hover:border-blue-500 transition-colors" />
    </div>
  );
}

