import { chaveLogo, lerLogo, prepararLogo, salvarLogo } from './logoService';

afterEach(() => {
  jest.restoreAllMocks();
  localStorage.clear();
});

test('separa contas e prioriza a empresa', () => {
  const chave = chaveLogo({ id: 1, empresaId: 2 });
  const valor = 'data:image/png;base64,AAAA';
  salvarLogo(chave, valor);
  expect(lerLogo(chaveLogo({ empresa: { id: 2 } }))).toBe(valor);
  expect(lerLogo(chaveLogo({ id: 2 }))).toBeNull();
  expect(lerLogo(chaveLogo({ empresaId: 3 }))).toBeNull();
  expect(() => salvarLogo(chaveLogo({}), valor)).toThrow(/conta/);
  salvarLogo(chave, null);
  expect(lerLogo(chave)).toBeNull();
});

test('trata falha de armazenamento', () => {
  jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error(); });
  expect(() => salvarLogo('teste', 'logo')).toThrow(/espaço/);
});

test('rejeita formato inválido e excesso de tamanho', async () => {
  await expect(prepararLogo({ type: 'image/svg+xml', name: 'a.svg' })).rejects.toThrow(/PNG/);
  await expect(prepararLogo({ type: 'image/png', name: 'a.png', size: 2097153 })).rejects.toThrow(/2 MB/);
});

test('trata falha de decodificação', async () => {
  await expect(prepararLogo(new File(['invalido'], 'a.png', { type: 'image/png' }))).rejects.toThrow(/abrir/);
});
