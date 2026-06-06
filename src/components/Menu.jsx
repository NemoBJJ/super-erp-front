import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Menu.css';
import logo from '../assets/logo.png';

const sistemas = [
  {
    nome: 'Estoque',
    descricao: 'produtos, vendas, estoque, histórico',
    icone: '📦',
    cor: '#17a2b8',
    url: 'http://localhost:3001'
  },
  {
    nome: 'Recursos Humanos',
    descricao: 'funcionários, folhas de pagamento, Notas, Impostos',
    icone: '👥',
    cor: '#28a745',
    url: 'http://localhost:3002'
  },
  {
    nome: 'Financeiro',
    descricao: 'Dashboards: Receitas, Despesas, relatórios',
    icone: '💰',
    cor: '#ffc107',
    url: 'http://localhost:3003'
  },
  {
    nome: 'Serviços',
    descricao: 'agendamentos, gestão de serviços, métricas',
    icone: '📅',
    cor: '#8b5cf6',
    url: 'http://localhost:3005'
  },
  {
    nome: 'Nota Fiscal (NFSe)',
    descricao: 'emissão, consulta, DANFSe, gestão fiscal',
    icone: '📄',
    cor: '#4f46e5',
    url: 'http://localhost:3004'
  },
  {
    nome: 'Agenda de Eventos',
    descricao: 'calendário, eventos, lembretes',
    icone: '📅',
    cor: '#6c757d',
    url: '/agenda'
  }
];

const Menu = () => {
  const navigate = useNavigate();

  const abrirJanela = (url) => {
    if (url.startsWith('http')) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      navigate(url);
    }
  };

  return (
    <div className="dashboard-container">
      <img src={logo} alt="Logo GesteX" className="logo-topo" />
      <h1 className="dashboard-title">GesteX</h1>
      <p className="dashboard-subtitle">Sistema Integrado de Gestão Empresarial</p>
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
      </div>
    </div>
  );
};

export default Menu;