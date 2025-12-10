/**
 * Type definitions for WorkflowJson structure
 */

export interface WorkflowNode {
  id: string;
  type: "start" | "end" | "condition" | "action" | "monitor" | "action_group";
  label: string;
  next?: string;
  onTrue?: string;
  onFalse?: string;
  logic?: "AND" | "OR";
  conditions?: any[];
  condition?: {
    type?: string;
    indicator?: string;
    operator?: string;
    value?: number | string;
    unit?: string;
  };
  action?: {
    type: "buy" | "sell";
    instrument?: string;
    strike?: string;
    lots?: number;
  };
  actions?: Array<{
    type: string;
    value?: number;
    unit?: string;
  }>;
  recheck?: string; // ID of the condition node to loop back to
  [key: string]: any; // Allow additional properties
}

export interface WorkflowMetadata {
  name?: string;
  asset?: string;
  instrument?: string;
  lotSize?: number;
  [key: string]: any;
}

export interface WorkflowJson {
  metadata?: WorkflowMetadata;
  workflow: {
    start: string;
    end: string;
    nodes: WorkflowNode[];
  };
}
