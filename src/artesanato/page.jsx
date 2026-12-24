import React, { useEffect, useState } from 'react';
import './artesanatos.css';
import artesanatos from '../data/artesanatos.json';

const FOTOS_CARD = {
  'panoprato': '/public/images/Kit_Panos.PNG', 
  'puxasacorolo': '/public/images/PuxaSaco.PNG',
  'puxasacofrontal': '/public/images/PuxaSacoFrontal.png',
  'portaprendedorbraco': '/public/images/Porta prendedor_Braço.png',
  'portaprendedorpescoco': '/public/images/porta_pecoco.PNG',
  'embalagem': '/public/images/saquinho_IA.jpeg'  
};

export default function Artesanatos({ onSelecionarProduto }) {
  const [produtoPopup, setProdutoPopup] = useState(null);
  const [mostrarTopo, setMostrarTopo] = useState(false);

  useEffect(() => {
    if (!produtoPopup) return;
    const onKey = (e) => e.key === 'Escape' && setProdutoPopup(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [produtoPopup]);

  useEffect(() => {
    const aoRolar = () => {
      setMostrarTopo(window.scrollY > 300);
    };
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  const voltarAoTopo = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const abrirPopup = (produto) => {
    setProdutoPopup(produto);
    onSelecionarProduto?.(produto);
  };

  return (
    <main className="artesanatos-container">
      <div className="artesanatos-content">
        <h1 className="artesanatos-title">Artesanatos</h1>

        <section className="artesanatos-grid" aria-label="Artesanatos">
          {artesanatos.map((produto) => {
            const ativo = produtoPopup?.id === produto.id;
            return (
              <article
                className={`artesanatos-card ${ativo ? 'is-selected' : ''}`}
                key={produto.id}
              >
                <h2 className="artesanatos-card-title">{produto.nome}</h2>
                <div className="artesanatos-img-box">
                  <img
                    src={FOTOS_CARD[produto.id] || produto.imagensPopup?.[0]}
                    alt={produto.nome}
                    className="artesanatos-img"
                  />
                </div>
                <button
                  type="button"
                  className="artesanatos-plus-btn"
                  onClick={() => abrirPopup(produto)}
                  aria-label={`Ver detalhes de ${produto.nome}`}
                  aria-expanded={ativo}
                  aria-haspopup="dialog"
                >
                  +
                </button>
              </article>
            );
          })}
        </section>

        {produtoPopup && (
          <div
            className="artesanatos-modal-overlay"
            onClick={() => setProdutoPopup(null)}
            role="presentation"
          >
            <div
              className="artesanatos-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="artesanatos-modal-titulo"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="artesanatos-modal-fechar"
                onClick={() => setProdutoPopup(null)}
                aria-label="Fechar popup"
              >
                &times;
              </button>

              <div className="artesanatos-modal-galeria">
                {(produtoPopup.imagensPopup || []).slice(0, 2).map((img, i) => (
                  <div className="artesanatos-modal-img-box" key={i}>
                    <img
                      src={img}
                      alt={`${produtoPopup.nome} - foto ${i + 1}`}
                      className="artesanatos-modal-img"
                    />
                  </div>
                ))}
              </div>

              <h2 id="artesanatos-modal-titulo" className="artesanatos-modal-titulo">
                {produtoPopup.nome}
              </h2>

              <p
                className="artesanatos-modal-descricao"
                dangerouslySetInnerHTML={{
                  __html: (produtoPopup.descricao || '').replace(/\n/g, '<br>'),
                }}
              />

              {Array.isArray(produtoPopup.tecidos) && produtoPopup.tecidos.length > 0 && (
                <div className="artesanatos-modal-tecidos">
                  <strong>Tecidos:</strong>
                  <ul className={produtoPopup.tecidos.length > 3 ? 'is-two-cols' : ''}>
                    {produtoPopup.tecidos.map((tecido) => (
                      <li key={tecido}>{tecido}</li>
                    ))}
                  </ul>
                </div>
              )}

              <a
                href={`https://wa.me/5541999218178?text=${encodeURIComponent(
                  `Olá! Gostaria de pedir / saber mais sobre: ${produtoPopup.nome} (Acessórios Pet).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="artesanatos-whats-link"
              >
                Pedir pelo WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>

      {mostrarTopo && (
        <button
          type="button"
          className="artesanatos-voltar-topo"
          onClick={voltarAoTopo}
          aria-label="Voltar ao topo"
          title="Voltar ao topo"
        >
          ↑
        </button>
      )}
    </main>
  );
}