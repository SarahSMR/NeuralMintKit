// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders NeuralMintKit title', () => {
    render(<App />);
    const titleElement = screen.getByText(/NeuralMintKit/i);
    expect(titleElement).toBeInTheDocument();
});
