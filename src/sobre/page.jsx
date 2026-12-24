import React, { useEffect, useState } from 'react';
import './sobre.css';

export default function SobrePage() {
  const [mostrarTopo, setMostrarTopo] = useState(false);

  const numeroWhatsApp = '5541999218178';
  const mensagemWhats = encodeURIComponent(
    'Olá! Vim pela página Sobre da Artes & Focinhos e gostaria de falar com vocês.'
  );
  const linkWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensagemWhats}`;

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

  return (
    <main className="sobre-container">
      <div className="sobre-content">
        <h1 className="sobre-title">Sobre a Artes &amp; Focinhos</h1>

        <section className="sobre-card">
          <h2 className="sobre-section-title">Como surgiu</h2>
          <p className="sobre-text">
            A Artes &amp; Focinhos nasceu de uma necessidade real: a nossa mascote
            tem um porte diferenciado, o que tornava muito difícil encontrar
            roupinhas com bom caimento. Foi assim que surgiu a ideia de produzir
            peças sob medida, pensadas para unir conforto, ajuste certo e estilo.
          </p>
        </section>

        <section className="sobre-card">
          <h2 className="sobre-section-title">O que fazemos</h2>
          <p className="sobre-text">
            Produzimos <strong>roupas pet</strong> para o inverno, verão e datas
            festivas — para <strong>macho ou fêmea, cachorro ou gato</strong>.
            Trabalhamos com peças a <strong>pronta entrega</strong>,{' '}
            <strong>por encomenda</strong> ou <strong>sob medida</strong>.
          </p>
          <p className="sobre-text">
            Com o passar do tempo, expandimos também para{' '}
            <strong>camisetas</strong> direcionadas ao público que ama pets, com
            estampas voltadas ao universo <em>love dog</em> — tanto modelos
            prontos quanto personalizados. Além disso, oferecemos{' '}
            <strong>acessórios pet</strong> e{' '}
            <strong>itens artesanais para a sua casa</strong>.
          </p>
        </section>

        <section className="sobre-card sobre-card-cta">
          <h2 className="sobre-section-title">Não paramos por aqui</h2>
          <p className="sobre-text">
            Tem algum produto em mente que não encontrou no site? Fale conosco
            para vermos a possibilidade de atender o seu pedido!
          </p>
          <a
            href={linkWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="sobre-whats-link"
          >
            Falar pelo WhatsApp
          </a>
        </section>
      </div>

      {mostrarTopo && (
        <button
          type="button"
          className="sobre-voltar-topo"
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