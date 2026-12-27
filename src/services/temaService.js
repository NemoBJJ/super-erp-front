const branco = [255, 255, 255];
const preto = [0, 0, 0];
const misturar = (a, b, peso) => a.map((v, i) => Math.round(v + (b[i] - v) * peso));

function luminancia(rgb) {
  const [r, g, b] = rgb.map(v => v / 255).map(v =>
    v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contraste(a, b) {
  const x = luminancia(a) + 0.05;
  const y = luminancia(b) + 0.05;
  return Math.max(x, y) / Math.min(x, y);
}

export function extrairPaleta(pixels) {
  const grupos = new Map();
  for (let i = 0; i < pixels.length; i += 4) {
    const peso = pixels[i + 3] / 255;
    if (peso < 0.15) continue;
    const cor = [pixels[i], pixels[i + 1], pixels[i + 2]];
    const chave = cor.map(v => v >> 5).join();
    const grupo = grupos.get(chave) || { soma: [0, 0, 0], total: 0 };
    cor.forEach((v, j) => { grupo.soma[j] += v * peso; });
    grupo.total += peso;
    grupos.set(chave, grupo);
  }
  if (!grupos.size) throw new Error('Escolha uma imagem com conteúdo visível.');
  const cores = Array.from(grupos.values(), ({ soma, total }) => {
    const rgb = soma.map(v => Math.round(v / total));
    const amplitude = Math.max(...rgb) - Math.min(...rgb);
    return { rgb, total, pontos: total * (amplitude < 24 ? 0.035 : 1 + amplitude / 255) };
  }).sort((a, b) => b.pontos - a.pontos);
  const primaria = cores[0].rgb;
  const outra = cores.find(({ rgb, pontos }) => pontos >= cores[0].pontos * 0.08 &&
    Math.max(...rgb) - Math.min(...rgb) >= 24 &&
    Math.hypot(...rgb.map((v, i) => v - primaria[i])) > 85);
  const secundaria = outra?.rgb || misturar(primaria, [primaria[2], primaria[0], primaria[1]], 0.3);
  const dominante = cores.reduce((a, b) => a.total >= b.total ? a : b).rgb;
  return { primaria, secundaria, claro: luminancia(dominante) < 0.32 };
}

export async function analisarLogo(src) {
  const imagem = new Image();
  imagem.src = src;
  await imagem.decode();
  const canvas = document.createElement('canvas');
  const escala = Math.min(1, 128 / Math.max(imagem.width, imagem.height));
  canvas.width = Math.max(1, Math.round(imagem.width * escala));
  canvas.height = Math.max(1, Math.round(imagem.height * escala));
  const ctx = canvas.getContext('2d');
  ctx.drawImage(imagem, 0, 0, canvas.width, canvas.height);
  return extrairPaleta(ctx.getImageData(0, 0, canvas.width, canvas.height).data);
}

export function gerarTema({ primaria, secundaria, claro }, modo) {
  const luz = modo === 'auto' ? claro : modo === 'claro';
  const base = luz ? branco : preto;
  const texto = luz ? preto : branco;
  function destaque(cor) {
    let resultado = cor;
    for (let i = 1; contraste(resultado, base) < 6; i++) {
      resultado = misturar(cor, texto, i / 20);
    }
    return resultado;
  }
  return {
    fundo: misturar(base, primaria, 0.12),
    halo: misturar(base, primaria, luz ? 0.36 : 0.29),
    brilho: misturar(base, secundaria, 0.28),
    card: misturar(base, primaria, 0.06),
    reflexo: misturar(base, secundaria, 0.19),
    borda: misturar(base, destaque(primaria), 0.46),
    titulo: misturar(texto, primaria, 0.09),
    texto: misturar(texto, secundaria, 0.18),
    acao: destaque(primaria),
    realce: destaque(secundaria),
    rotulo: base,
    marca: claro ? branco : preto
  };
}

export function estiloTema(marca) {
  if (!marca?.paleta) return {};
  return Object.fromEntries(Object.entries(gerarTema(marca.paleta, marca.modo))
    .map(([nome, rgb]) => ['--tema-' + nome, 'rgb(' + rgb.join(',') + ')']));
}
