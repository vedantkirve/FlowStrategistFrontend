import dagre from "dagre";
import type { Graph, PositionedGraph } from "../types/GraphTypes";
import { DagreAdapter } from "./DagreAdapter";

/**
 * Layout engine using Dagre for hierarchical layout
 */
export class LayoutEngine {
  /**
   * Computes positions for all nodes in the graph using Dagre
   */
  static computeLayout(graph: Graph): PositionedGraph {
    console.log("[LayoutEngine] Computing layout for graph with", graph.nodes.length, "nodes");
    console.log("[LayoutEngine] File: frontend/src/engine/layout/LayoutEngine.ts");
    
    if (graph.nodes.length === 0) {
      console.warn("[LayoutEngine] Graph has no nodes, returning as-is");
      return graph as PositionedGraph;
    }

    // Convert to Dagre format
    console.log("[LayoutEngine] Converting to Dagre format...");
    const dagreGraph = DagreAdapter.toDagreGraph(graph);
    console.log("[LayoutEngine] Dagre graph created");

    // Run Dagre layout algorithm
    console.log("[LayoutEngine] Running Dagre layout algorithm...");
    dagre.layout(dagreGraph);
    console.log("[LayoutEngine] Dagre layout completed");

    // Extract positions and apply to graph
    console.log("[LayoutEngine] Extracting positions...");
    const positionedGraph = DagreAdapter.applyPositions(graph, dagreGraph);
    console.log("[LayoutEngine] Positions extracted, final graph:", positionedGraph);

    return positionedGraph as PositionedGraph;
  }

  /**
   * Calculates the bounding box of all nodes
   */
  static getBoundingBox(graph: PositionedGraph): {
    minX: number;
    minY: number;
    maxX: number;
    maxY: number;
    width: number;
    height: number;
  } {
    if (graph.nodes.length === 0) {
      return { minX: 0, minY: 0, maxX: 0, maxY: 0, width: 0, height: 0 };
    }

    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    for (const node of graph.nodes) {
      if (node.x !== undefined && node.y !== undefined) {
        const nodeWidth = node.width || 200;
        const nodeHeight = node.height || 100;
        const halfWidth = nodeWidth / 2;
        const halfHeight = nodeHeight / 2;

        minX = Math.min(minX, node.x - halfWidth);
        minY = Math.min(minY, node.y - halfHeight);
        maxX = Math.max(maxX, node.x + halfWidth);
        maxY = Math.max(maxY, node.y + halfHeight);
      }
    }

    return {
      minX,
      minY,
      maxX,
      maxY,
      width: maxX - minX,
      height: maxY - minY,
    };
  }
}

