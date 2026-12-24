import React, { useEffect, useState } from 'react';
import './acessorios.css';
import acessoriosPet from '../data/acessoriospet.json';

const FOTOS_CARD = {
  'bandana-pet': '/public/images/Bandana_Safari_IA.png', 
  'bandanafestiva': '/public/images/Colarinho_Macho.jpeg',
  'cama-pet-sob-encomenda': '/public/images/CamaPet_Site.jpeg',
  'capacama': '/public/images/Capa_Cama.jpeg',
  'festivo': '/public/images/Gorro_Site.jpeg',
  'manta': '/public/images/Manta_Site.JPG'  
};

export default function AcessoriosPetPage({ onSelecionarProduto }) {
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
    <main className="acessoriospet-container">
      <div className="acessoriospet-content">
        <h1 className="acessoriospet-title">Acessórios Pet</h1>

        <section className="acessoriospet-grid" aria-label="Catálogo Acessórios Pet">
          {acessoriosPet.map((produto) => {
            const ativo = produtoPopup?.id === produto.id;
            return (
              <article
                className={`acessoriospet-card ${ativo ? 'is-selected' : ''}`}
                key={produto.id}
              >
                <h2 className="acessoriospet-card-title">{produto.nome}</h2>
                <div className="acessoriospet-img-box">
                  <img
                    src={FOTOS_CARD[produto.id] || produto.imagensPopup?.[0]}
                    alt={produto.nome}
                    className="acessoriospet-img"
                  />
                </div>
                <button
                  type="button"
                  className="acessoriospet-plus-btn"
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
            className="acessoriospet-modal-overlay"
            onClick={() => setProdutoPopup(null)}
            role="presentation"
          >
            <div
              className="acessoriospet-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="acessoriospet-modal-titulo"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="acessoriospet-modal-fechar"
                onClick={() => setProdutoPopup(null)}
                aria-label="Fechar popup"
              >
                &times;
              </button>

              <div className="acessoriospet-modal-galeria">
                {(produtoPopup.imagensPopup || []).slice(0, 2).map((img, i) => (
                  <div className="acessoriospet-modal-img-box" key={i}>
                    <img
                      src={img}
                      alt={`${produtoPopup.nome} - foto ${i + 1}`}
                      className="acessoriospet-modal-img"
                    />
                  </div>
                ))}
              </div>

              <h2 id="acessoriospet-modal-titulo" className="acessoriospet-modal-titulo">
                {produtoPopup.nome}
              </h2>

              <p
                className="acessoriospet-modal-descricao"
                dangerouslySetInnerHTML={{
                  __html: (produtoPopup.descricao || '').replace(/\n/g, '<br>'),
                }}
              />

              {Array.isArray(produtoPopup.tecidos) && produtoPopup.tecidos.length > 0 && (
                <div className="acessoriospet-modal-tecidos">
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
                className="acessoriospet-whats-link"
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
          className="acessoriospet-voltar-topo"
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