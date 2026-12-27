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
    let mensagem =
      'Não foi possível criar a conta';

    try {
      const erro = await response.json();

      mensagem =
        erro.message ||
        erro.mensagem ||
        mensagem;
    } catch {
      // mantém a mensagem padrão
    }

    throw new Error(mensagem);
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