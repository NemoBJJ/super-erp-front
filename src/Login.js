import React, { useState } from 'react';
import './Login.css';

import logo from './assets/logo.png';
import { login } from './services/authService';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  const entrar = async (event) => {
    event.preventDefault();

    setErro('');
    setCarregando(true);

    try {
      const usuario = await login(email, senha);

      onLogin(usuario);
    } catch (error) {
      setErro('Email ou senha inválidos');
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="login-container">
      <form
        className="login-card"
        onSubmit={entrar}
        autoComplete="on"
      >
        <img
          src={logo}
          alt="Logo GesteX"
          className="login-logo"
        />

        <h1>
          GesteX
        </h1>

        <p>
          Sistema Integrado de Gestão Empresarial
        </p>

        <input
          type="email"
          name="email"
          autoComplete="username"
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <input
          type="password"
          name="password"
          autoComplete="current-password"
          placeholder="Senha"
          value={senha}
          onChange={(event) => setSenha(event.target.value)}
          required
        />

        {erro && (
          <div className="login-erro">
            {erro}
          </div>
        )}

        <button
          type="submit"
          disabled={carregando}
        >
          {carregando
            ? 'Entrando...'
            : 'Entrar'}
        </button>
      </form>
    </div>
  );
}

export default Login;