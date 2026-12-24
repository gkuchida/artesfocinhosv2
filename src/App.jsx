import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Header from './header/page.jsx';
import Footer from './footer/page.jsx';
import PersonalizadaPage from './personalizadas/page.jsx';
import CamisetasProntasPage from './camisetasprontas/page.jsx';
import './App.css';
import ModaPetPage from './modapet/page.jsx';
import AcessoriosPetPage from './acessorios/page.jsx';
import Artesanatos from './artesanato/page.jsx';
import SobrePage from './sobre/page.jsx';
import StatsCounter from './contadorentregas/page.jsx';
import Avaliacoes from './avaliacoes/page.jsx'; 

function Home() {
  const numeroWhatsApp = '5541999218178';
  const mensagemWhats = encodeURIComponent(
    'Olá! Vim pelo site da Artes & Focinhos e gostaria de fazer um pedido.'
  );
  const linkWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensagemWhats}`;

  const categorias = [
    {
      titulo: 'Camisetas',
      imagem: '/images/arte.png',
      descricao:
        'Com a sua foto, imagem ou arte exclusiva (além de modelos a pronta entrega).',
      rota: '/camisetas',
    },
    {
      titulo: 'Moda Pet',
      imagem: '/images/Matelasse_Jeans_Costas.PNG',
      descricao:
        'De peças leves para o verão a casacos quentinhos para o inverno.',
      rota: '/modapet',
    },
    {
      titulo: 'Acessórios Pet',
      imagem: '/images/Colarinho_Festivo.jpeg',
      descricao:
        'Bandanas, boinas e coleções especiais (Natal, Halloween e datas comemorativas).',
      rota: '/acessorios',
    },
    {
      titulo: 'Artesanatos',
      imagem: '/images/porta filtro.jpeg',
      descricao: 'Panos de prato e peças utilitárias feitas à mão.',
      rota: '/artesanatos',
    },
  ];

  return (
    <main className="main-content" id="inicio">
      {/* Banner Hero */}
      <section className="hero-banner">
        <div className="hero-image-container">
          <img
            src="/images/Matelasse_Jeans_Costas.PNG"
            alt="Roupinha Pet"
            className="hero-img"
          />
        </div>
        <div className="hero-text-container">
          <h2 className="hero-title">
            Do guarda-roupa do seu pet à decoração da sua casa.
          </h2>
          <p className="hero-subtitle">
            Moda pet, camisetas personalizadas e itens para casa. Pronta entrega
            e sob medida.
          </p>
          <div className="hero-button-wrapper">
            <a
              href={linkWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn"
            >
              Pedir pelo WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Grade de Categorias */}
      <section className="categories-grid">
        {categorias.map((item, index) => (
          <Link
            to={item.rota}
            className="category-card"
            key={index}
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <h3 className="card-title">{item.titulo}</h3>
            <div className="card-image-box">
              <img src={item.imagem} alt={item.titulo} className="card-img" />
            </div>
            <p className="card-description">{item.descricao}</p>
          </Link>
        ))}
      </section>
       <StatsCounter />
       <Avaliacoes />
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="page-container">
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/camisetas" element={<PersonalizadaPage />} />
          <Route
            path="/camisetas/pronta-entrega"
            element={<CamisetasProntasPage />}
          />
          <Route path="/modapet" element={<ModaPetPage />} />
          <Route path="/acessorios" element={<AcessoriosPetPage />} />
          <Route path="/artesanatos" element={<Artesanatos />} />
          <Route path="/sobre" element={<SobrePage />} />
        </Routes>      

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;