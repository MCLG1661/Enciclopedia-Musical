# 🎵 Enciclopédia Musical

> **Aplicação web interativa para explorar artistas, estilos, décadas, DJs e festivais a partir de uma base de conhecimento musical em JSON.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![JSON](https://img.shields.io/badge/JSON-Data-5E5C5C?style=for-the-badge&logo=json&logoColor=white)
![Responsive Web Design](https://img.shields.io/badge/Responsive-Web%20Design-0ea5e9)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)

## English Overview

An interactive music encyclopedia built around a JSON knowledge base. Visitors can explore artists, genres, decades, DJs, and festivals through a web interface.

---

## 🌐 Aplicação Online

🚀 **[Acesse a Enciclopédia Musical](https://enciclopedia-musical.vercel.app/)**

A aplicação está publicada na **Vercel** e pode ser utilizada diretamente pelo navegador.

---

## 🖼️ Preview da Aplicação

### Tela principal

![Tela principal da Enciclopédia Musical](assets/enciclopedia-home.png)

### Pesquisa e exploração de conteúdo

![Resultados de pesquisa da Enciclopédia Musical](assets/enciclopedia-search.png)

---

## 💼 Sobre o Projeto

A **Enciclopédia Musical** é uma aplicação web desenvolvida para organizar e disponibilizar informações sobre diferentes dimensões da música, reunindo artistas, bandas, DJs, estilos, décadas e festivais em uma experiência de pesquisa e exploração de conteúdo.

O projeto utiliza uma base de conhecimento estruturada em **JSON**, enquanto **JavaScript** é responsável pela pesquisa, filtragem e apresentação dinâmica das informações na interface.

A aplicação teve origem na **Imersão Dev da Alura** e foi expandida como projeto de estudo e portfólio, aplicando conceitos de desenvolvimento front-end, manipulação de dados e construção de interfaces interativas.

---

## 🎯 Objetivo

Construir uma aplicação capaz de transformar uma base estruturada de informações musicais em uma experiência simples e interativa de consulta.

O projeto procura conectar três componentes principais:

```text
Base de conhecimento
        ↓
Pesquisa e filtragem
        ↓
Exploração do conteúdo
```

A proposta é permitir que diferentes dimensões da história e da cultura musical sejam pesquisadas a partir de uma única interface.

---

## ✨ Funcionalidades

### 🔍 Pesquisa e exploração musical

A aplicação permite pesquisar e explorar conteúdos relacionados a:

- décadas;
- estilos musicais;
- bandas;
- artistas;
- DJs;
- festivais.

### 📚 Base de conhecimento

As informações são armazenadas em uma estrutura **JSON**, utilizada pela aplicação como fonte para pesquisa e recuperação dos conteúdos.

### 🎼 Resultados dinâmicos

O JavaScript processa as consultas realizadas pelo usuário, filtra os dados disponíveis e apresenta os resultados encontrados na interface.

### 🗂️ Cards de conteúdo

Os resultados são organizados visualmente em cards, facilitando a leitura e a exploração das informações musicais.

### 📱 Interface responsiva

A aplicação utiliza princípios de **Responsive Web Design**, permitindo adaptação da interface a diferentes tamanhos de tela.

---

## 🎯 Exemplos de Busca

Alguns exemplos de conteúdos que podem ser explorados:

| Categoria | Exemplos |
|---|---|
| **Décadas** | `anos 60`, `década de 80` |
| **Estilos** | `rock`, `hip hop`, `eletrônica` |
| **Artistas** | `The Beatles`, `DJ Memê`, `Racionais` |
| **Festivais** | `Coachella`, `Rock in Rio` |

---

## 🔄 Como a Aplicação Funciona

```text
Usuário
   ↓
Campo de pesquisa
   ↓
JavaScript
   ↓
Consulta à base JSON
   ↓
Filtragem dos dados
   ↓
Renderização dos resultados
   ↓
Exploração do conteúdo
```

Essa estrutura separa a **base de conhecimento**, a **lógica de pesquisa** e a **apresentação dos resultados**, tornando o funcionamento da aplicação mais organizado e compreensível.

---

## 🛠️ Tecnologias Utilizadas

### Front-end

**HTML5**  
Estrutura e organização semântica da aplicação.

**CSS3**  
Estilização, organização visual e responsividade.

**JavaScript (ES6+)**  
Lógica de pesquisa, filtragem dos dados e interação com a interface.

### Dados

**JSON**  
Estruturação da base de conhecimento musical utilizada pela aplicação.

### Layout

**CSS Grid**  
Organização dos componentes e conteúdos.

**Flexbox**  
Construção de layouts flexíveis e adaptáveis.

### Deploy

**Vercel**  
Hospedagem e disponibilização pública da aplicação.

---

## 📁 Estrutura do Projeto

```text
Enciclopedia-Musical/
│
├── index.html
├── style.css
├── script.js
├── data.json
└── README.md
```

### Responsabilidades

```text
index.html
└── Estrutura da interface

style.css
└── Layout, identidade visual e responsividade

script.js
└── Pesquisa, filtragem e renderização

data.json
└── Base de conhecimento musical
```

---

## 📱 Responsive Web Design

A interface foi desenvolvida para se adaptar a diferentes tamanhos de tela.

```text
Mobile
   ↓
Tablet
   ↓
Desktop
```

O projeto utiliza recursos como:

- CSS Grid;
- Flexbox;
- layouts flexíveis;
- adaptação dos componentes;
- organização responsiva do conteúdo.

---

## 💡 Competências Demonstradas

O desenvolvimento da Enciclopédia Musical envolve conhecimentos e práticas relacionados a:

- desenvolvimento front-end;
- HTML5;
- CSS3;
- JavaScript;
- manipulação de dados JSON;
- DOM;
- pesquisa e filtragem de informações;
- estruturação de dados;
- renderização dinâmica de conteúdo;
- CSS Grid;
- Flexbox;
- Responsive Web Design;
- construção de interfaces interativas;
- deploy com Vercel.

---

## 🚀 Executando Localmente

Clone o repositório:

```bash
git clone https://github.com/MCLG1661/Enciclopedia-Musical.git
```

Entre na pasta:

```bash
cd Enciclopedia-Musical
```

Sirva a pasta pelo **Live Server** do VS Code ou execute `python -m http.server 8000` se tiver Python 3. Com Python, abra `http://localhost:8000/`. A página carrega `data.json` por HTTP.

---

## 📌 Origem e Evolução

O projeto foi desenvolvido a partir da **Imersão Dev da Alura** e utilizado como exercício prático para evolução de conhecimentos em desenvolvimento web.

A partir da proposta inicial, a aplicação foi estruturada como uma **enciclopédia musical interativa**, reunindo diferentes categorias de informação em uma base consultável através da interface.

---

## 👤 Autor

**Marcus Guedes**

Marketing • Gestão de Projetos • Data Analytics • Inteligência Artificial aplicada a negócios

- GitHub: [MCLG1661](https://github.com/MCLG1661)
- LinkedIn: [Marcus Guedes](https://www.linkedin.com/in/marcusguedes/)

---

⭐ Projeto de estudo e portfólio voltado à aplicação prática de **JavaScript, manipulação de dados JSON, pesquisa de informações e Responsive Web Design**.
