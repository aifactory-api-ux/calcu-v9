import React, { useReducer } from 'react';
import { CalculatorState } from './types';
import {
  initialState,
  handleDigit,
  handleOperator,
  handleEquals,
  handleClear,
  handleDecimal,
} from './utils';

type Action =
  | { type: 'digit'; payload: string }
  | { type: 'operator'; payload: '+' | '-' }
  | { type: 'equals' }
  | { type: 'clear' }
  | { type: 'decimal' };

function reducer(state: CalculatorState, action: Action): CalculatorState {
  switch (action.type) {
    case 'digit':
      return handleDigit(state, action.payload);
    case 'operator':
      return handleOperator(state, action.payload);
    case 'equals':
      return handleEquals(state);
    case 'clear':
      return handleClear(state);
    case 'decimal':
      return handleDecimal(state);
    default:
      return state;
  }
}

const Calculator: React.FC = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleButtonClick = (value: string) => {
    if (value >= '0' && value <= '9') {
      dispatch({ type: 'digit', payload: value });
    } else if (value === '+' || value === '-') {
      dispatch({ type: 'operator', payload: value });
    } else if (value === '=') {
      dispatch({ type: 'equals' });
    } else if (value === 'C' || value === 'AC') {
      dispatch({ type: 'clear' });
    } else if (value === '.') {
      dispatch({ type: 'decimal' });
    }
  };

  return (
    <>
      <div className="display">
        <div className="display-previous">
          {state.previousValue && state.operator
            ? `${state.previousValue} ${state.operator}`
            : ''}
        </div>
        <div className="display-value">{state.displayValue}</div>
      </div>
      <div className="buttons">
        <button
          className="button button-clear"
          onClick={() => handleButtonClick('C')}
          aria-label="Clear"
        >
          C
        </button>
        <button
          className="button button-clear"
          onClick={() => handleButtonClick('AC')}
          aria-label="All Clear"
        >
          AC
        </button>
        <button
          className="button button-operator"
          onClick={() => handleButtonClick('-')}
          aria-label="Subtract"
        >
          -
        </button>
        <button
          className="button button-operator"
          onClick={() => handleButtonClick('+')}
          aria-label="Add"
        >
          +
        </button>
        <button
          className="button button-number"
          onClick={() => handleButtonClick('7')}
          aria-label="Seven"
        >
          7
        </button>
        <button
          className="button button-number"
          onClick={() => handleButtonClick('8')}
          aria-label="Eight"
        >
          8
        </button>
        <button
          className="button button-number"
          onClick={() => handleButtonClick('9')}
          aria-label="Nine"
        >
          9
        </button>
        <button
          className="button button-equals"
          onClick={() => handleButtonClick('=')}
          aria-label="Equals"
        >
          =
        </button>
        <button
          className="button button-number"
          onClick={() => handleButtonClick('4')}
          aria-label="Four"
        >
          4
        </button>
        <button
          className="button button-number"
          onClick={() => handleButtonClick('5')}
          aria-label="Five"
        >
          5
        </button>
        <button
          className="button button-number"
          onClick={() => handleButtonClick('6')}
          aria-label="Six"
        >
          6
        </button>
        <button
          className="button button-number"
          onClick={() => handleButtonClick('1')}
          aria-label="One"
        >
          1
        </button>
        <button
          className="button button-number"
          onClick={() => handleButtonClick('2')}
          aria-label="Two"
        >
          2
        </button>
        <button
          className="button button-number"
          onClick={() => handleButtonClick('3')}
          aria-label="Three"
        >
          3
        </button>
        <button
          className="button button-number"
          onClick={() => handleButtonClick('0')}
          aria-label="Zero"
        >
          0
        </button>
        <button
          className="button button-number"
          onClick={() => handleButtonClick('.')}
          aria-label="Decimal"
        >
          .
        </button>
      </div>
    </>
  );
};

export default Calculator;