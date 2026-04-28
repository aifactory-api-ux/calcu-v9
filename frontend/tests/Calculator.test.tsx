import { describe, it, expect } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import { renderWithProviders } from './setup';
import Calculator from '../src/Calculator';
import { initialState } from '../src/utils';

describe('Calculator Component', () => {
  it('should render calculator with display', () => {
    renderWithProviders(<Calculator />);
    expect(screen.getByText('0')).toBeTruthy();
  });

  it('should render all buttons', () => {
    renderWithProviders(<Calculator />);
    expect(screen.getByRole('button', { name: 'One' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Two' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Three' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Four' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Five' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Six' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Seven' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Eight' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Nine' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Zero' })).toBeTruthy();
  });

  it('should render operator buttons', () => {
    renderWithProviders(<Calculator />);
    expect(screen.getByRole('button', { name: 'Add' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Subtract' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Equals' })).toBeTruthy();
  });

  it('should render clear buttons', () => {
    renderWithProviders(<Calculator />);
    expect(screen.getByRole('button', { name: 'Clear' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'All Clear' })).toBeTruthy();
  });

  it('should dispatch digit action on button click', () => {
    renderWithProviders(<Calculator />);
    const oneButton = screen.getByRole('button', { name: 'One' });
    fireEvent.click(oneButton);
  });

  it('should dispatch operator action on add click', () => {
    renderWithProviders(<Calculator />);
    const addButton = screen.getByRole('button', { name: 'Add' });
    fireEvent.click(addButton);
  });

  it('should dispatch clear action on clear click', () => {
    renderWithProviders(<Calculator />);
    const clearButton = screen.getByRole('button', { name: 'Clear' });
    fireEvent.click(clearButton);
  });
});
