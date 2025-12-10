import { StartNode } from "./StartNode";
import { EndNode } from "./EndNode";
import { ConditionNode } from "./ConditionNode";
import { ActionNode } from "./ActionNode";
import { MonitorNode } from "./MonitorNode";
import { ParallelNode } from "./ParallelNode";
import { ActionGroupNode } from "./ActionGroupNode";

/**
 * Registry of custom node components for React Flow
 */
export const nodeTypes = {
  start: StartNode,
  end: EndNode,
  condition: ConditionNode,
  action: ActionNode,
  monitor: MonitorNode,
  parallel: ParallelNode,
  action_group: ActionGroupNode,
};

