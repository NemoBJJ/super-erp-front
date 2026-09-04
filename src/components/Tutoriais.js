import React from 'react';
import './Tutoriais.css';

const videos = [
  {
    titulo: 'GesteX - Criando sua Conta e Fazendo Login',
    url: 'https://www.youtube.com/watch?v=q72D-ZaPmbU',
  },
  {
    titulo: 'Tutorial - Estoque - GesteX',
    url: 'https://www.youtube.com/watch?v=FmDQDJC8psA',
  },
  {
    titulo: 'Tutorial - API/RH - GesteX',
    url: 'https://www.youtube.com/watch?v=75BATcMiYj0',
  },
  {
    titulo: 'Tutorial - API Financeira - GesteX',
    url: 'https://www.youtube.com/watch?v=93HRQEi_UnA',
  },
  {
    titulo: 'Tutorial - Serviços - GesteX',
    url: 'https://www.youtube.com/watch?v=qCHemx7ucvY',
  },
  {
    titulo: 'Tutorial - NFCe e NFSe (Notas Fiscais)',
    url: 'https://www.youtube.com/watch?v=_8OaEZWyA2o',
  },
];

const Tutoriais = ({ onVoltar }) => {
  const abrirVideo = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="tutoriais-container">
      <button className="btn-voltar" onClick={onVoltar}>
        ← Voltar
      </button>
      <h1 className="tutoriais-title">🎬 Tutoriais GesteX</h1>
      <p className="tutoriais-subtitle">
        Clique em qualquer card para assistir ao vídeo no YouTube
      </p>
      <div className="tutoriais-grid">
        {videos.map((video, index) => (
          <div
            key={index}
            className="tutorial-card"
            onClick={() => abrirVideo(video.url)}
          >
            <div className="tutorial-thumb">
              <span className="play-icon">▶</span>
            </div>
            <h3>{video.titulo}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tutoriais;