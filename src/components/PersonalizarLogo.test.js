import { render, screen, fireEvent } from '@testing-library/react';
import PersonalizarLogo from './PersonalizarLogo';
import { prepararLogo } from '../services/logoService';

jest.mock('../services/logoService', () => ({
  ...jest.requireActual('../services/logoService'),
  prepararLogo: jest.fn()
}));

jest.mock('../services/temaService', () => ({
  ...jest.requireActual('../services/temaService'),
  analisarLogo: async () => ({ primaria: [0, 90, 220], secundaria: [0, 160, 90], claro: true })
}));

afterEach(() => localStorage.clear());

const clicar = name => fireEvent.click(screen.getByRole('button', { name }));
const abrir = () => clicar('Personalizar logomarca');

async function selecionar(valor) {
  prepararLogo.mockResolvedValueOnce(valor);
  fireEvent.change(screen.getByLabelText('Arquivo da logomarca'), { target: { files: [{}] } });
  await screen.findByText('Substituir imagem');
  expect(screen.getByAltText('Logomarca da empresa')).toHaveAttribute('src', valor);
}

test('prévia, cancelamento, confirmação, recarga, substituição e remoção', async () => {
  const painel = <PersonalizarLogo chave="teste" />;
  const tela = render(painel);
  const imagem = 'data:image/png;base64,AAAA';
  abrir();
  await selecionar(imagem);
  clicar('Cancelar');
  expect(localStorage.getItem('teste')).toBeNull();
  expect(screen.getByAltText('Logo GesteX')).toBeVisible();
  abrir();
  await selecionar(imagem);
  clicar('Salvar');
  tela.unmount();
  render(painel);
  expect(screen.getByAltText('Logomarca da empresa')).toHaveAttribute('src', imagem);
  expect(screen.getByText('GesteX')).toHaveClass('marca-gestex');
  abrir();
  await selecionar(imagem + 'BBBB');
  clicar('Salvar');
  expect(JSON.parse(localStorage.getItem('teste')).imagem).toBe(imagem + 'BBBB');
  abrir();
  clicar('Remover logomarca');
  clicar('Salvar');
  expect(screen.getByAltText('Logo GesteX')).toBeVisible();
  expect(localStorage.getItem('teste')).toBeNull();
});

test('alterna modos sem modal, restaura ao cancelar e salva a paleta localmente', async () => {
  const { container } = render(<PersonalizarLogo chave="teste" />);
  const fundo = () => container.firstChild.style.getPropertyValue('--tema-fundo');
  abrir();
  await selecionar('data:image/png;base64,AAAA');
  expect(container.querySelector('dialog')).toBeNull();
  const tema = screen.getByLabelText('Tema');
  expect(tema).toHaveValue('auto');
  const claro = fundo();
  fireEvent.change(tema, { target: { value: 'escuro' } });
  expect(fundo()).not.toBe(claro);
  const escuro = fundo();
  clicar('Salvar');
  expect(JSON.parse(localStorage.getItem('teste'))).toMatchObject({
    modo: 'escuro', versao: 1, paleta: { primaria: [0, 90, 220] }
  });
  abrir();
  fireEvent.change(screen.getByLabelText('Tema'), { target: { value: 'claro' } });
  expect(fundo()).toBe(claro);
  clicar('Cancelar');
  expect(fundo()).toBe(escuro);
  abrir();
  clicar('Remover logomarca');
  expect(fundo()).toBe('');
  clicar('Cancelar');
  expect(fundo()).toBe(escuro);
});
