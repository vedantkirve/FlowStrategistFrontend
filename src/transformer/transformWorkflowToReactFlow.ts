import dagre from "dagre";
import type { WorkflowJson, WorkflowNode } from "../types/WorkflowTypes";
import { DagreAdapter } from "../engine/layout/DagreAdapter";
import type { Graph, GraphNode, GraphEdge } from "../engine/types/GraphTypes";

/**
 * Transforms WorkflowJson structure to React Flow format
 */
export function transformWorkflowToReactFlow(json: WorkflowJson) {
  const workflow = json.workflow;
  const wfNodes = workflow.nodes;

  // Create index for quick lookup
  const nodeMap = new Map<string, WorkflowNode>();
  wfNodes.forEach((node) => nodeMap.set(node.id, node));

  // Validate node references exist
  const validateNodeReference = (nodeId: string | undefined, context: string) => {
    if (nodeId && !nodeMap.has(nodeId)) {
      throw new Error(
        `${context}: Node "${nodeId}" referenced but not found in workflow nodes`
      );
    }
  };

  // Convert workflow nodes → Graph format (for Dagre layout)
  const graphNodes: GraphNode[] = [];
  const graphEdges: GraphEdge[] = [];

  for (const node of wfNodes) {
    // Check for conflicting properties
    if (node.next && (node.onTrue || node.onFalse)) {
      throw new Error(
        `Node "${node.id}" has both "next" and "onTrue"/"onFalse" properties. Use either linear flow (next) or conditional flow (onTrue/onFalse), not both.`
      );
    }

    // Determine node type - special handling for time conditions and action_group
    let nodeType: GraphNode["type"] = node.type as GraphNode["type"];
    if (node.type === "condition" && node.condition?.type === "time") {
      // Time conditions render as circular nodes (like start nodes)
      nodeType = "start";
    } else if (node.type === "action_group") {
      // Map action_group to "action" for Dagre (same dimensions)
      nodeType = "action";
    }

    // Determine node dimensions based on type
    let width = 200;
    let height = 100;
    if (nodeType === "start" || nodeType === "end") {
      width = 120;
      height = 120;
    }

    // Create graph node
    const graphNode: GraphNode = {
      id: node.id,
      type: nodeType,
      label: node.label,
      width,
      height,
      data: {
        condition: node.condition,
        action: node.action,
        actions: node.actions,
        monitor: node.monitor,
        logic: node.logic,
        // Preserve original type for rendering
        originalType: node.type,
      },
    };

    graphNodes.push(graphNode);

    // Handle simple linear next edges
    if (node.next) {
      validateNodeReference(node.next, `Node "${node.id}" next property`);
      graphEdges.push({
        id: `e_${node.id}_${node.next}`,
        source: node.id,
        target: node.next,
      });
    }

    // Handle branching YES
    if (node.onTrue) {
      validateNodeReference(node.onTrue, `Node "${node.id}" onTrue property`);
      const yesEdge = {
        id: `e_${node.id}_${node.onTrue}_yes`,
        source: node.id,
        target: node.onTrue,
        label: "YES",
        data: {
          label: "YES", // Ensure label is in data for consistency
        },
      };
      console.log(`[Transformer] Creating YES edge:`, yesEdge);
      graphEdges.push(yesEdge);
    }

    // Handle branching NO
    if (node.onFalse) {
      validateNodeReference(node.onFalse, `Node "${node.id}" onFalse property`);
      const noEdge = {
        id: `e_${node.id}_${node.onFalse}_no`,
        source: node.id,
        target: node.onFalse,
        label: "NO",
        data: {
          label: "NO", // Ensure label is in data for consistency
          isNo: true, // Mark NO edges for distinct styling (solid grey, not dashed)
        },
      };
      console.log(`[Transformer] Creating NO edge:`, noEdge);
      graphEdges.push(noEdge);
    }

    // Handle RECHECK loops
    if (node.recheck) {
      validateNodeReference(node.recheck, `Node "${node.id}" recheck property`);
      const recheckEdge = {
        id: `e_${node.id}_${node.recheck}_recheck`,
        source: node.id,
        target: node.recheck,
        label: "RECHECK",
        data: {
          label: "RECHECK", // Ensure label is in data for consistency
          isRecheck: true,
        },
      };
      console.log(`[Transformer] Creating RECHECK edge:`, recheckEdge);
      graphEdges.push(recheckEdge);
    }
  }

  // Create graph for Dagre layout
  const graph: Graph = {
    nodes: graphNodes,
    edges: graphEdges,
  };

  // Apply Dagre layout
  console.log("\n[Transformer] ========== GRAPH BEFORE DAGRE ==========");
  console.log(`[Transformer] Total nodes: ${graphNodes.length}`);
  console.log(`[Transformer] Total edges: ${graphEdges.length}`);
  console.log("\n[Transformer] All edges before Dagre:");
  graphEdges.forEach((e, idx) => {
    console.log(`  Edge ${idx + 1}:`, {
      id: e.id,
      source: e.source,
      target: e.target,
      label: e.label,
      "data.label": e.data?.label,
      "data.isNo": e.data?.isNo,
      "data.isRecheck": e.data?.isRecheck,
      "full data": JSON.stringify(e.data)
    });
  });
  console.log("[Transformer] ========================================\n");
  
  const dagreGraph = DagreAdapter.toDagreGraph(graph);
  dagre.layout(dagreGraph);
  const positionedGraph = DagreAdapter.applyPositions(graph, dagreGraph);
  
  console.log("\n[Transformer] ========== GRAPH AFTER DAGRE ==========");
  console.log(`[Transformer] Total nodes: ${positionedGraph.nodes.length}`);
  console.log(`[Transformer] Total edges: ${positionedGraph.edges.length}`);
  console.log("\n[Transformer] All edges after Dagre:");
  positionedGraph.edges.forEach((e, idx) => {
    console.log(`  Edge ${idx + 1}:`, {
      id: e.id,
      source: e.source,
      target: e.target,
      label: e.label,
      "data.label": e.data?.label,
      "data.isNo": e.data?.isNo,
      "data.isRecheck": e.data?.isRecheck,
      "full data": JSON.stringify(e.data)
    });
  });
  console.log("[Transformer] =========================================\n");

  // Convert to React Flow format
  const nodes = positionedGraph.nodes.map((node) => {
    // Restore original type if it was changed for Dagre
    const originalType = node.data.originalType as string;
    const reactFlowType = originalType || node.type;
    
    return {
      id: node.id,
      type: reactFlowType,
      data: {
        label: node.label,
        ...node.data,
      },
      position: {
        x: node.x ?? 0,
        y: node.y ?? 0,
      },
    };
  });

  console.log("\n[Transformer] ========== BEFORE MAPPING TO REACT FLOW ==========");
  console.log(`[Transformer] Total edges to process: ${positionedGraph.edges.length}`);
  positionedGraph.edges.forEach((edge, index) => {
    console.log(`[Transformer] Edge ${index + 1}/${positionedGraph.edges.length}:`, {
      id: edge.id,
      source: edge.source,
      target: edge.target,
      label: edge.label,
      "data.label": edge.data?.label,
      "data.isNo": edge.data?.isNo,
      "data.isRecheck": edge.data?.isRecheck,
      "full data": edge.data
    });
  });
  console.log("[Transformer] ===================================================\n");

  const edges = positionedGraph.edges.map((edge, index) => {
    const isRecheck = edge.data?.isRecheck || false;
    const isNo = edge.data?.isNo || false;
    
    // Get label from edge.label or edge.data.label (ensure we have it)
    // For NO edges, explicitly set "NO" if label is missing
    let edgeLabel = edge.label || edge.data?.label || "";
    if (isNo && !edgeLabel) {
      edgeLabel = "NO";
      console.warn(`[Transformer] NO edge ${edge.id} missing label, setting to "NO"`);
    }
    
    // Determine edge style
    let edgeStyle: any = {
      strokeWidth: 2,
    };
    
    if (isRecheck) {
      // RECHECK edges: dashed grey
      edgeStyle.stroke = "#9ca3af";
      edgeStyle.strokeDasharray = "5,5";
    } else if (isNo) {
      // NO edges: solid grey (visible but distinct) - NOT dashed
      edgeStyle.stroke = "#6b7280"; // Darker grey for NO edges
      // NO edges should be solid, not dashed
    } else {
      // Normal edges: solid dark color (visible on white background)
      edgeStyle.stroke = "#1f2937"; // Dark grey/black for visibility on white background
    }
    
    const reactFlowEdge = {
      id: edge.id,
      source: edge.source,
      target: edge.target,
      type: "default" as const,
      label: edgeLabel, // Use the resolved label
      animated: false,
      data: {
        label: edgeLabel, // Ensure label is always in data.label
        isRecheck,
        isNo,
      },
      style: edgeStyle,
    };
    
    // Comprehensive logging for ALL edges
    console.log(`[Transformer] ===== REACT FLOW EDGE ${index + 1}/${positionedGraph.edges.length} =====`);
    console.log(`  ID: ${reactFlowEdge.id}`);
    console.log(`  Source -> Target: ${reactFlowEdge.source} -> ${reactFlowEdge.target}`);
    console.log(`  Original edge.label: "${edge.label}"`);
    console.log(`  Original edge.data.label: "${edge.data?.label}"`);
    console.log(`  Original edge.data.isNo: ${edge.data?.isNo}`);
    console.log(`  Original edge.data.isRecheck: ${edge.data?.isRecheck}`);
    console.log(`  Final reactFlowEdge.label: "${reactFlowEdge.label}"`);
    console.log(`  Final reactFlowEdge.data.label: "${reactFlowEdge.data.label}"`);
    console.log(`  Final reactFlowEdge.data.isNo: ${reactFlowEdge.data.isNo}`);
    console.log(`  Final reactFlowEdge.data.isRecheck: ${reactFlowEdge.data.isRecheck}`);
    console.log(`  Style stroke: ${edgeStyle.stroke}, dasharray: ${edgeStyle.strokeDasharray || "none"}`);
    console.log(`[Transformer] ================================================\n`);
    
    return reactFlowEdge;
  });
  
  console.log("[Transformer] Final edges count:", edges.length);

  return { nodes, edges };
}
