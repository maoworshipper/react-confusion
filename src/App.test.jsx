import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

const visit = (path) => {
  window.history.pushState({}, '', path);
  return render(<App />);
};

test.each([
  ['/home', 'Uthappizza'],
  ['/aboutus', 'Corporate Leadership'],
  ['/menu', 'Zucchipakoda'],
  ['/contactus', 'Location Information'],
  ['/no-existe', 'Uthappizza'],
])('muestra la página %s', (path, text) => {
  visit(path);
  expect(screen.getAllByText(text).length).toBeGreaterThan(0);
});

test('un plato inexistente vuelve al menú', () => {
  visit('/menu/99');
  expect(window.location.pathname).toBe('/menu');
});

test('el formulario de comentarios valida el nombre antes de enviar', async () => {
  const user = userEvent.setup();
  const alert = vi.spyOn(window, 'alert').mockImplementation(() => {});
  visit('/menu/0');

  await user.click(screen.getByRole('button', { name: /submit comment/i }));
  await user.click(screen.getByRole('button', { name: /^submit$/i }));
  expect(screen.getByText('Required')).toBeInTheDocument();
  expect(alert).not.toHaveBeenCalled();

  await user.type(screen.getByLabelText('Your Name'), 'Ana Maria');
  await user.click(screen.getByRole('button', { name: /^submit$/i }));
  expect(alert).toHaveBeenCalledWith(expect.stringContaining('Ana Maria'));
});
