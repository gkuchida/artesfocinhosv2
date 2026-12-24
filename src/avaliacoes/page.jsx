import React from 'react';
import './avaliacoes.css';

const AVALIACOES = [
  {
    id: 1,
    texto: 'A roupinha ficou perfeita! Muito lindo mesmo!! 🐶',
    autor: 'Cliente Verificado',
    origem: 'Avaliação enviada via Instagram',
    sigla: 'IG',
    nota: 5,
  },
  {
    id: 2,
    texto: '"Já quero encomendar mais!!💕"',
    autor: 'Cliente Verificado',
    origem: 'Avaliação enviada via WhatsApp',
    sigla: 'NL',
    nota: 5,
  },
  {
    id: 3,
    texto: 'A roupinha serviu e ficou uma graça! 👏',
    autor: 'Cliente Verificado',
    origem: 'Avaliação enviada via Instagram',
    sigla: 'AM',
    nota: 5,
  }, 
  {
    id: 4,
    texto: 'Ficaram lindas essas meninas! Difícil foi tirar a foto pra te mandar 🐾',
    autor: 'Cliente Verificado',
    origem: 'Avaliação enviada via WhatsApp',
    sigla: 'PM',
    nota: 5,
  },   
  {
    id: 5,
    texto: 'A roupinha ficou perfeita! Olha ele com os novos modelos ✨',
    autor: 'Cliente Verificado',
    origem: 'Avaliação enviada via WhatsApp',
    sigla: 'NSA',
    nota: 5,
  },  
  {
    id: 6,
    texto: 'Ficaram lindas! Olha as meninas nessa foto ❤',
    autor: 'Cliente Verificado',
    origem: 'Avaliação enviada via WhatsApp',
    sigla: 'VIF',
    nota: 5,
  }, 
  {
    id: 7,
    texto: 'Adorei as roupinhas, muito fofas e quentinhas! 💖',
    autor: 'Cliente Verificado',
    origem: 'Avaliação enviada via WhatsApp',
    sigla: 'BO',
    nota: 5,
  },   
  {
    id: 8,
    texto: 'Minhas roupinhas novas! Obrigada @artesfocinhos 😍',
    autor: 'Cliente Verificado',
    origem: 'Avaliação enviada via Instagram',
    sigla: 'BM',
    nota: 5,
  } 
];

export default function Avaliacoes() {
  return (
    <section className="avaliacoes-section" aria-labelledby="avaliacoes-titulo">
      <div className="avaliacoes-header">
        <span className="avaliacoes-badge">🐾 Resultados Comprovados</span>
        <h2 id="avaliacoes-titulo" className="avaliacoes-titulo">
          Veja o que nossos clientes dizem
        </h2>
        <div className="avaliacoes-resumo">
          <span className="avaliacoes-estrelas" aria-label="5 de 5 estrelas">
            ★★★★★
          </span>
          <span className="avaliacoes-nota">5.0/5 em satisfação</span>
        </div>
      </div>

      <div className="avaliacoes-grid">
        {AVALIACOES.map((item) => (
          <article key={item.id} className="avaliacao-card">
            <span className="avaliacao-aspas" aria-hidden="true">“</span>
            <div className="avaliacao-estrelas" aria-hidden="true">
              {'★'.repeat(item.nota)}
            </div>
            <p className="avaliacao-texto">“{item.texto}”</p>
            <footer className="avaliacao-autor">
              <div className="avaliacao-avatar">{item.sigla}</div>
              <div className="avaliacao-info">
                <strong>{item.autor}</strong>
                <span>{item.origem}</span>
              </div>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}