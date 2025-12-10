import { useCallback } from "react";
import { useReactFlow } from "reactflow";
import type { PositionedGraph } from "../../engine/types/GraphTypes";
import { nodeTypes } from "../nodes/CustomNodes";

/**
 * Hook for flowchart utilities
 */
export function useFlowchart() {
  const { fitView } = useReactFlow();

  /**
   * Converts engine graph to React Flow format
   */
  const convertToReactFlow = useCallback((graph: PositionedGraph) => {
    console.log("[useFlowchart] Converting graph to React Flow format:", graph);
    console.log("[useFlowchart] File: frontend/src/renderer/hooks/useFlowchart.ts");
    console.log("[useFlowchart] Graph nodes:", graph.nodes);
    console.log("[useFlowchart] Graph edges:", graph.edges);
    
    const nodes = graph.nodes.map((node: PositionedGraph["nodes"][0]) => {
      if (node.x === undefined || node.y === undefined) {
        console.warn(`[useFlowchart] Node ${node.id} missing position. x: ${node.x}, y: ${node.y}`);
      } else {
        console.log(`[useFlowchart] Node ${node.id} position: x=${node.x}, y=${node.y}`);
      }
      const reactFlowNode = {
        id: node.id,
        type: node.type,
        position: {
          x: node.x ?? 0,
          y: node.y ?? 0,
        },
        data: {
          label: node.label,
          ...node.data,
        },
      };
      console.log(`[useFlowchart] Created ReactFlow node:`, reactFlowNode);
      return reactFlowNode;
    });

    const edges = graph.edges.map((edge: PositionedGraph["edges"][0]) => {
      const reactFlowEdge = {
        id: edge.id,
        source: edge.source,
        target: edge.target,
        type: "default" as const,
        data: {
          logic: edge.logic,
        },
      };
      console.log(`[useFlowchart] Created ReactFlow edge:`, reactFlowEdge);
      return reactFlowEdge;
    });

    console.log("[useFlowchart] Converted nodes:", nodes);
    console.log("[useFlowchart] Converted edges:", edges);
    console.log("[useFlowchart] Node types available:", Object.keys(nodeTypes));

    return { nodes, edges };
  }, []);

  /**
   * Auto-fits the view to show all nodes
   */
  const autoFitView = useCallback(() => {
    console.log("[useFlowchart] autoFitView called");
    try {
      setTimeout(() => {
        console.log("[useFlowchart] Executing fitView");
        fitView({ 
          padding: 0.2, 
          duration: 400,
          includeHiddenNodes: false,
          minZoom: 0.1,
          maxZoom: 2
        });
        console.log("[useFlowchart] fitView completed");
      }, 200);
    } catch (error) {
      console.error("[useFlowchart] Error in autoFitView:", error);
    }
  }, [fitView]);

  return {
    convertToReactFlow,
    autoFitView,
  };
}

