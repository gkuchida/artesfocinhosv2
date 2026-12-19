# Artes & Focinhos — Site Institucional e Catálogo

Site da **Artes & Focinhos**, loja de Curitiba (PR) especializada em moda pet, acessórios pet, artesanatos para casa e camisetas personalizadas e a pronta entrega.

## Tecnologias

- **React** + **Vite**
- **React Router DOM** (`react-router-dom`)
- **CSS3** (estilização modular por página/componente)

## Funcionalidades e Páginas

- **Início (`/`)**: Banner principal (hero) e cards de navegação para as categorias.
- **Camisetas Personalizadas (`/camisetas`)**: Explicação do passo a passo para personalização (modelagem, tecido, tamanho e envio da arte) e atalho para pronta entrega.
- **Camisetas a Pronta Entrega (`/camisetas/pronta-entrega`)**: Grade com 5 opções (tradicional, baby look e esporte em algodão fio 30.1 penteado e poliéster) com explicação do tecido ao clicar no card.
- **Moda Pet (`/moda-pet`)**: Catálogo de peças pet com painel de detalhes e link direto para pedido via WhatsApp.
- **Acessórios Pet (`/acessorios`)**: *(em desenvolvimento)*
- **Artesanatos (`/artesanatos`)**: *(em desenvolvimento)*
- **Sobre (`/sobre`)**: *(em desenvolvimento)*

## Estrutura de Pastas

```text
src/
├── header/
│   ├── page.jsx
│   └── Header.css
├── footer/
│   ├── page.jsx
│   └── Footer.css
├── personalizada/
│   ├── page.jsx
│   └── personalizada.css
├── camisetasprontas/
│   ├── page.jsx
│   └── camisetasprontas.css
├── modapet/
│   ├── page.jsx
│   └── modapet.css
├── App.jsx
└── App.css
public/
└── images/