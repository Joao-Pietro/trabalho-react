# 🎮 Game Central - Projeto React + Vite

Um projeto educacional de portfólio showcasing com temas de jogos, desenvolvido com **React** e **Vite** para demonstrar boas práticas de estrutura de projeto, organização de componentes e responsividade.

## 📋 Estrutura do Projeto

```
meu-projeto/
├── src/
│   ├── components/
│   │   ├── Header.jsx           # Cabeçalho reutilizável
│   │   ├── Header.css
│   │   ├── Footer.jsx           # Rodapé reutilizável
│   │   └── Footer.css
│   ├── pages/
│   │   ├── Home.jsx             # Página inicial com boas-vindas
│   │   ├── Home.css
│   │   ├── Games.jsx            # Página com catálogo de jogos
│   │   └── Games.css
│   ├── assets/
│   │   └── imagens/             # Pasta para imagens locais
│   ├── App.jsx                  # Componente principal
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
└── index.html
```

## ✨ Funcionalidades

- ✅ **Componentes Reutilizáveis**: Header e Footer com estilos elegantes
- ✅ **Múltiplas Páginas**: Home e Games com conteúdo temático
- ✅ **Design Responsivo**: Otimizado para desktop, tablet e mobile
- ✅ **Imagens Online**: Integração com URLs de imagens externas
- ✅ **Links Externos**: Tags `<a>` com links para sites de jogos
- ✅ **Navegação**: Menu interativo para alternar entre páginas
- ✅ **Estilos Modernos**: Gradientes, sombras e animações suaves

## 🚀 Como Usar

### 1. Instalação de Dependências
```bash
npm install
```

### 2. Executar Servidor de Desenvolvimento
```bash
npm run dev
```
O aplicativo estará disponível em `http://localhost:5173/`

### 3. Build para Produção
```bash
npm run build
```

### 4. Preview da Build
```bash
npm run preview
```

## 📖 Componentes

### Header Component
Componente reutilizável que exibe o título e subtítulo do site com estilo gradiente.

```jsx
import Header from './components/Header'

<Header />
```

### Footer Component
Componente reutilizável que mostra informações de copyright e links úteis.

```jsx
import Footer from './components/Footer'

<Footer />
```

### Home Page
Página inicial com:
- Mensagem de boas-vindas
- Características principais em cards
- Design amigável e intuitivo

### Games Page
Página com catálogo de 6 jogos populares:
- Cards com imagens e descrições
- Links externos para Sites oficiais
- Grid responsivo que se adapta a diferentes tamanhos

## 🎨 Estilos e Design

- **Paleta de Cores**:
  - Primária: Gradiente #667eea → #764ba2
  - Secundária: Cinza escuro #2d3436
  - Fundo: Branco e cinza claro

- **Responsividade**:
  - Desktop: versão completa
  - Tablet: ajustes de espaçamento
  - Mobile: layout coluna e texto reduzido

## 🔧 Tecnologias Utilizadas

- **React**: Framework JavaScript para UI
- **Vite**: Build tool rápido e moderno
- **CSS3**: Estilos, flexbox, grid e media queries
- **JavaScript ES6+**: Sintaxe moderna

## 📝 Notas de Desenvolvimento

- Evite repetir código - use componentes para seções reutilizáveis
- Organize bem as pastas separando componentes e páginas
- Mantenha o código indentado e com nomes claros
- Use imagens da web ou local para melhor performance
- Teste a responsividade em diferentes tamanhos de tela

## 🎯 Próximas Melhorias

- [ ] Adicionar página de detalhes individuais de jogos
- [ ] Implementar filtros/busca de jogos
- [ ] Adicionar formulário de contato funcional
- [ ] Integrar com API de jogos
- [ ] Implementar temas (light/dark mode)
- [ ] Adicionar animações mais avançadas

## 📄 Licença

Este projeto é fornecido para fins educacionais.
