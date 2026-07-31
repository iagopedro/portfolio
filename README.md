# Portfolio Digital

Portfolio pessoal desenvolvido com Angular 22 e Angular Material.

## Requisitos

- Node.js 20+
- npm 10+

## Setup

```bash
npm install
```

## Desenvolvimento

```bash
npm start
```

Acesse em http://localhost:4200.

## Build de Producao

```bash
npm run build
```

## Deploy no GitHub Pages

1. Crie um repositorio chamado portfolio no GitHub
2. Conecte o repositorio local:
   ```bash
   git remote add origin https://github.com/iagopedro/portfolio.git
   ```
3. Faca o deploy:
   ```bash
   npm run deploy
   ```
4. No GitHub, va em Settings > Pages e selecione a branch gh-pages

O site estara disponivel em: https://iagopedro.github.io/portfolio/

## Personalizar

- **Foto de perfil**: coloque sua foto em `public/assets/eu.png`
- **Dados pessoais**: edite os componentes em src/app/components/
- **Cores**: altere as variaveis CSS em src/styles.scss

## Estrutura

```
src/app/
  components/
    header/    - Barra de navegacao fixa
    hero/      - Secao principal com foto e apresentacao
    about/     - Sobre mim e tecnologias
    projects/  - Grid de projetos
    contact/   - Links de contato
    footer/    - Rodape
```
