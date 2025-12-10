/**
 * Test case strategies for the flowchart renderer
 */

export const testStrategies = {
  "Simple RSI": JSON.stringify(
    {
      entry: {
        conditions: [{ indicator: "RSI", operator: "<", value: 30 }],
      },
      exit: {
        conditions: [{ type: "profit_target", value: 2 }],
      },
    },
    null,
    2
  ),

  "Multi-condition Exit (OR)": JSON.stringify(
    {
      exit: {
        logic: "OR",
        conditions: [
          { indicator: "RSI", operator: ">", value: 50 },
          { type: "profit_target", value: 2 },
          { type: "stop_loss", value: 1000 },
          { type: "time_based", value: "3:15 PM" },
        ],
      },
    },
    null,
    2
  ),

  "Options Spread (Multi-leg)": JSON.stringify(
    {
      strategyType: "iron_condor",
      legs: [
        { action: "buy", type: "put", strike: "ATM-200" },
        { action: "sell", type: "put", strike: "ATM-100" },
        { action: "sell", type: "call", strike: "ATM+100" },
        { action: "buy", type: "call", strike: "ATM+200" },
      ],
      exit: {
        conditions: [{ type: "profit_target", value: 50, unit: "percent" }],
      },
    },
    null,
    2
  ),

  "Nested AND/OR": JSON.stringify(
    {
      entry: {
        logic: "AND",
        conditions: [
          {
            logic: "OR",
            conditions: [
              { indicator: "RSI", operator: "<", value: 30 },
              { indicator: "MACD", operator: "crossover" },
            ],
          },
          { indicator: "volume", operator: ">", value: "avg_volume" },
        ],
      },
    },
    null,
    2
  ),

  "Time-based Strategy": JSON.stringify(
    {
      entry: {
        conditions: [
          { type: "time", operator: "after", value: "9:30 AM" },
          { indicator: "price", operator: ">", value: "prev_close" },
        ],
      },
      exit: {
        logic: "OR",
        conditions: [
          { type: "time", operator: "after", value: "3:15 PM" },
          { type: "trailing_stop", value: 5, unit: "percent" },
        ],
      },
    },
    null,
    2
  ),

  "RSI Oversold Workflow (New Format)": JSON.stringify(
    {
      metadata: {
        name: "RSI Oversold Workflow",
        asset: "NIFTY",
        instrument: "ATM Call",
        lotSize: 1,
      },
      workflow: {
        start: "start_node",
        end: "end_node",
        nodes: [
          {
            id: "start_node",
            type: "start",
            label: "Start",
            next: "cond_time",
          },
          {
            id: "cond_time",
            type: "condition",
            label: "Time ≥ 9:15 AM",
            condition: {
              type: "time",
              operator: ">=",
              value: "9:15 AM",
            },
            next: "cond_rsi",
          },
          {
            id: "cond_rsi",
            type: "condition",
            label: "RSI < 30",
            condition: {
              indicator: "RSI",
              operator: "<",
              value: 30,
            },
            onTrue: "buy_call",
            onFalse: "monitor_rsi",
          },
          {
            id: "buy_call",
            type: "action",
            label: "Buy ATM Call • 1 lot",
            action: {
              type: "buy",
              instrument: "call",
              strike: "ATM",
              lots: 1,
            },
            next: "track_position",
          },
          {
            id: "monitor_rsi",
            type: "monitor",
            label: "Monitor RSI",
            next: "track_position",
            recheck: "cond_rsi",
          },
          {
            id: "track_position",
            type: "monitor",
            label: "Track Position",
            next: "cond_exit",
          },
          {
            id: "cond_exit",
            type: "condition",
            label: "RSI > 70 OR Loss > ₹1000",
            logic: "OR",
            conditions: [
              { indicator: "RSI", operator: ">", value: 70 },
              { type: "loss_threshold", value: 1000 },
            ],
            next: "target_sl",
          },
          {
            id: "target_sl",
            type: "action_group",
            label: "Target 50% • SL 10%",
            actions: [
              { type: "profit_target", value: 50, unit: "percent" },
              { type: "stop_loss", value: 10, unit: "percent" },
            ],
            next: "end_node",
          },
          {
            id: "end_node",
            type: "end",
            label: "Complete",
          },
        ],
      },
    },
    null,
    2
  ),
};

export type TestCaseName = keyof typeof testStrategies;

