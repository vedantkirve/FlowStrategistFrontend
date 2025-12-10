import type { StrategyJSON } from "../types/StrategyTypes";

/**
 * Validates strategy JSON structure
 */
export class StrategyValidator {
  /**
   * Validates the strategy JSON structure
   * @param json - The strategy JSON object
   * @returns Error message if invalid, null if valid
   */
  static validate(json: unknown): string | null {
    if (!json || typeof json !== "object") {
      return "Invalid JSON format";
    }

    const strategy = json as StrategyJSON;

    // Check if at least entry or exit exists
    if (!strategy.entry && !strategy.exit) {
      return "Strategy must have at least entry or exit conditions";
    }

    // Validate entry if present
    if (strategy.entry) {
      const entryError = this.validateRule(strategy.entry, "entry");
      if (entryError) return entryError;
    }

    // Validate exit if present
    if (strategy.exit) {
      const exitError = this.validateRule(strategy.exit, "exit");
      if (exitError) return exitError;
    }

    // Validate legs if present (for multi-leg strategies)
    if (strategy.legs) {
      if (!Array.isArray(strategy.legs)) {
        return "Legs must be an array";
      }
      for (const leg of strategy.legs) {
        if (!leg.action || !leg.type || !leg.strike) {
          return "Each leg must have action, type, and strike";
        }
        if (leg.action !== "buy" && leg.action !== "sell") {
          return "Leg action must be 'buy' or 'sell'";
        }
        if (leg.type !== "call" && leg.type !== "put") {
          return "Leg type must be 'call' or 'put'";
        }
      }
    }

    return null;
  }

  private static validateRule(
    rule: { conditions?: unknown[]; logic?: string },
    ruleName: string
  ): string | null {
    if (rule.conditions) {
      if (!Array.isArray(rule.conditions)) {
        return `${ruleName} conditions must be an array`;
      }
      if (rule.conditions.length === 0) {
        return `${ruleName} conditions array cannot be empty`;
      }

      // Validate each condition
      for (const condition of rule.conditions) {
        const conditionError = this.validateCondition(condition);
        if (conditionError) {
          return `${ruleName}: ${conditionError}`;
        }
      }
    }

    if (rule.logic && rule.logic !== "AND" && rule.logic !== "OR") {
      return `${ruleName} logic must be 'AND' or 'OR'`;
    }

    return null;
  }

  private static validateCondition(condition: unknown): string | null {
    if (!condition || typeof condition !== "object") {
      return "Invalid condition format";
    }

    const cond = condition as Record<string, unknown>;

    // Check if it's a nested condition group
    if ("conditions" in cond && Array.isArray(cond.conditions)) {
      if (cond.logic && cond.logic !== "AND" && cond.logic !== "OR") {
        return "Nested condition logic must be 'AND' or 'OR'";
      }
      // Recursively validate nested conditions
      for (const nestedCond of cond.conditions) {
        const error = this.validateCondition(nestedCond);
        if (error) return error;
      }
      return null;
    }

    // Validate condition type
    if ("type" in cond) {
      const type = cond.type as string;
      if (
        type !== "profit_target" &&
        type !== "stop_loss" &&
        type !== "time_based" &&
        type !== "time" &&
        type !== "trailing_stop"
      ) {
        return `Unknown condition type: ${type}`;
      }
    } else if ("indicator" in cond) {
      // Indicator condition
      if (!cond.operator || typeof cond.operator !== "string") {
        return "Indicator condition must have an operator";
      }
      if (cond.value === undefined || cond.value === null) {
        return "Indicator condition must have a value";
      }
    } else {
      return "Condition must have either 'type' or 'indicator'";
    }

    return null;
  }
}

