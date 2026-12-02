# Portfólio pessoal | Caio Martins

Portfólio web desenvolvido durante o curso técnico em Desenvolvimento de Sistemas do SENAI. O projeto apresenta minha trajetória, meus conhecimentos técnicos e os projetos que venho desenvolvendo, com foco em Back-End, APIs REST e bancos de dados.

## Objetivo

Reunir meus projetos acadêmicos e pessoais em um único lugar, apresentar minha formação e facilitar o contato com empresas e recrutadores. O site também permite acompanhar minha evolução na área de tecnologia.

## Tecnologias do portfólio

- HTML5 — estrutura semântica e conteúdo.
- CSS3 — identidade visual, layout responsivo e impressão.
- JavaScript — carrosséis, visualização de imagens e impressão.
- Inter — fonte personalizada carregada localmente.
- Git e GitHub — versionamento do projeto.

## Funcionalidades

- Apresentação pessoal, formação no SESI e SENAI, tecnologias e interesses.
- Projetos com descrições, capturas de tela e links para os repositórios.
- Carrosséis de imagens independentes, com miniaturas, setas e navegação pelo teclado.
- Visualizador ampliado com opção de tela cheia quando suportada pelo navegador.
- Download do currículo profissional em PDF.
- Impressão do portfólio em formato A4, separada do download do currículo.
- Interface adaptável a computadores, tablets e celulares.

## Identidade visual

O design utiliza preto neutro, branco e azul bebê, com tipografia Inter, bordas discretas e destaque para os projetos.

| Uso | Cor |
| --- | --- |
| Fundo principal | `#101010` |
| Componentes | `#181818` |
| Bordas | `#303030` |
| Títulos | `#FAFAFA` |
| Textos secundários | `#B5B5B5` |
| Destaques | `#8ECAE6` |

## Projeto em destaque: Sistema APR

Aplicação web desenvolvida em equipe no SENAI para organizar a elaboração e a emissão de Análises Preliminares de Risco (APR). Utiliza Laravel, PostgreSQL, Sanctum, testes automatizados e implantação com Docker e Render.

- [Repositório do Sistema APR](https://github.com/caiomarcellino11/sistema-apr)
- [Demonstração educacional](https://sistema-apr.onrender.com/)

A demonstração deve ser utilizada apenas com dados fictícios e não substitui uma avaliação profissional de riscos.

## Recursos de CSS aplicados

| Recurso | Aplicação |
| --- | --- |
| Seletores de elemento, classe, ID, agrupados e avançados | Estrutura, navegação e componentes |
| HEX, RGB, RGBA e `currentColor` | Paleta, transparências e indicadores |
| `linear-gradient()` | Apresentação inicial, botões e rodapé |
| CSS Columns | Texto da seção Sobre mim |
| `scale()`, `rotate()` e `translate()` | Ícones, imagens e interações |
| `transition` | Efeitos de interação |
| `animation` e `@keyframes` | Entrada da apresentação |
| `border-image` | Borda do projeto em destaque |
| Múltiplos backgrounds | Apresentação inicial |
| `@font-face` | Fonte Inter local |
| Media queries | Responsividade e redução de movimento |
| `@media print` e `@page` | Impressão A4 em fundo claro |

## Estrutura de pastas

```text
portfolio-pessoal/
├── css/
│   └── style.css
├── js/
│   └── script.js
├── fonts/
│   ├── InterVariable.woff2
│   └── LICENSE.txt
├── images/
│   ├── perfil/
│   │   └── caio-perfil.jpg
│   └── projetos/
│       └── apr/
│           ├── dashboard.png
│           ├── login.png
│           ├── criar-apr.png
│           ├── catalogo.png
│           └── impressao.png
├── curriculo/
│   └── caio-m-marcellino.pdf
├── index.html
└── README.md
```

## Como executar

1. Abra a pasta do projeto no Visual Studio Code.
2. Confira se as imagens, a fonte e o currículo estão nos caminhos indicados.
3. Abra `index.html` com a extensão Live Server.
4. Confira a navegação, os carrosséis, os links e os botões de download e impressão.

O portfólio é estático e não requer instalação de dependências, banco de dados ou servidor Back-End. Os logotipos externos podem depender de conexão com a internet.

## Adicionando novos projetos

Crie uma pasta para as imagens em `images/projetos/`. Adicione um novo `article` dentro de `.project-deck` na seção de projetos e reutilize a estrutura da galeria existente, com um valor exclusivo em `data-carousel` e o título em `data-carousel-title`.

Mantenha as classes `.gallery-grid`, `.gallery-item` e `.gallery-image-link`. Cada imagem deve ter um texto alternativo e uma legenda. O JavaScript identifica as galerias automaticamente e cria os controles de navegação.

## Validação antes da publicação

- [ ] Conferir o layout em diferentes tamanhos de tela.
- [ ] Testar o carregamento das imagens, fonte e ícones.
- [ ] Testar a navegação do carrossel e o visualizador.
- [ ] Conferir os links externos e o download do currículo.
- [ ] Conferir a impressão em A4.

## Autor

**Caio Martins** — estudante de Desenvolvimento de Sistemas, com foco em Back-End.

- [GitHub](https://github.com/caiomarcellino11)
- [LinkedIn](https://www.linkedin.com/in/caio-martins-8116013aa/)

---

Projeto acadêmico e pessoal, em evolução conforme o desenvolvimento de novos projetos.