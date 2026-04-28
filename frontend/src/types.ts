export interface CalculationRequest {
  operation: 'add' | 'subtract';
  operand1: number;
  operand2: number;
}

export interface CalculationResponse {
  result: number;
}

export interface AuthRequest {
  username: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface CalculationRecord {
  id: string;
  userId: string;
  operation: 'add' | 'subtract';
  operand1: number;
  operand2: number;
  result: number;
  createdAt: string;
}

export type CalculatorAction =
  | { type: 'digit'; payload: string }
  | { type: 'operator'; payload: '+' | '-' }
  | { type: 'equals' }
  | { type: 'clear' }
  | { type: 'decimal' };

export interface CalculatorState {
  currentValue: string;
  previousValue: string;
  operator: '+' | '-' | null;
  displayValue: string;
  waitingForOperand: boolean;
}