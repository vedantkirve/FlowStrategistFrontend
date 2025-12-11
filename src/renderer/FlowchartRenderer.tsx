import { useEffect, useCallback } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  ReactFlowProvider,
  useNodesState,
  useEdgesState,
  useReactFlow,
} from "reactflow";
import "reactflow/dist/style.css";
import type { Node, Edge } from "reactflow";
import { nodeTypes } from "./nodes/CustomNodes";
import { edgeTypes } from "./edges/CustomEdges";

interface FlowchartRendererProps {
  nodes: Node[] | null;
  edges: Edge[] | null;
}

function FlowchartRendererInner({ nodes: initialNodes, edges: initialEdges }: FlowchartRendererProps) {
  // Use React Flow's state hooks (REQUIRED for React Flow to work!)
  // MUST be called unconditionally - before any early returns
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes || []);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges || []);
  const { fitView } = useReactFlow();

  // onInit callback - MUST be defined before any conditional returns
  const onInit = useCallback(() => {
    console.log("[FlowchartRenderer] ReactFlow initialized");
    setTimeout(() => {
      fitView({ padding: 0.2, duration: 400 });
    }, 100);
  }, [fitView]);

  // Update nodes and edges when props change
  useEffect(() => {
    console.log("[FlowchartRenderer] Props changed - initialNodes:", initialNodes?.length, "initialEdges:", initialEdges?.length);
    if (initialNodes) {
      console.log("[FlowchartRenderer] Updating nodes and edges state");
      setNodes(initialNodes);
      setEdges(initialEdges || []);
      console.log("[FlowchartRenderer] Updated - nodes:", initialNodes.length, "edges:", (initialEdges || []).length);
    } else {
      // Clear nodes and edges if no initial data
      setNodes([]);
      setEdges([]);
    }
  }, [initialNodes, initialEdges, setNodes, setEdges]);

  useEffect(() => {
    if (nodes.length > 0) {
      console.log("[FlowchartRenderer] Calling fitView after delay");
      const timer = setTimeout(() => {
        fitView({ padding: 0.2, duration: 400 });
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [nodes.length, fitView]);

  console.log("[FlowchartRenderer] About to render, nodes:", nodes, "edges:", edges);

  // Early returns AFTER all hooks have been called
  if (!initialNodes || initialNodes.length === 0) {
    console.log("[FlowchartRenderer] Rendering 'No strategy loaded' message");
    return (
      <div className="w-full h-full flex items-center justify-center bg-white">
        <p className="text-gray-500">No strategy loaded</p>
      </div>
    );
  }



  console.log("edges-->>",edges)
  return (
    <div style={{ width: "100%", height: "100%", position: "relative", display: "flex", flexDirection: "column", background: "#000000", minHeight: 0, minWidth: 0 }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onInit={onInit}
        fitView
        style={{ width: "100%", height: "100%" }}
        defaultViewport={{ x: 0, y: 0, zoom: 1 }}
        minZoom={0.1}
        maxZoom={2}
      >
        <Background 
          color="#ffffff" 
          gap={20}
          size={1}
          style={{ opacity: 1 }}
        />
        <Controls 
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.9)",
            border: "1px solid #e5e7eb",
            borderRadius: "8px",
          }}
        />
        <MiniMap
          nodeColor="#3b82f6"
          maskColor="rgba(0, 0, 0, 0.5)"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.9)",
            border: "1px solid #e5e7eb",
            borderRadius: "8px",
          }}
        />
      </ReactFlow>
      {/* Debug overlay */}
      <div style={{ 
        position: "absolute", 
        top: 10, 
        left: 10, 
        background: "rgba(0,0,0,0.8)", 
        color: "white", 
        padding: "10px", 
        borderRadius: "4px",
        fontSize: "11px",
        zIndex: 1000,
        fontFamily: "monospace"
      }}>
        <div><strong>Debug Info:</strong></div>
        <div>Nodes: {nodes.length}</div>
        <div>Edges: {edges.length}</div>
        {nodes.length > 0 && (
          <>
            <div>First: {nodes[0].id}</div>
            <div>Pos: ({Math.round(nodes[0].position.x)}, {Math.round(nodes[0].position.y)})</div>
            <div>Type: {nodes[0].type}</div>
          </>
        )}
      </div>
    </div>
  );
}

export function FlowchartRenderer({ nodes, edges }: FlowchartRendererProps) {
  console.log("[FlowchartRenderer] Outer component rendered, nodes:", nodes, "edges:", edges);
  console.log("[FlowchartRenderer] File: frontend/src/renderer/FlowchartRenderer.tsx");

  return (
    <ReactFlowProvider>
      <div
        className="w-full h-full"
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          minHeight: 0,
          minWidth: 0,
        }}
      >
        <FlowchartRendererInner nodes={nodes} edges={edges} />
      </div>
    </ReactFlowProvider>
  );
}

