import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from './context/AppContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import App from './App.jsx';

test('renders the campus life home page', () => {
  render(
    <MemoryRouter>
      <AuthProvider>
        <AppProvider>
          <App />
        </AppProvider>
      </AuthProvider>
    </MemoryRouter>
  );

  expect(
    screen.getByRole('heading', { name: /campus life/i })
  ).toBeInTheDocument();
});
