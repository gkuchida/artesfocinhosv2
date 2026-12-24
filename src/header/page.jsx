import React from 'react';
import { NavLink } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-top">
        <div className="logo-area">
          <img
            src="/public/images/logotipo.PNG"
            alt="Logo Artes & Focinhos"
            className="logo-img"
          />
          <span className="logo-subtitle">Moda Pet</span>
        </div>
        <h1 className="site-title">Artes & Focinhos</h1>
        <div className="header-spacer"></div>
      </div>

      <nav className="navbar">
        <NavLink to="/" end className="nav-link">
          Início
        </NavLink>
        <NavLink to="/modapet" className="nav-link">
          Moda Pet
        </NavLink>        
        <NavLink to="/acessorios" className="nav-link">
          Acessórios Pet
        </NavLink>
         <NavLink to="/camisetas" className="nav-link">
          Camisetas
        </NavLink>
        <NavLink to="/artesanatos" className="nav-link">
          Artesanatos
        </NavLink>       
        <NavLink to="/sobre" className="nav-link">
          Sobre
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;