import { create } from "zustand";
import type { WorkflowJson } from "../types/WorkflowTypes";
import type { Node, Edge } from "reactflow";
import { transformWorkflowToReactFlow } from "../transformer/transformWorkflowToReactFlow";

interface StrategyStore {
  strategyJson: string;
  workflowJson: WorkflowJson | null;
  reactFlowNodes: Node[] | null;
  reactFlowEdges: Edge[] | null;
  error: string | null;
  isLoading: boolean;

  // Actions
  setStrategyJson: (json: string) => void;
  parseStrategy: () => void;
  loadTestCase: (name: string, json: string) => void;
  setError: (error: string | null) => void;
  clear: () => void;
}

export const useStrategyStore = create<StrategyStore>((set, get) => ({
  strategyJson: "",
  workflowJson: null,
  reactFlowNodes: null,
  reactFlowEdges: null,
  error: null,
  isLoading: false,

  setStrategyJson: (json: string) => {
    set({ strategyJson: json, error: null });
  },

  parseStrategy: () => {
    const { strategyJson } = get();
    if (!strategyJson.trim()) {
      set({ error: "Please enter a strategy JSON" });
      return;
    }

    set({
      isLoading: true,
      error: null,
      reactFlowNodes: null,
      reactFlowEdges: null,
      workflowJson: null,
    });

    try {
      console.log("Parsing workflow JSON...");
      const parsed: WorkflowJson = JSON.parse(strategyJson);
      console.log("Parsed workflow:", parsed);

      // Validate basic structure
      if (!parsed.workflow || !parsed.workflow.nodes || !Array.isArray(parsed.workflow.nodes)) {
        throw new Error("Invalid workflow structure: missing 'workflow.nodes' array");
      }

      // Transform to React Flow format
      console.log("Transforming to React Flow format...");
      const { nodes, edges } = transformWorkflowToReactFlow(parsed);
      console.log("Transformed:", { nodes, edges });

      set({
        workflowJson: parsed,
        reactFlowNodes: nodes,
        reactFlowEdges: edges,
        error: null,
      });
    } catch (error) {
      console.error("Parse/transform error:", error);
      const errorMessage =
        error instanceof Error ? error.message : "Failed to parse or transform workflow";
      set({
        error: errorMessage,
        workflowJson: null,
        reactFlowNodes: null,
        reactFlowEdges: null,
      });
    } finally {
      set({ isLoading: false });
    }
  },

  loadTestCase: (_name: string, json: string) => {
    set({ strategyJson: json, error: null });
    get().parseStrategy();
  },

  setError: (error: string | null) => {
    set({ error });
  },

  clear: () => {
    set({
      strategyJson: "",
      workflowJson: null,
      reactFlowNodes: null,
      reactFlowEdges: null,
      error: null,
      isLoading: false,
    });
  },
}));

