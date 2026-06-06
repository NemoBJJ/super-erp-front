import React, { useState } from 'react';
import './AgendaPrincipal.css';

const AgendaPrincipal = ({ onVoltar }) => {
  const [eventos, setEventos] = useState([
    {
      id: 1,
      titulo: 'Planejamento Estratégico',
      data: '2026-06-15',
      descricao: 'Reunião geral de alinhamento do GesteX',
    },
    {
      id: 2,
      titulo: 'Fechamento Mensal',
      data: '2026-06-30',
      descricao: 'Conferência geral dos módulos do ERP',
    },
    {
      id: 3,
      titulo: 'Revisão Operacional',
      data: '2026-06-20',
      descricao: 'Análise de estoque, RH, financeiro e notas fiscais',
    }
  ]);

  const [novoTitulo, setNovoTitulo] = useState('');
  const [novaData, setNovaData] = useState('');
  const [novaDescricao, setNovaDescricao] = useState('');

  const adicionarEvento = () => {
    if (!novoTitulo.trim() || !novaData) return;

    const novoEvento = {
      id: Date.now(),
      titulo: novoTitulo,
      data: novaData,
      descricao: novaDescricao || 'Sem descrição',
    };

    setEventos([...eventos, novoEvento]);
    setNovoTitulo('');
    setNovaData('');
    setNovaDescricao('');
  };

  const removerEvento = (id) => {
    setEventos(eventos.filter((evento) => evento.id !== id));
  };

  return (
    <div className="agenda-principal-page">
      <div className="agenda-hero">
        <span className="agenda-badge">GesteX</span>
        <h1>AGENDA</h1>
        <p>Agenda principal do ERP para eventos, prazos e lembretes gerais.</p>
      </div>

      <div className="agenda-content">
        <div className="agenda-form-card">
          <h2>Novo Evento</h2>

          <input
            type="text"
            placeholder="Título do evento"
            value={novoTitulo}
            onChange={(e) => setNovoTitulo(e.target.value)}
          />

          <input
            type="date"
            value={novaData}
            onChange={(e) => setNovaData(e.target.value)}
          />

          <input
            type="text"
            placeholder="Descrição"
            value={novaDescricao}
            onChange={(e) => setNovaDescricao(e.target.value)}
          />

          <button onClick={adicionarEvento}>Adicionar Evento</button>
        </div>

        <div className="agenda-list-card">
          <h2>Eventos</h2>

          <div className="agenda-eventos">
            {eventos
              .sort((a, b) => a.data.localeCompare(b.data))
              .map((evento) => (
                <div key={evento.id} className="agenda-evento">
                  <div>
                    <strong>{evento.data.split('-').reverse().join('/')}</strong>
                    <h3>{evento.titulo}</h3>
                    <p>{evento.descricao}</p>
                  </div>

                  <button onClick={() => removerEvento(evento.id)}>
                    Excluir
                  </button>
                </div>
              ))}
          </div>
        </div>
      </div>

      <button className="agenda-voltar" onClick={onVoltar}>
        ← Voltar ao Menu
      </button>
    </div>
  );
};

export default AgendaPrincipal;