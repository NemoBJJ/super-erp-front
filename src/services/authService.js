const AUTH_URL = process.env.REACT_APP_LOCAL_CHAT === 'true' ? '' :
  window.location.hostname === 'localhost' ||
  window.location.hostname === '127.0.0.1'
    ? 'http://localhost:8087'
    : 'https://auth.neemindev.com';

export async function login(email, senha) {
  const response = await fetch(
    `${AUTH_URL}/api/auth/login`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include',
      body: JSON.stringify({
        email,
        senha
      })
    }
  );

  if (!response.ok) {
    throw new Error('Email ou senha inválidos');
  }

  return response.json();
}

export async function cadastrar(dados) {
  const response = await fetch(
    `${AUTH_URL}/api/auth/cadastro`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include',
      body: JSON.stringify({
        nome: dados.nome,
        nomeEmpresa: dados.nomeEmpresa,
        telefone: dados.telefone,
        email: dados.email,
        senha: dados.senha
      })
    }
  );

  if (!response.ok) {
    const texto = await response.text();
    let detalhe = texto;
    try {
      const erro = JSON.parse(texto);
      detalhe = typeof erro === 'string' ? erro :
        [erro?.message, erro?.mensagem, erro?.error, erro?.detail,
          erro?.errors?.[0]?.defaultMessage].filter(Boolean).join(' ');
    } catch {
      // O cadastro também pode retornar texto simples.
    }

    if (response.status === 409 ||
        (/e-?mail/i.test(detalhe) && /já|cadastrad|existe|exists|em uso|duplic|already|taken/i.test(detalhe))) {
      throw new Error('Este e-mail já está cadastrado. Use outro e-mail ou entre na sua conta.');
    }
    if (response.status === 400 || response.status === 422) {
      if (/e-?mail/i.test(detalhe)) {
        throw new Error('Verifique se o e-mail informado é válido.');
      }
      throw new Error('Confira os dados do cadastro e tente novamente.');
    }
    throw new Error('Não foi possível criar a conta agora. Tente novamente em alguns minutos.');
  }

  return response.json();
}

export async function buscarUsuarioAtual() {
  const response = await fetch(
    `${AUTH_URL}/api/auth/me`,
    {
      method: 'GET',
      credentials: 'include'
    }
  );

  if (!response.ok) {
    return null;
  }

  return response.json();
}

export async function logout() {
  await fetch(
    `${AUTH_URL}/api/auth/logout`,
    {
      method: 'POST',
      credentials: 'include'
    }
  );
}