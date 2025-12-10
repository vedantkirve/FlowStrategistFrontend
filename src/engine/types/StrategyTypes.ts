/**
 * Type definitions for Trading Strategy JSON structure
 */

export type Operator = "<" | ">" | ">=" | "<=" | "==" | "!=" | "crossover" | "after" | "before";

export type LogicOperator = "AND" | "OR";

export type ActionType = "buy" | "sell";

export type OptionType = "call" | "put";

export type ConditionType = "indicator" | "profit_target" | "stop_loss" | "time_based" | "trailing_stop" | "time";

export interface IndicatorCondition {
  indicator: string;
  operator: Operator;
  value: number | string;
}

export interface ProfitTargetCondition {
  type: "profit_target";
  value: number;
  unit?: "percent" | "dollar";
}

export interface StopLossCondition {
  type: "stop_loss";
  value: number;
  unit?: "percent" | "dollar";
}

export interface TimeBasedCondition {
  type: "time_based" | "time";
  operator?: "after" | "before";
  value: string; // e.g., "9:30 AM", "3:15 PM"
}

export interface TrailingStopCondition {
  type: "trailing_stop";
  value: number;
  unit?: "percent" | "dollar";
}

export type Condition =
  | IndicatorCondition
  | ProfitTargetCondition
  | StopLossCondition
  | TimeBasedCondition
  | TrailingStopCondition;

export interface ConditionGroup {
  logic?: LogicOperator;
  conditions: (Condition | ConditionGroup)[];
}

export interface EntryRule {
  conditions?: Condition[];
  logic?: LogicOperator;
}

export interface ExitRule {
  conditions?: Condition[];
  logic?: LogicOperator;
}

export interface OptionLeg {
  action: ActionType;
  type: OptionType;
  strike: string; // e.g., "ATM-200", "ATM+100"
}

export interface StrategyJSON {
  strategyType?: string; // e.g., "iron_condor"
  entry?: EntryRule;
  exit?: ExitRule;
  legs?: OptionLeg[];
}

export interface NormalizedCondition {
  type: ConditionType;
  indicator?: string;
  operator?: Operator;
  value: number | string;
  unit?: "percent" | "dollar";
}

export interface NormalizedConditionGroup {
  logic: LogicOperator;
  conditions: (NormalizedCondition | NormalizedConditionGroup)[];
}

export interface NormalizedStrategy {
  entry?: NormalizedConditionGroup | NormalizedCondition[];
  exit?: NormalizedConditionGroup | NormalizedCondition[];
  legs?: OptionLeg[];
  strategyType?: string;
}

