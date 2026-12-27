import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { buscarUsuarioAtual } from './services/authService';

jest.mock('./services/authService', () => ({ buscarUsuarioAtual: jest.fn() }));
const previousFetch = global.fetch;
const previousMedia = window.matchMedia;
const previousScroll = Element.prototype.scrollIntoView;

beforeEach(() => {
  window.matchMedia = jest.fn(() => ({ matches: false }));
  Element.prototype.scrollIntoView = jest.fn();
});
afterEach(() => {
  global.fetch = previousFetch;
  window.matchMedia = previousMedia;
  Element.prototype.scrollIntoView = previousScroll;
});

test('login sem chat quando nao ha sessao', async () => {
  buscarUsuarioAtual.mockResolvedValue(null);
  render(<App />);
  expect(await screen.findByRole('button', { name: 'Entrar' })).toBeInTheDocument();
  expect(screen.queryByText(/Perguntar ao GesteX/)).toBeNull();
});

test('o chat envia a pergunta por HTTPS com a sessao do dashboard', async () => {
  buscarUsuarioAtual.mockResolvedValue({usuarioId: 21, empresaId: 8, role: 'USER'});
  global.fetch = jest.fn().mockResolvedValue({
    status: 200, json: async () => ({answer: 'Resposta simulada', mode: 'OpenAI'})
  });
  render(<App />);
  fireEvent.click(await screen.findByText(/Perguntar ao GesteX/));
  expect(screen.queryByText(/saldo financeiro/)).toBeNull();
  fireEvent.change(screen.getByLabelText('Pergunta'), {target: {value: 'Oi'}});
  fireEvent.click(screen.getByLabelText('Enviar'));
  expect(await screen.findByText('Resposta simulada')).toBeInTheDocument();
  const [url, options] = global.fetch.mock.calls[0];
  expect(url).toBe('https://auth.neemindev.com/api/ai/chat');
  expect(options.credentials).toBe('include');
  expect(JSON.parse(options.body)).toEqual({question:'Oi', usuarioId:21, empresaId:8, previous:[]});
});