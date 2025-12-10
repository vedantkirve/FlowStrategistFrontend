import dagre from "dagre";
import type { Graph } from "../types/GraphTypes";

/**
 * Adapter to convert internal graph format to Dagre format
 */
export class DagreAdapter {
  /**
   * Converts internal graph to Dagre graph format
   */
  static toDagreGraph(graph: Graph): dagre.graphlib.Graph {
    console.log("[DagreAdapter] Converting graph to Dagre format");
    console.log("[DagreAdapter] File: frontend/src/engine/layout/DagreAdapter.ts");
    console.log("[DagreAdapter] Input graph nodes:", graph.nodes.map(n => ({ id: n.id, type: n.type, width: n.width, height: n.height })));
    console.log("[DagreAdapter] Input graph edges:", graph.edges.map(e => ({ id: e.id, source: e.source, target: e.target })));
    
    const dagreGraph = new dagre.graphlib.Graph();
    dagreGraph.setDefaultEdgeLabel(() => ({}));
    dagreGraph.setGraph({
      rankdir: "TB", // Top to bottom
      nodesep: 80, // Horizontal spacing between nodes (increased for better visibility)
      ranksep: 120, // Vertical spacing between ranks (increased for better visibility)
      marginx: 50,
      marginy: 50,
      align: "UL", // Align nodes to upper left within ranks
    });

    // Add nodes to Dagre graph
    for (const node of graph.nodes) {
      const nodeData = {
        width: node.width || 200,
        height: node.height || 100,
        label: node.label,
      };
      console.log(`[DagreAdapter] Adding node ${node.id} to Dagre:`, nodeData);
      dagreGraph.setNode(node.id, nodeData);
    }

    // Add edges to Dagre graph
    for (const edge of graph.edges) {
      const edgeData = {
        label: edge.label || "",
      };
      console.log(`[DagreAdapter] Adding edge ${edge.id} (${edge.source} -> ${edge.target}) to Dagre:`, edgeData);
      dagreGraph.setEdge(edge.source, edge.target, edgeData);
    }

    console.log("[DagreAdapter] Dagre graph created with", dagreGraph.nodeCount(), "nodes and", dagreGraph.edgeCount(), "edges");
    return dagreGraph;
  }

  /**
   * Extracts positions from Dagre graph and applies to internal graph nodes
   */
  static applyPositions(graph: Graph, dagreGraph: dagre.graphlib.Graph): Graph {
    console.log("[DagreAdapter] Applying positions from Dagre graph");
    console.log("[DagreAdapter] File: frontend/src/engine/layout/DagreAdapter.ts");
    
    const positionedNodes = graph.nodes.map((node) => {
      const dagreNode = dagreGraph.node(node.id);
      console.log(`[DagreAdapter] Node ${node.id}: Dagre node:`, dagreNode);
      if (dagreNode) {
        const positioned = {
          ...node,
          x: dagreNode.x,
          y: dagreNode.y,
        };
        console.log(`[DagreAdapter] Node ${node.id} positioned at x=${positioned.x}, y=${positioned.y}`);
        return positioned;
      }
      console.warn(`[DagreAdapter] Node ${node.id} not found in Dagre graph`);
      return node;
    });

    console.log("[DagreAdapter] All positioned nodes:", positionedNodes.map(n => ({ id: n.id, x: n.x, y: n.y })));

    return {
      nodes: positionedNodes,
      edges: graph.edges,
    };
  }
}

