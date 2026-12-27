const tipos = ['image/png', 'image/jpeg', 'image/webp'];

export function chaveLogo(usuario) {
  const empresa = usuario.empresaId ?? usuario.idEmpresa ?? usuario.empresa?.id;
  const pessoa = usuario.usuarioId ?? usuario.idUsuario ?? usuario.id ?? usuario.email ?? usuario.sub;
  const valido = valor => ['string', 'number'].includes(typeof valor) && String(valor).trim();
  if (valido(empresa)) return 'gestex:logo:empresa:' + empresa;
  if (valido(pessoa)) return 'gestex:logo:usuario:' + pessoa;
  return null;
}

export function lerLogo(chave) {
  return lerMarca(chave)?.imagem ?? null;
}

export function lerMarca(chave) {
  if (!chave) return null;
  try {
    const valor = localStorage.getItem(chave);
    if (!valor) return null;
    const marca = valor.startsWith('data:') ? { imagem: valor, modo: 'auto' } : JSON.parse(valor);
    if (!/^data:image\/(png|webp|jpeg);base64,/.test(marca.imagem)) return null;
    const { paleta, modo } = marca;
    const cor = rgb => Array.isArray(rgb) && rgb.length === 3 &&
      rgb.every(v => Number.isInteger(v) && v >= 0 && v <= 255);
    if (marca.versao === 1 && ['auto', 'claro', 'escuro'].includes(modo) &&
      typeof paleta?.claro === 'boolean' && cor(paleta.primaria) && cor(paleta.secundaria)) return marca;
    return { imagem: marca.imagem, modo: 'auto' };
  } catch {
    return null;
  }
}

export function salvarLogo(chave, valor) {
  if (!chave) throw new Error('Não foi possível identificar sua conta.');
  try {
    if (valor) localStorage.setItem(chave, typeof valor === 'string'
      ? valor : JSON.stringify({ ...valor, versao: 1 }));
    else localStorage.removeItem(chave);
  } catch {
    throw new Error('Não foi possível salvar. Verifique o espaço e as permissões do navegador.');
  }
}

export async function prepararLogo(arquivo) {
  if (!tipos.includes(arquivo.type) || !/\.(png|jpe?g|webp)$/i.test(arquivo.name)) {
    throw new Error('Selecione um arquivo PNG, JPG, JPEG ou WEBP.');
  }
  if (arquivo.size > 2 * 1024 * 1024) throw new Error('O arquivo excede 2 MB.');
  try {
    const imagem = new Image();
    const url = URL.createObjectURL(arquivo);
    try {
      imagem.src = url;
      await imagem.decode();
      const escala = Math.min(1, 800 / imagem.naturalWidth, 800 / imagem.naturalHeight);
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(imagem.naturalWidth * escala));
      canvas.height = Math.max(1, Math.round(imagem.naturalHeight * escala));
      canvas.getContext('2d').drawImage(imagem, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL('image/webp', 0.94);
    } finally {
      URL.revokeObjectURL(url);
    }
  } catch {
    throw new Error('Não foi possível abrir a imagem. Escolha outro arquivo.');
  }
}
