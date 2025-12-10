import { useStrategyStore } from "../store/useStrategyStore";
import { testStrategies, type TestCaseName } from "../data/testStrategies";

export function TestCaseSelector() {
  const loadTestCase = useStrategyStore((state) => state.loadTestCase);

  const handleSelect = (name: TestCaseName) => {
    loadTestCase(name, testStrategies[name]);
  };

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Load Test Case:
      </label>
      <select
        onChange={(e) => handleSelect(e.target.value as TestCaseName)}
        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        defaultValue=""
      >
        <option value="" disabled>
          Select a test case...
        </option>
        {Object.keys(testStrategies).map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </select>
    </div>
  );
}

