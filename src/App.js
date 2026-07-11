import React, { useState } from 'react';
import './App.css';
import logo from './assets/logo.png';
import AgendaPrincipal from './components/AgendaPrincipal';

const sistemas = [
  {
    nome: 'Estoque',
    descricao: 'produtos, vendas, estoque, histórico',
    icone: '📦',
    cor: '#17a2b8',
    url: 'https://gestexestoque.netlify.app'  // ✅ URL CORRETA
  },
  {
    nome: 'Recursos Humanos',
    descricao: 'funcionários, folhas de pagamento, Notas, Impostos',
    icone: '👥',
    cor: '#28a745',
    url: 'https://gestexpessoas.netlify.app'  // ✅ URL CORRETA
  },
  {
    nome: 'Financeiro',
    descricao: 'Dashboards: Receitas, Despesas, relatórios',
    icone: '💰',
    cor: '#ffc107',
    url: 'https://neemindev.com'  // ✅ URL CORRETA
  },
  {
    nome: 'Serviços',
    descricao: 'agendamentos, gestão de serviços, métricas',
    icone: '📅',
    cor: '#8b5cf6',
    url: 'https://gestexservicos.netlify.app'  // ✅ URL CORRETA
  },
  {
    nome: 'Nota Fiscal (NFSe)',
    descricao: 'emissão de notas de SERVIÇO, consulta, DANFSe',
    icone: '📄',
    cor: '#4f46e5',
    url: 'https://notafiscalservicogestex.netlify.app'  // ✅ URL CORRETA
  },
  {
    nome: 'Nota Fiscal (NFCe)',
    descricao: 'emissão de notas de PRODUTO, DANFE, QR Code',
    icone: '🧾',
    cor: '#10b981',
    url: 'https://notafiscalprodutogestex.netlify.app'  // ✅ URL CORRETA
  }
];

function App() {
  const [paginaAtual, setPaginaAtual] = useState('home');

  const abrirJanela = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  if (paginaAtual === 'agenda') {
    return <AgendaPrincipal onVoltar={() => setPaginaAtual('home')} />;
  }

  return (
    <div className="dashboard-container">
      <img src={logo} alt="Logo GesteX" className="logo-topo" />

      <h1 className="dashboard-title">GesteX</h1>

      <p className="dashboard-subtitle">
        Sistema Integrado de Gestão Empresarial
      </p>

      <div className="cards-grid">
        {sistemas.map((sistema) => (
          <div
            key={sistema.nome}
            className="card"
            style={{ borderTopColor: sistema.cor, cursor: 'pointer' }}
            onClick={() => abrirJanela(sistema.url)}
          >
            <div className="card-icon">{sistema.icone}</div>
            <h2>{sistema.nome}</h2>
            <p>{sistema.descricao}</p>
            <button className="btn-acessar" style={{ backgroundColor: sistema.cor }}>
              Acessar →
            </button>
          </div>
        ))}

        <div
          className="card"
          style={{ borderTopColor: '#6c757d', cursor: 'pointer' }}
          onClick={() => setPaginaAtual('agenda')}
        >
          <div className="card-icon">📅</div>
          <h2>Agenda de Eventos</h2>
          <p>calendário, eventos, lembretes</p>
          <button className="btn-acessar" style={{ backgroundColor: '#6c757d' }}>
            Acessar →
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;