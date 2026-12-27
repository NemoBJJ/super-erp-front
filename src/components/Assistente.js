import React, { useEffect, useRef, useState } from 'react';
import './Assistente.css';

const local = process.env.REACT_APP_LOCAL_CHAT === 'true';
const demo = local && process.env.REACT_APP_AI_PREVIEW !== 'true';
const endpoint = local ? '/api/ai/chat' : 'https://auth.neemindev.com/api/ai/chat';

export default function Assistente({ usuario }) {
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState([]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState('');
  const end = useRef(null);
  const input = useRef(null);
  useEffect(() => {
    if (open) end.current?.scrollIntoView({ block: 'nearest' });
    if (open && !busy) input.current?.focus();
  }, [open, turns, busy]);

  async function send(question) {
    if (!question.trim() || busy) return;
    setText('');
    setBusy(true);
    setTurns(prev => [...prev, { question }]);
    try {
      const res = await fetch(endpoint, {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json', 'X-Gestex-Chat': '1' },
        body: JSON.stringify({ question, usuarioId: usuario.usuarioId, empresaId: usuario.empresaId,
          previous: turns.slice(-2).map(t => t.question) })
      });
      const reply = await res.json();
      if (res.status === 401) { setTurns([]); window.location.reload(); return; }
      setMode(reply.mode || '');
      setTurns(prev => [...prev.slice(0,-1), { question, answer: reply.answer }]);
    } catch {
      setTurns(prev => [...prev.slice(0,-1), { question, answer: 'Conexão interrompida. Tente novamente.' }]);
    } finally { setBusy(false); }
  }

  return <div className="gx-assistant">
    {!open ? <button type="button" className="gx-launch" onClick={() => setOpen(true)}>✦　Perguntar ao GesteX</button> :
      <section aria-label="Assistente GesteX">
        <header><strong>✦　GesteX AI</strong><button type="button" aria-label="Fechar conversa" onClick={() => setOpen(false)}>×</button></header>
        <small>{demo ? 'Ambiente local · Dados fictícios' : 'Chat · Consultas de leitura'} {mode && '· ' + mode}</small>
        <div className="gx-thread" role="log" aria-live="polite">
          <p>{demo ? 'O que você quer consultar na sua empresa?' : 'Como posso ajudar?'}</p>
          {demo && !turns.length && ['Quais produtos estão abaixo do mínimo?', 'Qual é o saldo financeiro?', 'Quem faz parte da equipe?', 'Quais serviços estão agendados?'].map(q =>
            <button key={q} type="button" onClick={() => send(q)}>{q}</button>)}
          {turns.map(({ question, answer }, i) => <React.Fragment key={i}>
            <p className="gx-question">{question}</p>{answer && <p>{answer}</p>}
          </React.Fragment>)}
          {busy && <p>Consultando…</p>}<div ref={end} />
        </div>
        <form onSubmit={e => { e.preventDefault(); send(text); }}>
          <input ref={input} value={text} onChange={e => setText(e.target.value)} maxLength={800}
            placeholder="Faça uma pergunta…" aria-label="Pergunta" />
          <button type="submit" aria-label="Enviar" disabled={busy || !text.trim()}>↑</button>
        </form>
      </section>}
  </div>;
}
