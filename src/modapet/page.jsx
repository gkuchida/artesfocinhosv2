import React, { useState } from 'react';
import './modapet.css';

const PRODUTOS_MODA_PET = [
  { id: 'blusa-basica', nome: 'Blusa básica', imagem: '/public/images/Basica.jpeg' },
  { id: 'raglan', nome: 'Blusa Raglan', imagem: '/public/images/Raglan.jpeg' },
  { id: 'capadf', nome: 'Capa Dupla Face', imagem: '/public/images/Capa.jpeg' },
  { id: 'capa-veste-facil', nome: 'Capa Veste Fácil', imagem: '/public/images/Capa_VF.jpeg' },
  { id: 'capachuva', nome: 'Capa de Chuva', imagem: '/public/images/Capa_Chuva.jpeg' },
  { id: 'colete', nome: 'Colete', imagem: '/public/images/Colete_DF.jpeg' },
  { id: 'jaqueta', nome: 'Jaqueta Fechamento no Peito', imagem: '/public/images/Jaqueta_Velcro_Frente.png' },
  { id: 'jaquetaziper', nome: 'Jaqueta Fechamento nas Costas', imagem: '/public/images/Jaqueta_Ziper_Costas.jpeg' },  
  { id: 'vestidobabado', nome: 'Vestido Babadinho', imagem: '/public/images/Vestido_Babadinho.jpeg' },
  { id: 'vestidoraglan', nome: 'Vestido Raglan', imagem: '/public/images/Vestido_Raglan.jpeg' },  
  { id: 'vestidoregata', nome: 'Vestido Regata', imagem: '/public/images/Vestido_Regata.png' }, 
  { id: 'vestidoombro', nome: 'Vestido Sem Ombro', imagem: '/public/images/Vestido_sm_ombro.jpeg' },
];

export default function ModaPetPage({ onSelecionarProduto }) {
  const [selecionadoId, setSelecionadoId] = useState(null);

  const produtoAtivo =
    PRODUTOS_MODA_PET.find((item) => item.id === selecionadoId) || null;

  const handleClickMais = (produto) => {
    setSelecionadoId((atual) => (atual === produto.id ? null : produto.id));
    if (onSelecionarProduto) {
      onSelecionarProduto(produto);
    }
  };

  return (
    <main className="modapet-container">
      <div className="modapet-content">
        <h1 className="modapet-title">Moda Pet - Catálogo</h1>

        <section className="modapet-grid" aria-label="Catálogo Moda Pet">
          {PRODUTOS_MODA_PET.map((produto) => {
            const ativo = produto.id === selecionadoId;
            return (
              <article
                className={`modapet-card ${ativo ? 'is-selected' : ''}`}
                key={produto.id}
              >
                <h2 className="modapet-card-title">{produto.nome}</h2>

                <div className="modapet-img-box">
                  <img
                    src={produto.imagem}
                    alt={produto.nome}
                    className="modapet-img"
                  />
                </div>

                <button
                  type="button"
                  className="modapet-plus-btn"
                  onClick={() => handleClickMais(produto)}
                  aria-label={`Ver detalhes de ${produto.nome}`}
                  aria-expanded={ativo}
                >
                  +
                </button>
              </article>
            );
          })}
        </section>

        {produtoAtivo && (
          <aside className="modapet-detalhe" aria-live="polite">
            <div className="modapet-detalhe-texto">
              <strong>{produtoAtivo.nome}</strong> — Peça confeccionada sob
              medida ou pronta entrega (consulte tecidos e numeração pelo
              WhatsApp).
            </div>
            <a
              href={`https://wa.me/5541999218178?text=${encodeURIComponent(
                `Olá! Gostaria de saber mais sobre: ${produtoAtivo.nome} (Moda Pet).`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="modapet-whats-link"
            >
              Pedir no WhatsApp
            </a>
          </aside>
        )}
      </div>
    </main>
  );
}