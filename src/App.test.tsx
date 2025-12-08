    import { render, screen } from '@testing-library/react';
    import { expect, test } from 'vitest';
	import userEvent from '@testing-library/user-event';
    import App from './App'; 

    test('renders Vite and React logos', () => {
      render(<App />);
      const viteLogoElement = screen.getByAltText('Vite logo');
      const reactLogoElement = screen.getByAltText('React logo');
      expect(viteLogoElement).toBeInTheDocument();
      expect(reactLogoElement).toBeInTheDocument();
    });

    // Дополнительный тест, если в App.tsx есть текст "Vite + React"
    test('renders "Vite + React" heading', () => {
      render(<App />);
      const headingElement = screen.getByText(/Vite \+ React/i); // Поиск текста с учетом регистра
      expect(headingElement).toBeInTheDocument();
    });
	
	test('render Counter component', () => {
		render(<App />)
		const counterElement = screen.getByText(/count is/i)
		expect(counterElement).toBeInTheDocument()
	});
