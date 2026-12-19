import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './camisetasprontas.css';

const MODELOS = [
  {
    id: 'algodao-tradicional',
    titulo: 'Camiseta Fio 30.1 Algodão Penteado',
    imagem: '/public/images/desenho.WEBP',
    tecido: '100% Algodão Fio 30.1 Penteado',
    resumo:
      'Fibra natural macia, respirável e com toque encorpado. Ideal para o dia a dia e para quem prefere caimento clássico sem brilho.',
    indicacao: 'Uso diário, pele sensível e estampas em DTF.',
  },
  {
    id: 'poliester-tradicional',
    titulo: 'Camiseta Poliéster',
    imagem: '/public/images/festiva2.WEBP',
    tecido: 'Poliéster',
    resumo:
      'Tecido sintético leve, de secagem rápida e que amassa pouco. Mantém a estrutura por mais tempo após várias lavagens.',
    indicacao: 'Estampas vivas (sublimação/DTF) e quem busca praticidade.',
  },
  {
    id: 'babylook-algodao',
    titulo: 'Baby look Fio 30.1 Algodão Penteado',
    imagem: '/public/images/maepet.png',
    tecido: '100% Algodão Fio 30.1 Penteado',
    resumo:
      'Mesmo conforto e respirabilidade do algodão penteado, porém com modelagem acinturada e mangas mais curtas.',
    indicacao: 'Caimento feminino mais ajustado com toque natural.',
  },
  {
    id: 'babylook-poliester',
    titulo: 'Baby look Poliéster',
    imagem: '/public/images/desenho2.WEBP',
    tecido: 'Poliéster',
    resumo:
      'Modelagem feminina leve e resistente ao encolhimento, com ótima retenção de cor e secagem rápida.',
    indicacao: 'Quem quer caimento ajustado e baixa manutenção.',
  },
  {
    id: 'esporte',
    titulo: 'Camiseta Dry Fit',
    imagem: '/public/images/esporte.WEBP',
    tecido: 'Malha esportiva (poliéster tecnológico)',
    resumo:
      'Pensada para transpiração e mobilidade, com trama leve que ajuda a dissipar o calor durante atividades.',
    indicacao: 'Treinos, caminhadas, calor e uso ativo.',
  },
];

export default function CamisetasProntasPage() {
  const [selecionadoId, setSelecionadoId] = useState(null);

  const modeloSelecionado =
    MODELOS.find((item) => item.id === selecionadoId) || null;

  const numeroWhatsApp = '5541999218178';
  const mensagemBase = modeloSelecionado
    ? `Olá! Tenho interesse na ${modeloSelecionado.titulo} a pronta entrega.`
    : 'Olá! Gostaria de ver as camisetas a pronta entrega da Artes & Focinhos.';
  const linkWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagemBase)}`;

  const toggleCard = (id) => {
    setSelecionadoId((atual) => (atual === id ? null : id));
  };

  return (
    <main className="prontas-container">
      <div className="prontas-content">
        <div className="prontas-top-bar">
          <Link to="/camisetas" className="prontas-back-link">
            ← Voltar para Camisetas Personalizadas
          </Link>
          <h1 className="prontas-title">Camisetas a Pronta Entrega</h1>
          <div className="prontas-top-spacer" aria-hidden="true" />
        </div>

        <p className="prontas-subtitle">
          Temos opções em camiseta tradicional e baby look, nos tecidos poliéster
          e 100% algodão fio 30.1 penteado, em várias cores e estampas já
          prontas. Clique em um modelo para ver os detalhes do tecido.
        </p>

        <div className="prontas-cta-wrapper">
          <a
            href={linkWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="prontas-whatsapp-btn"
          >
            Pedir pelo WhatsApp
          </a>
        </div>

        <section className="prontas-grid" aria-label="Modelos a pronta entrega">
          {MODELOS.map((modelo) => {
            const ativo = modelo.id === selecionadoId;
            return (
              <button
                type="button"
                className={`prontas-card ${ativo ? 'is-active' : ''}`}
                key={modelo.id}
                onClick={() => toggleCard(modelo.id)}
                aria-expanded={ativo}
              >
                <div className="prontas-img-box">
                  <img
                    src={modelo.imagem}
                    alt={modelo.titulo}
                    className="prontas-img"
                  />
                </div>
                <span className="prontas-caption">{modelo.titulo}</span>
              </button>
            );
          })}
        </section>

        {modeloSelecionado && (
          <aside className="prontas-tecido-box" aria-live="polite">
            <div className="prontas-tecido-header">
              <div>
                <span className="prontas-tecido-tag">
                  {modeloSelecionado.tecido}
                </span>
                <h2 className="prontas-tecido-title">
                  {modeloSelecionado.titulo}
                </h2>
              </div>
              <button
                type="button"
                className="prontas-tecido-close"
                onClick={() => setSelecionadoId(null)}
                aria-label="Fechar explicação do tecido"
              >
                ✕
              </button>
            </div>
            <p className="prontas-tecido-desc">{modeloSelecionado.resumo}</p>
            <p className="prontas-tecido-meta">
              <strong>Indicação:</strong> {modeloSelecionado.indicacao}
            </p>
          </aside>
        )}
      </div>
    </main>
  );
}