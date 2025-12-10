import type { GraphNode, NodeData, NodeType } from "../types/GraphTypes";
import type { NormalizedCondition } from "../types/StrategyTypes";

/**
 * Factory for creating graph nodes
 */
export class NodeFactory {
  private static nodeIdCounter = 0;

  /**
   * Generates a unique node ID
   */
  private static generateNodeId(type: NodeType): string {
    return `${type}-${this.nodeIdCounter++}`;
  }

  /**
   * Creates a Start node
   */
  static createStartNode(): GraphNode {
    return {
      id: this.generateNodeId("start"),
      type: "start",
      label: "Start",
      data: {},
      width: 120,
      height: 120,
    };
  }

  /**
   * Creates an End node
   */
  static createEndNode(): GraphNode {
    return {
      id: this.generateNodeId("end"),
      type: "end",
      label: "End",
      data: {},
      width: 120,
      height: 120,
    };
  }

  /**
   * Creates a Condition node from a normalized condition
   */
  static createConditionNode(condition: NormalizedCondition): GraphNode {
    const label = this.buildConditionLabel(condition);
    const data: NodeData = {
      condition: {
        type: condition.type,
        indicator: condition.indicator,
        operator: condition.operator,
        value: condition.value,
        unit: condition.unit,
      },
    };

    return {
      id: this.generateNodeId("condition"),
      type: "condition",
      label,
      data,
      width: 200,
      height: 100,
    };
  }

  /**
   * Creates an Action node
   */
  static createActionNode(
    action: "buy" | "sell",
    optionType?: "call" | "put",
    strike?: string
  ): GraphNode {
    let label = action.toUpperCase();
    if (optionType && strike) {
      label += ` ${optionType.toUpperCase()} @ ${strike}`;
    }

    const data: NodeData = {
      action: {
        type: action,
        optionType,
        strike,
      },
    };

    return {
      id: this.generateNodeId("action"),
      type: "action",
      label,
      data,
      width: 200,
      height: 100,
    };
  }

  /**
   * Creates a Monitor node
   */
  static createMonitorNode(monitorType: string, value?: number | string): GraphNode {
    const label = `Monitor: ${monitorType}${value ? ` (${value})` : ""}`;
    const data: NodeData = {
      monitor: {
        type: monitorType,
        value,
      },
    };

    return {
      id: this.generateNodeId("monitor"),
      type: "monitor",
      label,
      data,
      width: 200,
      height: 100,
    };
  }

  /**
   * Creates a Parallel node for multi-leg strategies
   */
  static createParallelNode(legs: Array<{ action: "buy" | "sell"; type: "call" | "put"; strike: string }>): GraphNode {
    const label = `Parallel (${legs.length} legs)`;
    const data: NodeData = {
      legs,
    };

    return {
      id: this.generateNodeId("parallel"),
      type: "parallel",
      label,
      data,
      width: 200,
      height: 100,
    };
  }

  /**
   * Builds a human-readable label for a condition
   */
  private static buildConditionLabel(condition: NormalizedCondition): string {
    if (condition.type === "indicator" && condition.indicator) {
      const op = condition.operator || "";
      const val = condition.value;
      return `${condition.indicator} ${op} ${val}`;
    }

    if (condition.type === "profit_target") {
      const unit = condition.unit || "";
      return `Profit Target: ${condition.value}${unit ? ` ${unit}` : ""}`;
    }

    if (condition.type === "stop_loss") {
      const unit = condition.unit || "";
      return `Stop Loss: ${condition.value}${unit ? ` ${unit}` : ""}`;
    }

    if (condition.type === "time" || condition.type === "time_based") {
      const op = condition.operator || "";
      return `Time ${op} ${condition.value}`;
    }

    if (condition.type === "trailing_stop") {
      const unit = condition.unit || "";
      return `Trailing Stop: ${condition.value}${unit ? ` ${unit}` : ""}`;
    }

    return `${condition.type}: ${condition.value}`;
  }
}

