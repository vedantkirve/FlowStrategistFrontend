import { Handle, Position } from "reactflow";

interface ConditionNodeProps {
  data: {
    label?: string;
    condition?: {
      type: string;
      indicator?: string;
      operator?: string;
      value: number | string;
      unit?: string;
    };
  };
}

export function ConditionNode({ data }: ConditionNodeProps) {
  // Build the condition text from data
  const conditionText = data.label || "Condition";
  
  // Extract condition details for better formatting
  const condition = data.condition;
  let displayText = conditionText;
  let subText = "";
  
  if (condition) {
    if (condition.indicator) {
      displayText = `${condition.indicator} ${condition.operator || ""} ${condition.value || ""}`.trim();
    } else if (condition.type) {
      displayText = conditionText;
    }
    subText = "(Condition)";
  }

  return (
    <div
      className="flex items-center justify-center relative"
      style={{
        width: "200px",
        height: "100px",
        clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
        backgroundColor: "#86efac", // Light green
        border: "3px solid #22c55e", // Darker green border
        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
      }}
    >
      {/* Bar chart icon at the top */}
      <div className="absolute top-2 left-1/2 transform -translate-x-1/2 flex items-end justify-center gap-0.5 z-10">
        <div className="w-1.5 bg-white rounded-sm opacity-90" style={{ height: "8px" }}></div>
        <div className="w-1.5 bg-white rounded-sm opacity-90" style={{ height: "12px" }}></div>
        <div className="w-1.5 bg-white rounded-sm opacity-90" style={{ height: "16px" }}></div>
      </div>
      
      {/* Main condition text - perfectly centered within diamond */}
      <div 
        className="absolute inset-0 flex flex-col items-center justify-center text-center"
        style={{
          padding: "28px 16px 16px 16px", // Top padding for icon, side padding for text
        }}
      >
        <div 
          className="font-bold break-words"
          style={{ 
            color: "#14532d",
            fontSize: "14px",
            lineHeight: "1.3",
            maxWidth: "100%",
            wordWrap: "break-word",
            overflowWrap: "break-word",
            textAlign: "center",
          }}
        >
          {displayText}
        </div>
        {subText && (
          <div 
            className="text-xs mt-1.5 font-semibold"
            style={{ 
              color: "#166534", 
              opacity: 0.9,
            }}
          >
            {subText}
          </div>
        )}
      </div>
      
      {/* Connection handles on all 4 sides */}
      <Handle id="top" type="target" position={Position.Top} className="w-3 h-3 bg-white border-2 border-gray-600 hover:border-blue-500 transition-colors" />
      <Handle id="bottom" type="source" position={Position.Bottom} className="w-3 h-3 bg-white border-2 border-gray-600 hover:border-blue-500 transition-colors" />
      <Handle id="left" type="source" position={Position.Left} className="w-3 h-3 bg-white border-2 border-gray-600 hover:border-blue-500 transition-colors" />
      <Handle id="right" type="source" position={Position.Right} className="w-3 h-3 bg-white border-2 border-gray-600 hover:border-blue-500 transition-colors" />
    </div>
  );
}

