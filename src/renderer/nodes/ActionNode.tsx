import { Handle, Position } from "reactflow";
import { ShoppingCart } from "lucide-react";

interface ActionNodeProps {
  data: {
    label?: string;
  };
}

export function ActionNode({ data }: ActionNodeProps) {
  const label = data.label || "Buy Call • ATM • 1 lot";

  return (
    <div
      className="relative flex items-center"
      style={{
        width: "230px",
        height: "64px",
        borderRadius: "12px",
        backgroundColor: "#D6E6FF",      // Light soft blue (matches screenshot)
        border: "2px solid #4A8BFF",     // Slightly darker border
        boxShadow:
          "0px 4px 12px rgba(0,0,0,0.22)", // Same soft glowing shadow as screenshot
        padding: "0 14px",
        display: "flex",
        alignItems: "center",
        gap: "12px",
      }}
    >
      {/* Icon container */}
      <div
        style={{
          width: "34px",
          height: "34px",
          borderRadius: "8px",
          backgroundColor: "rgba(74,139,255,0.18)", // subtle light-blue block behind icon
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ShoppingCart size={17} color="#2563eb" />
      </div>

      {/* Label text */}
      <div
        style={{
          fontWeight: 600,
          fontSize: "14px",
          color: "#1e3a8a", // deep blue text
          lineHeight: 1.2,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </div>

      {/* Handles – identical to screenshot */}
      <Handle
        id="top"
        type="target"
        position={Position.Top}
        style={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: "#ffffff",
          border: "2px solid #6b7280",
          top: "-7px",
          left: "50%",
          transform: "translateX(-50%)",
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
          border: "2px solid #6b7280",
          bottom: "-7px",
          left: "50%",
          transform: "translateX(-50%)",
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
          border: "2px solid #6b7280",
          left: "-7px",
          top: "50%",
          transform: "translateY(-50%)",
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
          border: "2px solid #6b7280",
          right: "-7px",
          top: "50%",
          transform: "translateY(-50%)",
        }}
      />
    </div>
  );
}
