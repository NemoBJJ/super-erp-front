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
    url: 'https://estoque.neemindev.com'
  },
  {
    nome: 'Recursos Humanos',
    descricao: 'funcionários, folhas de pagamento, Notas, Impostos',
    icone: '👥',
    cor: '#28a745',
    url: 'https://pessoal.neemindev.com'
  },
  {
    nome: 'Financeiro',
    descricao: 'Dashboards: Receitas, Despesas, relatórios',
    icone: '💰',
    cor: '#ffc107',
    url: 'https://financeiro.neemindev.com'
  },
  {
    nome: 'Serviços',
    descricao: 'agendamentos, gestão de serviços, métricas',
    icone: '📅',
    cor: '#8b5cf6',
    url: 'https://servicos.neemindev.com'
  },
  {
    nome: 'Nota Fiscal (NFSe)',
    descricao: 'emissão de notas de SERVIÇO, consulta, DANFSe',
    icone: '📄',
    cor: '#4f46e5',
    url: 'https://notaservico.neemindev.com'
  },
  {
    nome: 'Nota Fiscal (NFCe)',
    descricao: 'emissão de notas de PRODUTO, DANFE, QR Code',
    icone: '🧾',
    cor: '#10b981',
    url: 'https://notaproduto.neemindev.com'
  },
  {
    nome: 'Agenda de Eventos',
    descricao: 'calendário, eventos, lembretes',
    icone: '📅',
    cor: '#6c757d',
    url: '/agenda'
  },
  {
    nome: 'Tutoriais',
    descricao: 'vídeos passo a passo de todas as funcionalidades',
    icone: '🎬',
    cor: '#f472b6',
    url: '/tutoriais'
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