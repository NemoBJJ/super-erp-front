const AUTH_URL =
  window.location.hostname === 'localhost' ||
  window.location.hostname === '127.0.0.1'
    ? 'http://localhost:8087'
    : 'https://auth.neemindev.com';

export async function login(email, senha) {
  const response = await fetch(`${AUTH_URL}/api/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    credentials: 'include',
    body: JSON.stringify({
      email,
      senha
    })
  });

  if (!response.ok) {
    throw new Error('Email ou senha inválidos');
  }

  return response.json();
}

export async function buscarUsuarioAtual() {
  const response = await fetch(`${AUTH_URL}/api/auth/me`, {
    method: 'GET',
    credentials: 'include'
  });

  if (!response.ok) {
    return null;
  }

  return response.json();
}

export async function logout() {
  await fetch(`${AUTH_URL}/api/auth/logout`, {
    method: 'POST',
    credentials: 'include'
  });
}