import React, { useState } from 'react';
import './Login.css';

import logo from './assets/logo.png';
import { login, cadastrar } from './services/authService';

const avisoSenha = 'A senha deve conter no mínimo 8 caracteres.';

function Login({ onLogin }) {
  const [modo, setModo] = useState('login');

  const [nome, setNome] = useState('');
  const [nomeEmpresa, setNomeEmpresa] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');

  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  const redirecionarDepoisDoLogin = (usuario) => {
    const params = new URLSearchParams(window.location.search);
    const redirect = params.get('redirect');

    const destinos = {
      estoque: 'https://estoque.neemindev.com',
      financeiro: 'https://financeiro.neemindev.com',
      pessoal: 'https://pessoal.neemindev.com',
      servicos: 'https://servicos.neemindev.com',
      notaservico: 'https://notaservico.neemindev.com',
      notaproduto: 'https://notaproduto.neemindev.com'
    };

    if (redirect && destinos[redirect]) {
      window.location.href = destinos[redirect];
      return;
    }

    onLogin(usuario);
  };

  const entrar = async (event) => {
    event.preventDefault();

    setErro('');
    setCarregando(true);

    try {
      const usuario = await login(email, senha);
      redirecionarDepoisDoLogin(usuario);
    } catch (error) {
      setErro('Email ou senha inválidos');
    } finally {
      setCarregando(false);
    }
  };

  const criarConta = async (event) => {
    event.preventDefault();

    setErro('');

    if (senha.length < 8) {
      setErro(avisoSenha);
      return;
    }

    if (senha !== confirmarSenha) {
      setErro('As senhas não coincidem');
      return;
    }

    setCarregando(true);

    try {
      const usuario = await cadastrar({
        nome,
        nomeEmpresa,
        telefone,
        email,
        senha
      });

      redirecionarDepoisDoLogin(usuario);
    } catch (error) {
      setErro(error instanceof TypeError
        ? 'Verifique sua conexão e tente novamente.'
        : error.message || 'Não foi possível criar a conta. Tente novamente.');
    } finally {
      setCarregando(false);
    }
  };

  const alternarModo = () => {
    setErro('');

    if (modo === 'login') {
      setModo('cadastro');
    } else {
      setModo('login');
    }
  };

  return (
    <div className="login-container">
      <form
        className="login-card"
        onSubmit={modo === 'login' ? entrar : criarConta}
        autoComplete="on"
      >
        <img
          src={logo}
          alt="Logo GesteX"
          className="login-logo"
        />

        <h1>GesteX</h1>

        <p>
          {modo === 'login'
            ? 'Sistema Integrado de Gestão Empresarial'
            : 'Crie sua conta para testar o GesteX'}
        </p>

        {modo === 'cadastro' && (
          <>
            <input
              type="text"
              name="nome"
              placeholder="Seu nome"
              value={nome}
              onChange={(event) => setNome(event.target.value)}
              required
            />

            <input
              type="text"
              name="nomeEmpresa"
              placeholder="Nome da empresa ou negócio"
              value={nomeEmpresa}
              onChange={(event) => setNomeEmpresa(event.target.value)}
              required
            />

            <input
              type="tel"
              name="telefone"
              autoComplete="tel"
              placeholder="WhatsApp / telefone"
              value={telefone}
              onChange={(event) => setTelefone(event.target.value)}
              required
            />
          </>
        )}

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
          autoComplete={
            modo === 'login'
              ? 'current-password'
              : 'new-password'
          }
          placeholder="Senha"
          aria-describedby={modo === 'cadastro' ? 'aviso-senha' : undefined}
          value={senha}
          onChange={(event) => setSenha(event.target.value)}
          required
        />

        {modo === 'cadastro' && (
          <small id="aviso-senha">{avisoSenha}</small>
        )}

        {modo === 'cadastro' && (
          <input
            type="password"
            name="confirmarSenha"
            autoComplete="new-password"
            placeholder="Confirmar senha"
            value={confirmarSenha}
            onChange={(event) =>
              setConfirmarSenha(event.target.value)
            }
            required
          />
        )}

        {erro && (
          <div className="login-erro" role="alert">
            {erro}
          </div>
        )}

        <button
          type="submit"
          disabled={carregando}
        >
          {carregando
            ? 'Aguarde...'
            : modo === 'login'
              ? 'Entrar'
              : 'Criar conta'}
        </button>

        <button
          type="button"
          className="login-link-button"
          onClick={alternarModo}
        >
          {modo === 'login'
            ? 'Não possui uma conta? Criar conta'
            : 'Já possui uma conta? Entrar'}
        </button>
      </form>
    </div>
  );
}

export default Login;