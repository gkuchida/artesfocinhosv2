import React, { useState, useEffect } from 'react';
import './personalizadas.css';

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
  const [modalAberto, setModalAberto] = useState(false);

  const modeloSelecionado =
    MODELOS.find((item) => item.id === selecionadoId) || null;

  const numeroWhatsApp = '5541999218178';

  const mensagemPronta = modeloSelecionado
    ? `Olá! Tenho interesse na ${modeloSelecionado.titulo} a pronta entrega.`
    : 'Olá! Gostaria de ver as camisetas a pronta entrega da Artes & Focinhos.';
  const linkWhatsAppPronta = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagemPronta)}`;

  const mensagemPersonalizada =
    'Olá! Gostaria de fazer uma camiseta personalizada pela Artes & Focinhos.';
  const linkWhatsAppPersonalizada = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagemPersonalizada)}`;

  const toggleCard = (id) => {
    setSelecionadoId((atual) => (atual === id ? null : id));
  };

  // Fecha o popup com a tecla Esc e trava a rolagem do fundo enquanto aberto
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setModalAberto(false);
    };

    if (modalAberto) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [modalAberto]);

  return (
    <main className="prontas-container">
      <div className="prontas-content">
        <div className="prontas-top-bar">
          <h1 className="prontas-title">Camisetas Artes & Focinhos</h1>
        </div>

        <p className="prontas-subtitle">
          Modelos tradicionais, baby look e dry fit a pronta entrega — ou personalizadas com a sua foto, 
            arte ou frase.
            Clique em um modelo para ver os detalhes do tecido.<br></br>
            Para ver os modelos disponíveis a pronta entrega ou saber mais sobre personalização, 
            chame no WhatsApp.
        </p>

        <div className="prontas-cta-wrapper">
          <a
            href={linkWhatsAppPronta}
            target="_blank"
            rel="noopener noreferrer"
            className="prontas-whatsapp-btn"
          >
            Pedir pelo WhatsApp
          </a>
          <button
            type="button"
            className="prontas-personalizar-btn"
            onClick={() => setModalAberto(true)}
          >
            Quero Personalizar
          </button>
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

      {/* Popup (Modal) de Personalização */}
      {modalAberto && (
        <div
          className="modal-overlay"
          onClick={() => setModalAberto(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-personalizar-titulo"
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setModalAberto(false)}
              aria-label="Fechar popup"
            >
              ✕
            </button>

            <h2 id="modal-personalizar-titulo" className="modal-title">
              Como Funciona a Personalização
            </h2>
            <p className="modal-subtitle">
              Crie com a sua foto, imagem, frase ou arte exclusiva.
            </p>

            <div className="modal-body-grid">
              <div className="modal-images">
                <img
                  src="/public/images/arte.png"
                  alt="Exemplo de camiseta personalizada com estampa pet"
                  className="modal-img"
                />
                <img
                  src="/public/images/foto.PNG"
                  alt="Detalhe de camiseta personalizada Artes & Focinhos"
                  className="modal-img"
                />
              </div>

              <div className="modal-info-col">
                <ol className="modal-steps">
                  <li>
                    <strong>Escolha o modelo, tecido e tamanho:</strong>
                    <ul>
                      <li>Modelagem: Camiseta tradicional ou Baby look.</li>
                      <li>Tecido: Poliéster ou 100% Algodão fio 30.1 penteado.</li>
                      <li>Tamanho: Selecione a numeração desejada.</li>
                    </ul>
                  </li>
                  <li>
                    <strong>Envie sua ideia:</strong> Mande sua foto, desenho,
                    estampa ou conte o que você quer criar.
                  </li>
                  <li>
                    <strong>Alinhamos os detalhes:</strong> Confirmamos o tamanho
                    e a posição da estampa, o prazo de produção e o valor pelo
                    WhatsApp antes de produzir.
                  </li>
                  <li>
                    <strong>Prazo de produção:</strong> Como cada peça é feita sob
                    medida para você, pedimos uma antecedência de 1 a 2 semanas
                    para a personalização.
                  </li>
                </ol>

                <div className="modal-footer">
                  <a
                    href={linkWhatsAppPersonalizada}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="prontas-whatsapp-btn"
                  >
                    Chamar no WhatsApp para personalizar
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}