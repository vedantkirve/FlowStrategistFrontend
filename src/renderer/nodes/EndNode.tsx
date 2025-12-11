import { Handle, Position } from "reactflow";

interface EndNodeProps {
  data: {
    label?: string;
  };
}

export function EndNode({ data }: EndNodeProps) {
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
        {/* Square-in-circle Icon - Centered */}
        <div className="mb-2" style={{ flexShrink: 0, display: "flex", justifyContent: "center", alignItems: "center" }}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ display: "block" }}
          >
            <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2" fill="none" />
            <rect x="8" y="8" width="8" height="8" fill="white" />
          </svg>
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
          {data.label || "End"}
        </div>
      </div>
      
      {/* Connection handles at cardinal points */}
      <Handle id="top" type="target" position={Position.Top} className="w-3 h-3 bg-transparent border-2 border-white hover:border-blue-400 transition-colors" style={{ borderRadius: "50%", zIndex: 20 }} />
      <Handle id="bottom" type="target" position={Position.Bottom} className="w-3 h-3 bg-transparent border-2 border-white hover:border-blue-400 transition-colors" style={{ borderRadius: "50%", zIndex: 20 }} />
      <Handle id="left" type="target" position={Position.Left} className="w-3 h-3 bg-transparent border-2 border-white hover:border-blue-400 transition-colors" style={{ borderRadius: "50%", zIndex: 20 }} />
      <Handle id="right" type="target" position={Position.Right} className="w-3 h-3 bg-transparent border-2 border-white hover:border-blue-400 transition-colors" style={{ borderRadius: "50%", zIndex: 20 }} />
    </div>
  );
}

