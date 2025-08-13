import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from './App';

// Mock fetch for unit testing (Jest/jsdom doesn't support real network calls)
global.fetch = jest.fn();

beforeEach(() => {
  fetch.mockClear();
});

test('renders commission calculator form', () => {
  render(<App />);
  expect(screen.getByTestId('local-sales-input')).toBeInTheDocument();
  expect(screen.getByTestId('foreign-sales-input')).toBeInTheDocument();
  expect(screen.getByTestId('average-sale-input')).toBeInTheDocument();
  expect(screen.getByTestId('calculate-button')).toBeInTheDocument();
});

test('calculates commission correctly', async () => {
  // Mock API response for unit testing
  fetch.mockResolvedValueOnce({
    ok: true,
    json: async () => ({
      fCamaraCommissionAmount: 550,
      competitorCommissionAmount: 95.5
    }),
  });

  render(<App />);
  
  // Fill in the form with README example values
  fireEvent.change(screen.getByTestId('local-sales-input'), { target: { value: '10' } });
  fireEvent.change(screen.getByTestId('foreign-sales-input'), { target: { value: '10' } });
  fireEvent.change(screen.getByTestId('average-sale-input'), { target: { value: '100' } });
  
  // Click calculate button
  fireEvent.click(screen.getByTestId('calculate-button'));
  
  // Wait for results
  await waitFor(() => {
    expect(screen.getByTestId('fcamara-result')).toHaveTextContent('£550');
  });
  
  await waitFor(() => {
    expect(screen.getByTestId('competitor-result')).toHaveTextContent('£95.50');
  });
});
