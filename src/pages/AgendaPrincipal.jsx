import React, { useState } from 'react';
import './AgendaPrincipal.css';

const AgendaPrincipal = () => {
  const [eventos, setEventos] = useState([
    {
      id: 1,
      titulo: '🎉 Aniversário da GesteX',
      data: '2026-06-20',
      descricao: 'Comemoração dos 5 anos da empresa',
      tipo: 'celebracao'
    },
    {
      id: 2,
      titulo: '📊 Fechamento do Mês',
      data: '2026-06-30',
      descricao: 'Prazo para envio de relatórios financeiros',
      tipo: 'deadline'
    },
    {
      id: 3,
      titulo: '👥 Reunião de Equipe',
      data: '2026-06-15',
      descricao: 'Alinhamento de metas do trimestre',
      tipo: 'reuniao'
    }
  ]);

  return (
    <div className="agenda-principal-container">
      <h1>📅 Agenda Corporativa</h1>
      <div className="agenda-principal-grid">
        {eventos.map(evento => (
          <div key={evento.id} className="agenda-principal-card">
            <div className="agenda-card-icon">📌</div>
            <div className="agenda-card-content">
              <h3>{evento.titulo}</h3>
              <p className="agenda-card-date">{evento.data}</p>
              <p>{evento.descricao}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AgendaPrincipal;