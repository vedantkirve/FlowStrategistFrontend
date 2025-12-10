import { StrategyInput } from "./StrategyInput";
import { FlowchartViewer } from "./FlowchartViewer";

export function Layout() {
  console.log("[Layout] Component rendered");
  console.log("[Layout] File: frontend/src/components/Layout.tsx");
  
  return (
    <div 
      className="flex bg-white" 
      style={{ 
        height: "100vh", 
        width: "100vw", 
        background: "white",
        display: "flex",
        flexDirection: "row",
        overflow: "hidden"
      }}
    >
      {/* Left Panel - Input */}
      <div 
        className="border-r border-gray-300 overflow-hidden" 
        style={{ 
          width: "30%", 
          height: "100vh", 
          background: "white",
          flexShrink: 0
        }}
      >
        <StrategyInput />
      </div>

      {/* Right Panel - Flowchart */}
      <div 
        className="overflow-hidden bg-white" 
        style={{ 
          width: "70%", 
          height: "100vh", 
          position: "relative", 
          background: "white",
          flex: "1 1 auto",
          minWidth: 0,
          minHeight: 0
        }}
      >
        <FlowchartViewer />
      </div>
    </div>
  );
}

