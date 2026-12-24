import React from 'react';
import { Link } from 'react-router-dom';
import './personalizadas.css';

export default function PersonalizadaPage() {
  const whatsappNumber = '5541999218178';
  const whatsappMessage = encodeURIComponent(
    'Olá! Gostaria de fazer uma camiseta personalizada pela Artes & Focinhos.'
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <main className="personalizada-container">
      <div className="personalizada-content">
        <header className="personalizada-header">
          <h1 className="personalizada-title">
            Camisetas personalizadas do jeito que você imaginar!
          </h1>
          <p className="personalizada-subtitle">
            Crie com a sua foto, imagem, frase ou arte exclusiva — ou escolha um
            modelo a pronta entrega para envio rápido.
          </p>
        </header>

        <div className="personalizada-grid">
          {/* Coluna da esquerda: imagens */}
          <div className="personalizada-images">
            <img
              src="/public/images/arte.png"
              alt="Exemplo de camiseta personalizada com estampa pet"
              className="personalizada-img img-top"
            />
            <img
              src="/public/images/foto.PNG"
              alt="Detalhe de camiseta personalizada Artes & Focinhos"
              className="personalizada-img img-bottom"
            />
          </div>

          {/* Coluna da direita: botão em cima e texto abaixo */}
          <div className="personalizada-info">
            <div className="personalizada-top-action">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-azul"
              >
                Personalizar minha camiseta
              </a>
            </div>

            <div className="personalizada-steps">
              <h2>Como Funciona a Personalização</h2>
              <ol>
                <li>
                  <strong>Escolha o modelo, tecido e tamanho:</strong>
                  <ul>
                    <li>Modelagem: Camiseta tradicional ou Baby look.</li>
                    <li>
                      Tecido: Poliéster ou 100% Algodão fio 30.1 penteado.
                    </li>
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
                  <strong>Prazo de produção: </strong>como cada peça é feita sob medida para você, pedimos uma antecedência de 1 a 2 semanas para a personalização.
                </li>
              </ol>
            </div>
          </div>
        </div>

        {/* Botão inferior direito */}
        <div className="personalizada-bottom-action">
          <Link to="/camisetas/pronta-entrega" className="btn-azul">
            Pronta entrega
          </Link>
        </div>
      </div>
    </main>
  );
}