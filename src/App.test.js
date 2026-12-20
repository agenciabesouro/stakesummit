// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders stakesummit title', () => {
    render(<App />);
    const titleElement = screen.getByText(/stakesummit/i);
    expect(titleElement).toBeInTheDocument();
});
