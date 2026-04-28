import { describe, it, expect } from 'vitest';
import {
  initialState,
  handleDigit,
  handleOperator,
  handleEquals,
  handleClear,
  handleDecimal,
  performCalculation,
  formatResult,
  calculateFromString,
} from '../src/utils';
import { CalculatorState } from '../src/types';

describe('initialState', () => {
  it('should have correct initial values', () => {
    expect(initialState.currentValue).toBe('0');
    expect(initialState.previousValue).toBe('');
    expect(initialState.operator).toBeNull();
    expect(initialState.displayValue).toBe('0');
    expect(initialState.waitingForOperand).toBe(false);
  });
});

describe('handleDigit', () => {
  it('should replace current value when waitingForOperand is true', () => {
    const state: CalculatorState = { ...initialState, waitingForOperand: true };
    const result = handleDigit(state, '5');
    expect(result.currentValue).toBe('5');
    expect(result.displayValue).toBe('5');
    expect(result.waitingForOperand).toBe(false);
  });

  it('should append digit when current value is 0', () => {
    const result = handleDigit(initialState, '5');
    expect(result.currentValue).toBe('5');
    expect(result.displayValue).toBe('5');
  });

  it('should append digit when current value is not 0', () => {
    const state: CalculatorState = { ...initialState, currentValue: '5', displayValue: '5' };
    const result = handleDigit(state, '3');
    expect(result.currentValue).toBe('53');
    expect(result.displayValue).toBe('53');
  });
});

describe('handleOperator', () => {
  it('should set operator and previousValue on first operator press', () => {
    const state: CalculatorState = { ...initialState, currentValue: '10', displayValue: '10' };
    const result = handleOperator(state, '+');
    expect(result.previousValue).toBe('10');
    expect(result.operator).toBe('+');
    expect(result.waitingForOperand).toBe(true);
  });

  it('should perform calculation when operator pressed after value input', () => {
    const state: CalculatorState = {
      ...initialState,
      previousValue: '10',
      operator: '+',
      currentValue: '5',
      displayValue: '5',
      waitingForOperand: false,
    };
    const result = handleOperator(state, '-');
    expect(result.previousValue).toBe('15');
    expect(result.operator).toBe('-');
    expect(result.currentValue).toBe('15');
    expect(result.waitingForOperand).toBe(true);
  });
});

describe('handleEquals', () => {
  it('should return state unchanged when no operator', () => {
    const result = handleEquals(initialState);
    expect(result).toEqual(initialState);
  });

  it('should perform calculation and clear operator', () => {
    const state: CalculatorState = {
      ...initialState,
      previousValue: '10',
      operator: '+',
      currentValue: '5',
      displayValue: '5',
      waitingForOperand: false,
    };
    const result = handleEquals(state);
    expect(result.displayValue).toBe('15');
    expect(result.currentValue).toBe('15');
    expect(result.operator).toBeNull();
    expect(result.previousValue).toBe('');
  });

  it('should do nothing when previousValue is empty', () => {
    const state: CalculatorState = { ...initialState, operator: '+' };
    const result = handleEquals(state);
    expect(result).toEqual(state);
  });
});

describe('handleClear', () => {
  it('should reset state to initialState', () => {
    const state: CalculatorState = {
      currentValue: '999',
      previousValue: '100',
      operator: '+' as const,
      displayValue: '999',
      waitingForOperand: true,
    };
    const result = handleClear(state);
    expect(result).toEqual(initialState);
  });
});

describe('handleDecimal', () => {
  it('should add decimal when waitingForOperand is true', () => {
    const state: CalculatorState = { ...initialState, waitingForOperand: true };
    const result = handleDecimal(state);
    expect(result.currentValue).toBe('0.');
    expect(result.displayValue).toBe('0.');
    expect(result.waitingForOperand).toBe(false);
  });

  it('should not add decimal if already present', () => {
    const state: CalculatorState = { ...initialState, currentValue: '5.5', displayValue: '5.5' };
    const result = handleDecimal(state);
    expect(result).toEqual(state);
  });

  it('should append decimal to current value', () => {
    const state: CalculatorState = { ...initialState, currentValue: '5', displayValue: '5' };
    const result = handleDecimal(state);
    expect(result.currentValue).toBe('5.');
    expect(result.displayValue).toBe('5.');
  });
});

describe('performCalculation', () => {
  it('should add two numbers', () => {
    expect(performCalculation(10, 5, '+')).toBe(15);
  });

  it('should subtract two numbers', () => {
    expect(performCalculation(10, 5, '-')).toBe(5);
  });
});

describe('formatResult', () => {
  it('should format integer as string', () => {
    expect(formatResult(15)).toBe('15');
  });

  it('should format float with precision', () => {
    expect(formatResult(0.1 + 0.2)).toBe('0.3');
  });

  it('should handle large numbers', () => {
    expect(formatResult(1000000)).toBe('1000000');
  });
});

describe('calculateFromString', () => {
  it('should return currentValue when no operator', () => {
    const state: CalculatorState = { ...initialState, currentValue: '42', displayValue: '42' };
    expect(calculateFromString(state)).toBe(42);
  });

  it('should perform calculation when operator exists', () => {
    const state: CalculatorState = {
      ...initialState,
      previousValue: '10',
      operator: '+',
      currentValue: '5',
      displayValue: '5',
    };
    expect(calculateFromString(state)).toBe(15);
  });
});
