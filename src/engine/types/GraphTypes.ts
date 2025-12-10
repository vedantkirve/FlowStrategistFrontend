/**
 * Type definitions for graph structure
 */

export type NodeType = "start" | "end" | "condition" | "action" | "monitor" | "parallel";

export type LogicType = "AND" | "OR" | null;

export interface GraphNode {
  id: string;
  type: NodeType;
  label: string;
  data: NodeData;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
}

export interface NodeData {
  // Condition node data
  condition?: {
    type: string;
    indicator?: string;
    operator?: string;
    value: number | string;
    unit?: string;
  };
  // Action node data
  action?: {
    type: "buy" | "sell";
    optionType?: "call" | "put";
    strike?: string;
  };
  // Monitor node data
  monitor?: {
    type: string;
    value?: number | string;
  };
  // Parallel node data (for multi-leg strategies)
  legs?: Array<{
    action: "buy" | "sell";
    type: "call" | "put";
    strike: string;
  }>;
  // Logic metadata
  logic?: LogicType;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  logic?: LogicType; // AND or OR for conditional edges
  data?: EdgeData;
}

export interface EdgeData {
  logic?: LogicType;
  condition?: string; // Label for the condition path
}

export interface Graph {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export interface PositionedGraph extends Graph {
  // Nodes already have x, y positions
  // This is just a type alias for clarity
}

