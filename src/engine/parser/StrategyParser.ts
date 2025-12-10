import type {
  StrategyJSON,
  NormalizedStrategy,
  NormalizedCondition,
  NormalizedConditionGroup,
  Condition,
  ConditionGroup,
  ConditionType,
  Operator,
} from "../types/StrategyTypes";
import { StrategyValidator } from "./StrategyValidator";

/**
 * Parses and normalizes strategy JSON into internal representation
 */
export class StrategyParser {
  /**
   * Parses raw JSON string into normalized strategy
   * @param jsonString - Raw JSON string
   * @returns Normalized strategy object
   * @throws Error if JSON is invalid or validation fails
   */
  static parse(jsonString: string): NormalizedStrategy {
    let json: unknown;
    try {
      json = JSON.parse(jsonString);
    } catch (error) {
      throw new Error("Invalid JSON format");
    }

    // Validate structure
    const validationError = StrategyValidator.validate(json);
    if (validationError) {
      throw new Error(validationError);
    }

    const strategy = json as StrategyJSON;

    const normalized: NormalizedStrategy = {};

    // Normalize entry
    if (strategy.entry) {
      normalized.entry = this.normalizeRule(strategy.entry);
    }

    // Normalize exit
    if (strategy.exit) {
      normalized.exit = this.normalizeRule(strategy.exit);
    }

    // Copy legs and strategyType as-is
    if (strategy.legs) {
      normalized.legs = strategy.legs;
    }
    if (strategy.strategyType) {
      normalized.strategyType = strategy.strategyType;
    }

    return normalized;
  }

  /**
   * Normalizes a rule (entry or exit) into a consistent format
   */
  private static normalizeRule(
    rule: { conditions?: Condition[]; logic?: "AND" | "OR" }
  ): NormalizedConditionGroup | NormalizedCondition[] {
    if (!rule.conditions || rule.conditions.length === 0) {
      return [];
    }

    // If there's only one condition and no logic, return as array
    if (rule.conditions.length === 1 && !rule.logic) {
      return [this.normalizeCondition(rule.conditions[0])];
    }

    // If there are multiple conditions or logic, create a group
    const logic: "AND" | "OR" = rule.logic || "AND";
    const normalizedConditions = rule.conditions.map((cond) => {
      if (this.isConditionGroup(cond)) {
        return this.normalizeConditionGroup(cond);
      }
      return this.normalizeCondition(cond);
    });

    return {
      logic,
      conditions: normalizedConditions,
    };
  }

  /**
   * Normalizes a single condition
   */
  private static normalizeCondition(condition: Condition): NormalizedCondition {
    // Handle nested condition groups
    if (this.isConditionGroup(condition)) {
      throw new Error("Cannot normalize condition group as single condition");
    }

    // Indicator condition
    if ("indicator" in condition) {
      return {
        type: "indicator",
        indicator: condition.indicator,
        operator: condition.operator,
        value: condition.value,
      };
    }

    // Type-based conditions
    const cond = condition as unknown as Record<string, unknown>;
    const normalized: NormalizedCondition = {
      type: cond.type as ConditionType,
      value: cond.value as number | string,
    };

    if (cond.operator) {
      normalized.operator = cond.operator as Operator;
    }
    if (cond.unit) {
      normalized.unit = cond.unit as "percent" | "dollar";
    }

    return normalized;
  }

  /**
   * Normalizes a condition group (nested conditions)
   */
  private static normalizeConditionGroup(
    group: ConditionGroup
  ): NormalizedConditionGroup {
    const logic: "AND" | "OR" = group.logic || "AND";
    const conditions = group.conditions.map((cond) => {
      if (this.isConditionGroup(cond)) {
        return this.normalizeConditionGroup(cond);
      }
      return this.normalizeCondition(cond);
    });

    return {
      logic,
      conditions,
    };
  }

  /**
   * Checks if a condition is actually a condition group
   */
  private static isConditionGroup(
    condition: Condition | ConditionGroup
  ): condition is ConditionGroup {
    return (
      typeof condition === "object" &&
      "conditions" in condition &&
      Array.isArray(condition.conditions)
    );
  }
}

