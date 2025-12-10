import { StrategyEdge } from "./StrategyEdge";

/**
 * Registry of custom edge components for React Flow
 */
export const edgeTypes = {
  default: StrategyEdge,
  smoothstep: StrategyEdge,
  step: StrategyEdge,
  straight: StrategyEdge,
};

