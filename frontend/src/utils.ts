import { CalculatorState } from './types';

export const initialState: CalculatorState = {
  currentValue: '0',
  previousValue: '',
  operator: null,
  displayValue: '0',
  waitingForOperand: false,
};

export function handleDigit(state: CalculatorState, digit: string): CalculatorState {
  if (state.waitingForOperand) {
    return {
      ...state,
      currentValue: digit,
      displayValue: digit,
      waitingForOperand: false,
    };
  }
  const newValue = state.currentValue === '0' ? digit : state.currentValue + digit;
  return {
    ...state,
    currentValue: newValue,
    displayValue: newValue,
  };
}

export function handleOperator(state: CalculatorState, nextOperator: '+' | '-'): CalculatorState {
  const inputValue = parseFloat(state.currentValue);
  if (state.operator && !state.waitingForOperand) {
    const prevValue = parseFloat(state.previousValue);
    const result = performCalculation(prevValue, inputValue, state.operator);
    return {
      currentValue: formatResult(result),
      previousValue: formatResult(result),
      operator: nextOperator,
      displayValue: formatResult(result),
      waitingForOperand: true,
    };
  }
  return {
    ...state,
    previousValue: state.currentValue,
    operator: nextOperator,
    waitingForOperand: true,
  };
}

export function handleEquals(state: CalculatorState): CalculatorState {
  if (!state.operator || !state.previousValue) {
    return state;
  }
  const prevValue = parseFloat(state.previousValue);
  const currentValue = parseFloat(state.currentValue);
  const result = performCalculation(prevValue, currentValue, state.operator);
  return {
    currentValue: formatResult(result),
    previousValue: '',
    operator: null,
    displayValue: formatResult(result),
    waitingForOperand: true,
  };
}

export function handleClear(_state: CalculatorState): CalculatorState {
  return initialState;
}

export function handleDecimal(state: CalculatorState): CalculatorState {
  if (state.waitingForOperand) {
    return {
      ...state,
      currentValue: '0.',
      displayValue: '0.',
      waitingForOperand: false,
    };
  }
  if (state.currentValue.includes('.')) {
    return state;
  }
  return {
    ...state,
    currentValue: state.currentValue + '.',
    displayValue: state.currentValue + '.',
  };
}

export function performCalculation(
  operand1: number,
  operand2: number,
  operator: '+' | '-'
): number {
  if (operator === '+') {
    return operand1 + operand2;
  }
  return operand1 - operand2;
}

export function formatResult(value: number): string {
  if (Number.isInteger(value)) {
    return value.toString();
  }
  const fixed = parseFloat(value.toPrecision(12));
  return fixed.toString();
}

export function calculateFromString(state: CalculatorState): number {
  if (!state.operator || !state.previousValue) {
    return parseFloat(state.currentValue);
  }
  const prevValue = parseFloat(state.previousValue);
  const currentValue = parseFloat(state.currentValue);
  return performCalculation(prevValue, currentValue, state.operator);
}