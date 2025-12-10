import type { GraphEdge, LogicType } from "../types/GraphTypes";

/**
 * Factory for creating graph edges
 */
export class EdgeFactory {
  private static edgeIdCounter = 0;

  /**
   * Generates a unique edge ID
   */
  private static generateEdgeId(): string {
    return `edge-${this.edgeIdCounter++}`;
  }

  /**
   * Creates an edge between two nodes
   */
  static createEdge(
    source: string,
    target: string,
    logic?: LogicType,
    label?: string
  ): GraphEdge {
    const edge: GraphEdge = {
      id: this.generateEdgeId(),
      source,
      target,
    };

    if (logic) {
      edge.logic = logic;
      edge.data = {
        logic,
      };
    }

    if (label) {
      edge.label = label;
    }

    return edge;
  }

  /**
   * Creates multiple edges from a source to multiple targets (for OR logic)
   */
  static createEdges(
    source: string,
    targets: string[],
    logic?: LogicType
  ): GraphEdge[] {
    return targets.map((target) => this.createEdge(source, target, logic));
  }
}

