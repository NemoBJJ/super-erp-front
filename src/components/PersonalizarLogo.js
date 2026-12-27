import React, { useEffect, useRef, useState } from 'react';
import { Pencil, Upload } from 'lucide-react';
import logo from '../assets/logo.png';
import { lerMarca, prepararLogo, salvarLogo } from '../services/logoService';
import { analisarLogo, estiloTema } from '../services/temaService';
import './PersonalizarLogo.css';

export default function PersonalizarLogo({ chave, children }) {
  const campo = useRef(null);
  const editar = useRef(null);
  const envio = useRef(0);
  const [atual, definirAtual] = useState(() => lerMarca(chave));
  const [previa, definirPrevia] = useState(null);
  const [aberto, abrir] = useState(false);
  const [erro, definirErro] = useState('');
  const [ocupado, definirOcupado] = useState(false);
  const marca = aberto ? previa : atual;

  useEffect(() => {
    if (!atual || atual.paleta) return;
    let ativo = true;
    analisarLogo(atual.imagem).then(paleta => {
      if (!ativo) return;
      const migrada = { ...atual, paleta };
      definirAtual(migrada);
      definirPrevia(valor => valor === atual ? migrada : valor);
    }).catch(() => {
      if (ativo) definirErro('Não foi possível analisar a marca salva. Substitua a imagem.');
    });
    return () => { ativo = false; };
  }, [atual]);

  function fechar() {
    envio.current++;
    definirOcupado(false);
    definirErro('');
    abrir(false);
    editar.current.focus();
  }

  async function selecionar(evento) {
    const arquivo = evento.target.files[0];
    if (!arquivo) return;
    evento.target.value = '';
    const id = ++envio.current;
    definirOcupado(true);
    definirErro('');
    try {
      const imagem = await prepararLogo(arquivo);
      const paleta = await analisarLogo(imagem);
      if (envio.current === id) definirPrevia({ imagem, paleta, modo: 'auto' });
    } catch (falha) {
      if (envio.current === id) definirErro(falha.message);
    } finally {
      if (envio.current === id) definirOcupado(false);
    }
  }

  function confirmar() {
    try {
      salvarLogo(chave, previa);
      definirAtual(previa);
      fechar();
    } catch (falha) {
      definirErro(falha.message);
    }
  }

  return (
    <div className={marca?.paleta ? 'dashboard-container personalizado' : 'dashboard-container'}
      style={estiloTema(marca)} onKeyDown={e => {
        if (aberto && e.key === 'Escape') fechar();
      }}>
      <button className="editar-marca" ref={editar} type="button" onClick={() => {
        if (aberto) return fechar();
        definirPrevia(atual);
        abrir(true);
      }} aria-expanded={aberto} title="Personalizar logomarca" aria-label="Personalizar logomarca">
        <Pencil size={18} />
      </button>
      {aberto && (
        <section className="editor-marca" aria-label="Personalizar logomarca">
          <strong>Prévia</strong>
          <input hidden ref={campo} type="file" accept=".png,.jpg,.jpeg,.webp"
            aria-label="Arquivo da logomarca" onChange={selecionar} />
          <button disabled={!chave || ocupado} onClick={() => campo.current.click()}>
            <Upload size={17} /> {ocupado ? 'Processando…' : previa ? 'Substituir imagem' : 'Selecionar imagem'}
          </button>
          {previa && (
            <>
              <select aria-label="Tema" disabled={ocupado || !previa.paleta} value={previa.modo}
                onChange={e => definirPrevia({ ...previa, modo: e.target.value })}>
                <option value="auto">Automático</option>
                <option value="claro">Claro</option>
                <option value="escuro">Escuro</option>
              </select>
              <button disabled={ocupado} onClick={() => {
                definirPrevia(null);
                definirErro('');
              }}>Remover logomarca</button>
            </>
          )}
          <button onClick={fechar}>Cancelar</button>
          <button className="salvar-marca" disabled={!chave || ocupado || previa === atual}
            onClick={confirmar}>Salvar</button>
          {!previa && <p>PNG, JPG, JPEG ou WEBP até 2 MB. Salvo apenas neste navegador.</p>}
          {(!chave || erro) && <p role="alert">{erro || 'Não foi possível identificar sua conta.'}</p>}
        </section>
      )}
      {marca ? (
        <>
          <h1 className="marca-gestex"><img src={logo} alt="" />GesteX</h1>
          <div className="card-marca">
            <img className="marca-cliente" src={marca.imagem} alt="Logomarca da empresa"
              onError={() => aberto ? definirPrevia(null) : definirAtual(null)} />
          </div>
        </>
      ) : (
        <>
          <img src={logo} alt="Logo GesteX" className="logo-topo" />
          <h1 className="dashboard-title">GesteX</h1>
        </>
      )}
      {children}
    </div>
  );
}
