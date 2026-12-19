import React from 'react';
import { Phone, Camera, Globe, Mail, MapPin } from 'lucide-react';
import './Footer.css';

function Footer() {
  const numeroWhatsApp = "5541999218178";
  const mensagemWhats = encodeURIComponent("Olá! Vim pelo site da Artes & Focinhos e gostaria de mais informações.");
  const linkWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensagemWhats}`;

  return (
    <footer className="footer">
      <a href={linkWhatsApp} target="_blank" rel="noopener noreferrer" className="footer-item">
        <Phone size={22} />
        <span>(41) 99921-8178</span>
      </a>
      <a href="https://instagram.com/artesfocinhos" target="_blank" rel="noopener noreferrer" className="footer-item">
        <Camera size={22} />
        <span>@artesfocinhos</span>
      </a>
      <div className="footer-item">
        <Globe size={22} />
        <span>Artes & Focinhos</span>
      </div>
      <a href="mailto:artesfocinhos@gmail.com" className="footer-item">
        <Mail size={22} />
        <span>artesfocinhos@gmail.com</span>
      </a>
      <div className="footer-item">
        <MapPin size={22} />
        <span>Curitiba - Paraná</span>
      </div>
    </footer>
  );
}

export default Footer;