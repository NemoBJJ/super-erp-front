import { contraste, extrairPaleta, gerarTema } from './temaService';

test('ignora transparência e reduz o peso do branco', () => {
  const azul = [10, 70, 210];
  const paleta = extrairPaleta([255,255,255,255, 255,255,255,255, ...azul,255, 0,255,0,0, 240,30,10,180]);
  expect(paleta.primaria).toEqual(azul);
  expect(paleta.secundaria).toEqual([240,30,10]);
  expect(() => extrairPaleta([0,0,0,0])).toThrow(/visível/);
});

test.each([[0,0,0], [255,255,255], [255,0,0], [0,255,0], [0,0,255], [255,255,0]])(
  'contraste para rgb(%i,%i,%i)', (r,g,b) => {
    const paleta = extrairPaleta([r,g,b,255]);
    for (const modo of ['auto', 'claro', 'escuro']) {
      const t = gerarTema(paleta, modo);
      for (const fundo of [t.fundo, t.halo, t.brilho, t.card, t.reflexo]) {
        for (const texto of [t.titulo, t.texto]) {
          expect(contraste(texto, fundo)).toBeGreaterThanOrEqual(4.5);
        }
      }
      for (const acao of [t.acao, t.realce]) {
        expect(contraste(t.rotulo, acao)).toBeGreaterThanOrEqual(4.5);
      }
    }
  }
);
