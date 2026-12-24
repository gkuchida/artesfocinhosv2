import React, { useEffect, useState } from 'react';
import './modapet.css';
import produtosModaPet from '../data/moda-pet.json';

const FOTOS_CARD = {
  'blusa-basica': '/images/Basica.jpeg',
  raglan: '/images/Raglan.jpeg',
  capadf: '/images/Capa.jpeg',
  'capa-veste-facil': '/images/Capa_VF.jpeg',
  capachuva: '/images/Capa_Chuva.jpeg',
  colete: '/images/Colete_DF.jpeg',
  jaqueta: '/images/Jaqueta_Velcro_Frente.png',
  jaquetaziper: '/images/Jaqueta_Ziper_Costas.jpeg',
  vestidobabado: '/images/Vestido_Babadinho.jpeg',
  vestidoraglan: '/images/Vestido_Raglan.jpeg',
  vestidoregata: '/images/Vestido_Regata.png',
  vestidoombro: '/images/Vestido_sm_ombro.jpeg',
};

// Troque pelos caminhos das 2 fotos ilustrativas que você preferir
const FOTOS_PRONTA_ENTREGA = [
  '/images/Basica.jpeg',
  '/images/Vestido_Babadinho.jpeg',
];

export default function ModaPetPage({ onSelecionarProduto }) {
  const [produtoPopup, setProdutoPopup] = useState(null);
  const [prontaPopup, setProntaPopup] = useState(false);
  const [mostrarTopo, setMostrarTopo] = useState(false);

  useEffect(() => {
    if (!produtoPopup && !prontaPopup) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setProdutoPopup(null);
        setProntaPopup(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [produtoPopup, prontaPopup]);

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
    setProntaPopup(false);
    setProdutoPopup(produto);
    onSelecionarProduto?.(produto);
  };

  const abrirPopupPronta = () => {
    setProdutoPopup(null);
    setProntaPopup(true);
  };

  return (
    <main className="modapet-container">
      <div className="modapet-content">
        <div className="modapet-header-row">
          <h1 className="modapet-title">Moda Pet - Catálogo</h1>

          <button
            type="button"
            className="modapet-pronta-badge"
            onClick={abrirPopupPronta}
            aria-haspopup="dialog"
            aria-expanded={prontaPopup}
          >
            <span className="modapet-pronta-icon" aria-hidden="true">
              ⚡
            </span>
            <span>Roupas Prontas (PP ao GG)</span>
          </button>
        </div>

        <section className="modapet-grid" aria-label="Catálogo Moda Pet">
          {produtosModaPet.map((produto) => {
            const ativo = produtoPopup?.id === produto.id;
            return (
              <article
                className={`modapet-card ${ativo ? 'is-selected' : ''}`}
                key={produto.id}
              >
                <h2 className="modapet-card-title">{produto.nome}</h2>
                <div className="modapet-img-box">
                  <img
                    src={FOTOS_CARD[produto.id]}
                    alt={produto.nome}
                    className="modapet-img"
                  />
                </div>
                <button
                  type="button"
                  className="modapet-plus-btn"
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

        {/* Popup de produto do catálogo */}
        {produtoPopup && (
          <div
            className="modapet-modal-overlay"
            onClick={() => setProdutoPopup(null)}
            role="presentation"
          >
            <div
              className="modapet-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modapet-modal-titulo"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modapet-modal-fechar"
                onClick={() => setProdutoPopup(null)}
                aria-label="Fechar popup"
              >
                &times;
              </button>

              <div className="modapet-modal-galeria">
                {(produtoPopup.imagensPopup || []).slice(0, 2).map((img, i) => (
                  <div className="modapet-modal-img-box" key={i}>
                    <img
                      src={img}
                      alt={`${produtoPopup.nome} - foto ${i + 1}`}
                      className="modapet-modal-img"
                    />
                  </div>
                ))}
              </div>

              <h2 id="modapet-modal-titulo" className="modapet-modal-titulo">
                {produtoPopup.nome}
              </h2>

              <p className="modapet-modal-descricao">{produtoPopup.descricao}</p>

              {Array.isArray(produtoPopup.tecidos) &&
                produtoPopup.tecidos.length > 0 && (
                  <div className="modapet-modal-tecidos">
                    <strong>Tecidos:</strong>
                    <ul
                      className={
                        produtoPopup.tecidos.length > 3 ? 'is-two-cols' : ''
                      }
                    >
                      {produtoPopup.tecidos.map((tecido) => (
                        <li key={tecido}>{tecido}</li>
                      ))}
                    </ul>
                  </div>
                )}

              <a
                href={`https://wa.me/5541999218178?text=${encodeURIComponent(
                  `Olá! Gostaria de pedir / saber mais sobre: ${produtoPopup.nome} (Moda Pet).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="modapet-whats-link"
              >
                Pedir pelo WhatsApp
              </a>
            </div>
          </div>
        )}

        {/* Popup de Roupas a Pronta Entrega */}
        {prontaPopup && (
          <div
            className="modapet-modal-overlay"
            onClick={() => setProntaPopup(false)}
            role="presentation"
          >
            <div
              className="modapet-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modapet-pronta-titulo"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modapet-modal-fechar"
                onClick={() => setProntaPopup(false)}
                aria-label="Fechar popup"
              >
                &times;
              </button>

              <div className="modapet-modal-galeria">
                {FOTOS_PRONTA_ENTREGA.map((img, i) => (
                  <div className="modapet-modal-img-box" key={img}>
                    <img
                      src={img}
                      alt={`Exemplo de roupa pet a pronta entrega - foto ${i + 1}`}
                      className="modapet-modal-img"
                    />
                  </div>
                ))}
              </div>
              <p className="modapet-modal-legenda">
                * Imagens meramente ilustrativas.
              </p>

              <h2 id="modapet-pronta-titulo" className="modapet-modal-titulo">
                Roupas a Pronta Entrega
              </h2>

              <p className="modapet-modal-descricao">
                Temos opções de roupas do <strong>PP ao GG</strong> a pronta
                entrega! Para saber as cores, tecidos e modelos disponíveis no
                momento, clique no botão abaixo e chame no WhatsApp.
              </p>

              <a
                href={`https://wa.me/5541999218178?text=${encodeURIComponent(
                  'Olá! Gostaria de saber as cores, tecidos e modelos disponíveis de roupas pet a pronta entrega (PP ao GG).'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="modapet-whats-link"
              >
                Ver opções pelo WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>

      {mostrarTopo && (
        <button
          type="button"
          className="modapet-voltar-topo"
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