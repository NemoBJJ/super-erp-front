import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import Login from './Login';

const originalFetch = global.fetch;
afterEach(() => { global.fetch = originalFetch; });

function enviar(senha, confirmar = senha) {
  global.fetch = jest.fn();
  const onLogin = jest.fn();
  render(<Login onLogin={onLogin} />);
  const aviso = 'A senha deve conter no mínimo 8 caracteres.';
  expect(screen.queryByText(aviso)).toBeNull();
  fireEvent.click(screen.getByText(/Não possui/));
  expect(screen.getByText(aviso)).toBeTruthy();
  const campo = screen.getByPlaceholderText('Senha');
  fireEvent.change(campo, { target: { value: senha } });
  fireEvent.change(screen.getByPlaceholderText('Confirmar senha'), { target: { value: confirmar } });
  return () => {
    fireEvent.submit(campo.form);
    return onLogin;
  };
}

test.each([
  ['1234567', '1234567', /mínimo 8/],
  ['12345678', '12345679', /não coincidem/]
])('bloqueia senha inválida %s', (senha, confirmar, mensagem) => {
  enviar(senha, confirmar)();
  expect(screen.getByRole('alert').textContent).toMatch(mensagem);
  expect(global.fetch).not.toHaveBeenCalled();
});

test.each([
  [409, '', /já está cadastrado/],
  [400, '{"mensagem":"Email já existe"}', /já está cadastrado/],
  [422, 'E-mail inválido', /válido/],
  [500, '<html>', /alguns minutos/]
])('explica erro de cadastro %s', async (status, body, mensagem) => {
  const submit = enviar('12345678');
  global.fetch.mockResolvedValue({ status, ok: false, text: async () => body });
  submit();
  expect((await screen.findByRole('alert')).textContent).toMatch(mensagem);
});

test('aceita oito caracteres e conclui o cadastro', async () => {
  const submit = enviar('12345678');
  global.fetch.mockResolvedValue({ ok: true, json: async () => ({ id: 1 }) });
  const onLogin = submit();
  await waitFor(() => expect(onLogin).toHaveBeenCalledWith({ id: 1 }));
});
