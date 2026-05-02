import { render, screen, fireEvent } from '@testing-library/react';
import Counter from './Counter';

describe('<Counter />', () => {
  test('renders counter with initial value 0', () => {
    render(<Counter />);
    expect(screen.getByText(/counter 0/i)).toBeInTheDocument();
  });

  test('click increment button increments counter by one', () => {
    render(<Counter />);
    fireEvent.click(screen.getByRole('button', { name: /increment/i }));
    expect(screen.getByText(/counter 1/i)).toBeInTheDocument();
  });

  test('click decrement button decrements counter by one', () => {
    render(<Counter />);
    fireEvent.click(screen.getByRole('button', { name: /decrement/i }));
    expect(screen.getByText(/counter -1/i)).toBeInTheDocument();
  });

  test('multiple increments accumulate correctly', () => {
    render(<Counter />);
    const incrementBtn = screen.getByRole('button', { name: /increment/i });
    fireEvent.click(incrementBtn);
    fireEvent.click(incrementBtn);
    fireEvent.click(incrementBtn);
    expect(screen.getByText(/counter 3/i)).toBeInTheDocument();
  });

  test('increment then decrement returns to 0', () => {
    render(<Counter />);
    fireEvent.click(screen.getByRole('button', { name: /increment/i }));
    fireEvent.click(screen.getByRole('button', { name: /decrement/i }));
    expect(screen.getByText(/counter 0/i)).toBeInTheDocument();
  });
});
