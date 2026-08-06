import React, { useEffect, useState } from 'react';
import './App.css';
import logo from './assets/logo.png';
import AgendaPrincipal from './components/AgendaPrincipal';

import {
  Package,
  Users,
  Wallet,
  CalendarClock,
  FileText,
  Receipt,
  CalendarRange
} from 'lucide-react';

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

  useEffect(() => {
    const verificarSeEstaInstalado = () => {
      const executandoComoApp =
        window.matchMedia('(display-mode: standalone)').matches ||
        window.navigator.standalone === true;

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

    window.addEventListener(
      'beforeinstallprompt',
      capturarEventoInstalacao
    );

    window.addEventListener(
      'appinstalled',
      confirmarInstalacao
    );

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', verificarMudancaDeModo);
    }

    return () => {
      window.removeEventListener(
        'beforeinstallprompt',
        capturarEventoInstalacao
      );

      window.removeEventListener(
        'appinstalled',
        confirmarInstalacao
      );

      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener(
          'change',
          verificarMudancaDeModo
        );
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

  if (paginaAtual === 'agenda') {
    return (
      <AgendaPrincipal
        onVoltar={() => setPaginaAtual('home')}
      />
    );
  }

  return (
    <div className="dashboard-container">
      <img
        src={logo}
        alt="Logo GesteX"
        className="logo-topo"
      />

      <h1 className="dashboard-title">GesteX</h1>

      <p className="dashboard-subtitle">
        Sistema Integrado de Gestão Empresarial
      </p>

      {!pwaInstalado && eventoInstalacao && (
        <button
          type="button"
          className="btn-instalar-pwa"
          onClick={instalarGesteX}
        >
          <span className="btn-instalar-icone">📲</span>

          <span className="btn-instalar-texto">
            <strong>Instalar GesteX</strong>
            <small>Adicionar à tela inicial</small>
          </span>
        </button>
      )}

      <div className="cards-grid">
        {sistemas.map((sistema) => (
          <div
            key={sistema.nome}
            className="card"
            style={{
              borderTopColor: sistema.cor,
              cursor: 'pointer'
            }}
            onClick={() => abrirJanela(sistema.url)}
          >
            <div className="card-icon">
              <sistema.icone size={46} strokeWidth={2} />
            </div>

            <h2>{sistema.nome}</h2>

            <p>{sistema.descricao}</p>

            <button
              type="button"
              className="btn-acessar"
              style={{ backgroundColor: sistema.cor }}
            >
              Acessar →
            </button>
          </div>
        ))}

        <div
          className="card"
          style={{
            borderTopColor: '#6c757d',
            cursor: 'pointer'
          }}
          onClick={() => setPaginaAtual('agenda')}
        >
          <div className="card-icon">
            <CalendarRange size={46} strokeWidth={2} />
          </div>

          <h2>Agenda de Eventos</h2>

          <p>calendário, eventos, lembretes</p>

          <button
            type="button"
            className="btn-acessar"
            style={{ backgroundColor: '#6c757d' }}
          >
            Acessar →
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;