import { FlowchartRenderer } from "../renderer/FlowchartRenderer";
import { useStrategyStore } from "../store/useStrategyStore";

export function FlowchartViewer() {
  const reactFlowNodes = useStrategyStore((state) => state.reactFlowNodes);
  const reactFlowEdges = useStrategyStore((state) => state.reactFlowEdges);
  const error = useStrategyStore((state) => state.error);

  console.log("[FlowchartViewer] Component rendered");
  console.log("[FlowchartViewer] File: frontend/src/components/FlowchartViewer.tsx");
  console.log("[FlowchartViewer] nodes:", reactFlowNodes);
  console.log("[FlowchartViewer] edges:", reactFlowEdges);
  console.log("[FlowchartViewer] error:", error);

  return (
    <div
      className="bg-white"
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minHeight: "100%",
        minWidth: "100%",
        background: "white",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <FlowchartRenderer nodes={reactFlowNodes} edges={reactFlowEdges} />
      {error && reactFlowNodes === null && (
        <div className="absolute top-4 left-4 right-4 p-3 bg-red-50 border border-red-300 rounded-md z-50">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}
    </div>
  );
}

