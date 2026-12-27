import Assistente from './components/Assistente';
import React, { useEffect, useState } from 'react';
import './App.css';
import PersonalizarLogo from './components/PersonalizarLogo';
import { chaveLogo } from './services/logoService';
import AgendaPrincipal from './components/AgendaPrincipal';
import Login from './Login';
import Tutoriais from './components/Tutoriais';
import { buscarUsuarioAtual, logout } from './services/authService';
import { Package, Users, Wallet, CalendarClock, FileText, Receipt, CalendarRange } from 'lucide-react';

const sistemas = [
  {
    nome: 'Estoque',
    descricao: 'produtos, vendas, estoque, histórico',
    icone: Package,
    cor: '#17a2b8',
    url: 'https://estoque.neemindev.com'
  },
  {
    nome: 'Recursos Humanos',
    descricao: 'funcionários, folhas de pagamento, Notas, Impostos',
    icone: Users,
    cor: '#28a745',
    url: 'https://pessoal.neemindev.com'
  },
  {
    nome: 'Financeiro',
    descricao: 'Dashboards: Receitas, Despesas, relatórios',
    icone: Wallet,
    cor: '#ffc107',
    url: 'https://financeiro.neemindev.com'
  },
  {
    nome: 'Serviços',
    descricao: 'agendamentos, gestão de serviços, métricas',
    icone: CalendarClock,
    cor: '#8b5cf6',
    url: 'https://servicos.neemindev.com'
  },
  {
    nome: 'Nota Fiscal (NFSe)',
    descricao: 'emissão de notas de SERVIÇO, consulta, DANFSe',
    icone: FileText,
    cor: '#4f46e5',
    url: 'https://notaservico.neemindev.com'
  },
  {
    nome: 'Nota Fiscal (NFCe)',
    descricao: 'emissão de notas de PRODUTO, DANFE, QR Code',
    icone: Receipt,
    cor: '#10b981',
    url: 'https://notaproduto.neemindev.com'
  }
];

function App() {
  const [paginaAtual, setPaginaAtual] = useState('home');
  const [eventoInstalacao, setEventoInstalacao] = useState(null);
  const [pwaInstalado, setPwaInstalado] = useState(false);
  const [usuario, setUsuario] = useState(null);
  const [verificandoSessao, setVerificandoSessao] = useState(true);

  useEffect(() => {
    const verificarSessao = async () => {
      try {
        const usuarioAtual = await buscarUsuarioAtual();
        setUsuario(usuarioAtual);
      } catch (error) {
        setUsuario(null);
      } finally {
        setVerificandoSessao(false);
      }
    };
    verificarSessao();
  }, []);

  useEffect(() => {
    const verificarSeEstaInstalado = () => {
      const executandoComoApp = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
      setPwaInstalado(executandoComoApp);
    };

    verificarSeEstaInstalado();

    const capturarEventoInstalacao = (event) => {
      event.preventDefault();
      setEventoInstalacao(event);
    };

    const confirmarInstalacao = () => {
      setPwaInstalado(true);
      setEventoInstalacao(null);
    };

    const mediaQuery = window.matchMedia('(display-mode: standalone)');
    const verificarMudancaDeModo = (event) => {
      if (event.matches) {
        setPwaInstalado(true);
        setEventoInstalacao(null);
      }
    };

    window.addEventListener('beforeinstallprompt', capturarEventoInstalacao);
    window.addEventListener('appinstalled', confirmarInstalacao);

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', verificarMudancaDeModo);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', capturarEventoInstalacao);
      window.removeEventListener('appinstalled', confirmarInstalacao);
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', verificarMudancaDeModo);
      }
    };
  }, []);

  const abrirJanela = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const instalarGesteX = async () => {
    if (!eventoInstalacao) {
      return;
    }
    try {
      await eventoInstalacao.prompt();
      const escolha = await eventoInstalacao.userChoice;
      if (escolha.outcome === 'accepted') {
        setPwaInstalado(true);
      }
      setEventoInstalacao(null);
    } catch (error) {
      console.error('Não foi possível iniciar a instalação:', error);
    }
  };

  const sair = async () => {
    try {
      await logout();
    } finally {
      setUsuario(null);
      setPaginaAtual('home');
    }
  };

  if (verificandoSessao) {
    return null;
  }

  if (!usuario) {
    return (
      <Login onLogin={(usuarioLogado) => {
        setUsuario(usuarioLogado);
        setPaginaAtual('home');
      }} />
    );
  }

  if (paginaAtual === 'agenda') {
    return (
      <AgendaPrincipal onVoltar={() => setPaginaAtual('home')} />
    );
  }

  if (paginaAtual === 'tutoriais') {
    return (
      <Tutoriais onVoltar={() => setPaginaAtual('home')} />
    );
  }

  return (
    <PersonalizarLogo key={chaveLogo(usuario)} chave={chaveLogo(usuario)}>
      <Assistente usuario={usuario} />
      <p className="dashboard-subtitle">Sistema Integrado de Gestão Empresarial</p>

      {!pwaInstalado && eventoInstalacao && (
        <button type="button" className="btn-instalar-pwa" onClick={instalarGesteX}>
          <span className="btn-instalar-icone">📲</span>
          <span className="btn-instalar-texto">
            <strong>Instalar GesteX</strong>
            <small>Adicionar à tela inicial</small>
          </span>
        </button>
      )}

      <div className="cards-grid">
        {sistemas.map((sistema) => {
          const Icone = sistema.icone;
          return (
            <div
              key={sistema.nome}
              className="card"
              style={{ borderTopColor: `var(--tema-acao, ${sistema.cor})`, cursor: 'pointer' }}
              onClick={() => abrirJanela(sistema.url)}
            >
              <div className="card-icon">
                <Icone size={46} strokeWidth={2} />
              </div>
              <h2>{sistema.nome}</h2>
              <p>{sistema.descricao}</p>
              <button type="button" className="btn-acessar" style={{ backgroundColor: sistema.cor }}>
                Acessar →
              </button>
            </div>
          );
        })}

        {/* CARD AGENDA DE EVENTOS */}
        <div
          className="card"
          style={{ borderTopColor: 'var(--tema-acao, #6c757d)', cursor: 'pointer' }}
          onClick={() => setPaginaAtual('agenda')}
        >
          <div className="card-icon">
            <CalendarRange size={46} strokeWidth={2} />
          </div>
          <h2>Agenda de Eventos</h2>
          <p>calendário, eventos, lembretes</p>
          <button type="button" className="btn-acessar" style={{ backgroundColor: '#6c757d' }}>
            Acessar →
          </button>
        </div>

        {/* CARD TUTORIAIS */}
        <div
          className="card"
          style={{ borderTopColor: 'var(--tema-acao, #f472b6)', cursor: 'pointer' }}
          onClick={() => setPaginaAtual('tutoriais')}
        >
          <div className="card-icon" style={{ fontSize: '46px' }}>
            🎬
          </div>
          <h2>Tutoriais</h2>
          <p>vídeos passo a passo de todas as funcionalidades</p>
          <button type="button" className="btn-acessar" style={{ backgroundColor: '#f472b6' }}>
            Acessar →
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={sair}
        style={{
          marginTop: '36px',
          background: 'transparent',
          border: 'none',
          color: 'var(--tema-texto, #94a3b8)',
          cursor: 'pointer',
          fontSize: '0.9rem'
        }}
      >
        Sair
      </button>
    </PersonalizarLogo>
  );
}

export default App;
