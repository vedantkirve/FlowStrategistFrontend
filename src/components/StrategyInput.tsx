import { useStrategyStore } from "../store/useStrategyStore";
import { TestCaseSelector } from "./TestCaseSelector";

export function StrategyInput() {
  const strategyJson = useStrategyStore((state) => state.strategyJson);
  const setStrategyJson = useStrategyStore((state) => state.setStrategyJson);
  const parseStrategy = useStrategyStore((state) => state.parseStrategy);
  const error = useStrategyStore((state) => state.error);
  const isLoading = useStrategyStore((state) => state.isLoading);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setStrategyJson(e.target.value);
  };

  const handleRender = () => {
    parseStrategy();
  };

  return (
    <div className="h-full flex flex-col p-6 bg-white text-gray-900">
      <h2 className="text-2xl font-bold mb-6 text-gray-900 text-center">
        Strategy JSON Input
      </h2>

      <TestCaseSelector />

      <div className="flex-1 flex flex-col mb-4">
        <label
          htmlFor="strategy-json"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Strategy JSON:
        </label>
        <textarea
          id="strategy-json"
          value={strategyJson}
          onChange={handleChange}
          className="flex-1 px-4 py-3 bg-white border border-gray-300 rounded-md text-gray-900 font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder-gray-400"
          placeholder='Enter workflow JSON here, e.g.:\n{\n  "metadata": {\n    "name": "My Strategy"\n  },\n  "workflow": {\n    "start": "start_node",\n    "end": "end_node",\n    "nodes": [...]\n  }\n}'
        />
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-300 rounded-md">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}

      <button
        onClick={handleRender}
        disabled={isLoading}
        className="w-full px-4 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
      >
        {isLoading ? "Processing..." : "Render Flowchart"}
      </button>
    </div>
  );
}

