import { ReactElement } from 'react';
import { render } from '@testing-library/react';
import Calculator from '../src/Calculator';

function renderWithProviders(ui: ReactElement) {
  return render(ui);
}

export { renderWithProviders };
