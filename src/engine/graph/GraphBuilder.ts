import type {
  NormalizedStrategy,
  NormalizedCondition,
  NormalizedConditionGroup,
} from "../types/StrategyTypes";
import type { Graph, GraphNode, GraphEdge } from "../types/GraphTypes";
import { NodeFactory } from "./NodeFactory";
import { EdgeFactory } from "./EdgeFactory";

/**
 * Builds a graph structure from a normalized strategy
 */
export class GraphBuilder {
  /**
   * Builds a graph from a normalized strategy
   */
  static build(strategy: NormalizedStrategy): Graph {
    const nodes: GraphNode[] = [];
    const edges: GraphEdge[] = [];

    // Create Start node
    const startNode = NodeFactory.createStartNode();
    nodes.push(startNode);

    let lastNodeId = startNode.id;

    // Process entry conditions
    if (strategy.entry) {
      const entryResult = this.processRule(strategy.entry, lastNodeId, nodes);
      lastNodeId = entryResult.lastNodeId;
      edges.push(...entryResult.edges);
    }

    // Process legs (for multi-leg strategies like iron condor)
    if (strategy.legs && strategy.legs.length > 0) {
      const parallelNode = NodeFactory.createParallelNode(strategy.legs);
      nodes.push(parallelNode);
      edges.push(EdgeFactory.createEdge(lastNodeId, parallelNode.id));
      lastNodeId = parallelNode.id;
    }

    // Process exit conditions
    if (strategy.exit) {
      const exitResult = this.processRule(strategy.exit, lastNodeId, nodes);
      lastNodeId = exitResult.lastNodeId;
      edges.push(...exitResult.edges);
    }

    // Create End node
    const endNode = NodeFactory.createEndNode();
    nodes.push(endNode);
    edges.push(EdgeFactory.createEdge(lastNodeId, endNode.id));

    return { nodes, edges };
  }

  /**
   * Processes a rule (entry or exit) and creates nodes/edges
   */
  private static processRule(
    rule: NormalizedConditionGroup | NormalizedCondition[],
    sourceNodeId: string,
    nodes: GraphNode[]
  ): { lastNodeId: string; edges: GraphEdge[] } {
    // If it's a simple array of conditions (implicit AND)
    if (Array.isArray(rule)) {
      return this.processConditionArray(rule, sourceNodeId, nodes, "AND");
    }

    // If it's a condition group
    const group = rule as NormalizedConditionGroup;
    return this.processConditionGroup(group, sourceNodeId, nodes);
  }

  /**
   * Processes a condition group (with logic)
   */
  private static processConditionGroup(
    group: NormalizedConditionGroup,
    sourceNodeId: string,
    nodes: GraphNode[]
  ): { lastNodeId: string; edges: GraphEdge[] } {
    // For AND logic: chain conditions sequentially
    if (group.logic === "AND") {
      return this.processConditionArray(
        group.conditions as NormalizedCondition[],
        sourceNodeId,
        nodes,
        "AND"
      );
    }

    // For OR logic: create branches
    if (group.logic === "OR") {
      return this.processOrGroup(group, sourceNodeId, nodes);
    }

    // Default to AND
    return this.processConditionArray(
      group.conditions as NormalizedCondition[],
      sourceNodeId,
      nodes,
      "AND"
    );
  }

  /**
   * Processes an array of conditions (AND logic - sequential)
   */
  private static processConditionArray(
    conditions: (NormalizedCondition | NormalizedConditionGroup)[],
    sourceNodeId: string,
    nodes: GraphNode[],
    logic: "AND" | "OR"
  ): { lastNodeId: string; edges: GraphEdge[] } {
    const edges: GraphEdge[] = [];
    let currentNodeId = sourceNodeId;

    for (const condition of conditions) {
      // Handle nested condition groups
      if (this.isConditionGroup(condition)) {
        const result = this.processConditionGroup(condition, currentNodeId, nodes);
        currentNodeId = result.lastNodeId;
        edges.push(...result.edges);
      } else {
        // Create condition node
        const conditionNode = NodeFactory.createConditionNode(condition);
        nodes.push(conditionNode);
        edges.push(EdgeFactory.createEdge(currentNodeId, conditionNode.id, logic));
        currentNodeId = conditionNode.id;
      }
    }

    return { lastNodeId: currentNodeId, edges };
  }

  /**
   * Processes an OR group (creates parallel branches that merge)
   */
  private static processOrGroup(
    group: NormalizedConditionGroup,
    sourceNodeId: string,
    nodes: GraphNode[]
  ): { lastNodeId: string; edges: GraphEdge[] } {
    const branchEndNodes: string[] = [];
    const allEdges: GraphEdge[] = [];

    // Create a branch for each condition
    for (const condition of group.conditions) {
      let branchEndId = sourceNodeId;

      if (this.isConditionGroup(condition)) {
        // Recursively process nested group
        const result = this.processConditionGroup(condition, sourceNodeId, nodes);
        branchEndId = result.lastNodeId;
        allEdges.push(...result.edges);
      } else {
        // Create condition node for this branch
        const conditionNode = NodeFactory.createConditionNode(condition);
        nodes.push(conditionNode);
        allEdges.push(
          EdgeFactory.createEdge(sourceNodeId, conditionNode.id, "OR")
        );
        branchEndId = conditionNode.id;
      }

      branchEndNodes.push(branchEndId);
    }

    // Create a merge node to join all OR branches
    // This ensures all paths converge before continuing
    const mergeNode = NodeFactory.createMonitorNode("OR Merge", "Any condition met");
    nodes.push(mergeNode);

    // Connect all branch ends to the merge node
    for (const branchEndId of branchEndNodes) {
      allEdges.push(
        EdgeFactory.createEdge(branchEndId, mergeNode.id, "OR")
      );
    }

    return { lastNodeId: mergeNode.id, edges: allEdges };
  }

  /**
   * Checks if a condition is a condition group
   */
  private static isConditionGroup(
    condition: NormalizedCondition | NormalizedConditionGroup
  ): condition is NormalizedConditionGroup {
    return (
      typeof condition === "object" &&
      "conditions" in condition &&
      Array.isArray(condition.conditions)
    );
  }
}

