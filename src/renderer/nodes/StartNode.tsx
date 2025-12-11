import { Handle, Position } from "reactflow";
import { Sun } from "lucide-react";

interface StartNodeProps {
  data: {
    label?: string;
  };
}

export function StartNode({ data }: StartNodeProps) {
  // Circle diameter: 120px
  // Square that fits inside: diagonal = diameter, so side = diameter / √2 ≈ 85px
  const squareSize = 85;
  
  return (
    <div
      className="flex items-center justify-center relative"
      style={{
        width: "120px",
        height: "120px",
        borderRadius: "50%",
        backgroundColor: "#363946", // Dark gray-blue background
        border: "2px solid #4a5568", // Subtle lighter border
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2)",
        color: "#ffffff",
        overflow: "hidden", // Ensure content stays within circle
      }}
    >
      {/* Square container inside circle - perfectly centered */}
      <div 
        className="flex flex-col items-center justify-center"
        style={{
          width: `${squareSize}px`,
          height: `${squareSize}px`,
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 10,
        }}
      >
        {/* Sun Icon - Centered at top */}
        <div className="mb-2" style={{ flexShrink: 0, display: "flex", justifyContent: "center", alignItems: "center" }}>
          <Sun size={20} color="#ffffff" />
        </div>
        
        {/* Text Label - Centered */}
        <div 
          className="font-bold text-center break-words"
          style={{
            fontSize: "13px",
            color: "#ffffff",
            wordWrap: "break-word",
            overflowWrap: "break-word",
            textShadow: "0 1px 2px rgba(0, 0, 0, 0.5)",
            lineHeight: "1.2",
            width: "100%",
            textAlign: "center",
          }}
        >
          {data.label || "Start"}
        </div>
      </div>
      
      {/* Connection handles at cardinal points */}
      <Handle id="top" type="source" position={Position.Top} className="w-3 h-3 bg-transparent border-2 border-white hover:border-blue-400 transition-colors" style={{ borderRadius: "50%", zIndex: 20 }} />
      <Handle id="bottom" type="source" position={Position.Bottom} className="w-3 h-3 bg-transparent border-2 border-white hover:border-blue-400 transition-colors" style={{ borderRadius: "50%", zIndex: 20 }} />
      <Handle id="left" type="source" position={Position.Left} className="w-3 h-3 bg-transparent border-2 border-white hover:border-blue-400 transition-colors" style={{ borderRadius: "50%", zIndex: 20 }} />
      <Handle id="right" type="source" position={Position.Right} className="w-3 h-3 bg-transparent border-2 border-white hover:border-blue-400 transition-colors" style={{ borderRadius: "50%", zIndex: 20 }} />
    </div>
  );
}

