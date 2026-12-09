# Portfólio pessoal | Caio Martins

[![Acessar portfólio](https://img.shields.io/badge/Acessar%20Portfólio-Netlify-8ECAE6?style=for-the-badge&logo=netlify&logoColor=white)](https://caio-martins-portfolio.netlify.app/)

Portfólio web desenvolvido durante o curso técnico em Desenvolvimento de Sistemas do SENAI. O projeto apresenta minha trajetória, meus conhecimentos técnicos e os projetos que venho desenvolvendo, com foco em Back-End, APIs REST e bancos de dados.

## Acesse meu portfólio

O portfólio está hospedado na Netlify e integrado ao GitHub para publicação automática das atualizações realizadas na branch `main`.

- **Site:** [caio-martins-portfolio.netlify.app](https://caio-martins-portfolio.netlify.app/)
- **Repositório:** [portfolio-pessoal](https://github.com/caiomarcellino11/portfolio-pessoal)

## Objetivo

Reunir meus projetos acadêmicos e pessoais em um único lugar, apresentar minha formação e facilitar o contato com empresas e recrutadores. O site também permite acompanhar minha evolução na área de tecnologia.

## Tecnologias do portfólio

- HTML5 — estrutura semântica e conteúdo.
- CSS3 — identidade visual, layout responsivo e impressão.
- JavaScript — carrosséis, visualização de imagens e impressão.
- Inter — fonte personalizada carregada localmente.
- Git e GitHub — versionamento do projeto.
- Netlify — hospedagem e publicação contínua.

## Funcionalidades

- Apresentação pessoal com fotografia.
- Formação acadêmica no SESI e SENAI.
- Apresentação de habilidades, tecnologias e interesses.
- Projetos com descrições, capturas de tela e links para os repositórios.
- Carrosséis de imagens independentes, com miniaturas, setas e navegação pelo teclado.
- Visualizador ampliado com opção de tela cheia quando suportada pelo navegador.
- Download do currículo profissional em PDF.
- Impressão do portfólio em formato A4, separada do download do currículo.
- Interface adaptável a computadores, tablets e celulares.
- Integração com GitHub e LinkedIn.
- Publicação automática pela Netlify.

## Identidade visual

O design utiliza preto neutro, branco e azul bebê, com tipografia Inter, bordas discretas e destaque para os projetos.

A proposta visual prioriza simplicidade, legibilidade, organização e identidade profissional.

| Uso | Cor |
| --- | --- |
| Fundo principal | `#101010` |
| Componentes | `#181818` |
| Bordas | `#303030` |
| Títulos | `#FAFAFA` |
| Textos secundários | `#B5B5B5` |
| Destaques | `#8ECAE6` |

## Projeto em destaque: Sistema APR

Aplicação web desenvolvida em equipe no SENAI para organizar a elaboração e a emissão de Análises Preliminares de Risco (APR).

O sistema utiliza Laravel, PostgreSQL, Sanctum, testes automatizados e implantação com Docker e Render.

### Tecnologias utilizadas no Sistema APR

- PHP
- Laravel
- Laravel Sanctum
- PostgreSQL
- SQLite
- HTML5
- CSS3
- JavaScript
- PHPUnit
- Docker
- Render

### Links do projeto

- [Repositório do Sistema APR](https://github.com/caiomarcellino11/sistema-apr)
- [Demonstração online](https://sistema-apr.onrender.com/)

A demonstração possui finalidade educacional, deve ser utilizada apenas com dados fictícios e não substitui uma avaliação profissional de riscos.

## Recursos de CSS aplicados

O portfólio foi desenvolvido considerando os requisitos técnicos do Projeto Integrador do SENAI.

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
│
├── js/
│   └── script.js
│
├── fonts/
│   ├── InterVariable.woff2
│   └── LICENSE.txt
│
├── images/
│   ├── perfil/
│   │   └── caio-perfil.jpg
│   │
│   └── projetos/
│       └── apr/
│           ├── dashboard.png
│           ├── login.png
│           ├── criar-apr.png
│           ├── catalogo.png
│           └── impressao.png
│
├── curriculo/
│   └── caio-m-marcellino.pdf
│
├── index.html
└── README.md
```

## Como executar localmente

### 1. Clone o repositório

```bash
git clone https://github.com/caiomarcellino11/portfolio-pessoal.git
```

### 2. Acesse a pasta

```bash
cd portfolio-pessoal
```

### 3. Abra no Visual Studio Code

```bash
code .
```

### 4. Execute o projeto

Abra o arquivo `index.html` diretamente no navegador ou utilize a extensão Live Server do Visual Studio Code.

O portfólio é estático e não requer instalação de dependências, banco de dados ou servidor Back-End.

Os logotipos externos podem depender de conexão com a internet.

## Hospedagem e deploy

O portfólio utiliza a Netlify como plataforma de hospedagem, integrada ao repositório GitHub.

| Configuração | Valor |
| --- | --- |
| Plataforma | Netlify |
| Repositório | portfolio-pessoal |
| Branch de produção | `main` |
| Build command | Não necessário |
| Publish directory | `.` |
| Variáveis de ambiente | Não necessárias |
| Deploy | Automático |

### Fluxo de publicação

```text
Alterações no código
        ↓
Commit no Git
        ↓
Push para o GitHub
        ↓
Deploy automático na Netlify
        ↓
Portfólio atualizado
```

Após realizar alterações no projeto, utilize:

```bash
git add .
git commit -m "feat: atualiza portfolio pessoal"
git push origin main
```

Com a integração ativa, a Netlify realiza a publicação da nova versão automaticamente.

## Adicionando novos projetos

A estrutura do portfólio foi preparada para receber novos projetos sem a necessidade de reconstruir a interface.

Para adicionar um projeto:

1. Crie uma pasta para suas imagens em `images/projetos/`.
2. Adicione um novo `article` dentro de `.project-deck`.
3. Reutilize a estrutura da galeria existente.
4. Defina um valor exclusivo em `data-carousel`.
5. Informe o título em `data-carousel-title`.
6. Adicione as tecnologias, descrição e links do projeto.

Mantenha as seguintes classes:

- `.gallery-grid`
- `.gallery-item`
- `.gallery-image-link`

Cada imagem deve possuir um texto alternativo e uma legenda descritiva.

O JavaScript identifica as galerias automaticamente e cria os controles de navegação.

## Organização e manutenção

O código foi organizado em três arquivos principais, separando as responsabilidades da aplicação.

| Arquivo | Responsabilidade |
| --- | --- |
| `index.html` | Estrutura semântica e conteúdo |
| `css/style.css` | Estilização, responsividade e impressão |
| `js/script.js` | Interatividade e funcionalidades |

Essa separação facilita a manutenção, a leitura do código e a implementação de novas funcionalidades.

## Validação do projeto

- [x] Conferir o layout em diferentes tamanhos de tela.
- [x] Testar o carregamento das imagens, fonte e ícones.
- [x] Testar a navegação dos carrosséis.
- [x] Testar a visualização ampliada das imagens.
- [x] Conferir os links externos.
- [x] Verificar o download do currículo.
- [x] Conferir a impressão em formato A4.
- [x] Validar o acesso público pela Netlify.

## Melhorias futuras

- Adicionar novos projetos acadêmicos e pessoais.
- Atualizar as habilidades conforme minha evolução técnica.
- Aprimorar a acessibilidade.
- Otimizar o desempenho e o carregamento das imagens.
- Manter o currículo profissional atualizado.

## Autor

**Caio Martins**

Estudante de Desenvolvimento de Sistemas no SENAI, com foco em desenvolvimento Back-End, APIs REST e bancos de dados.

Atualmente em busca de uma oportunidade de estágio na área de tecnologia.

### Links profissionais

[![Portfólio](https://img.shields.io/badge/Portfólio-Netlify-8ECAE6?style=for-the-badge&logo=netlify&logoColor=white)](https://caio-martins-portfolio.netlify.app/)

[![GitHub](https://img.shields.io/badge/GitHub-181818?style=for-the-badge&logo=github&logoColor=white)](https://github.com/caiomarcellino11)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/caio-martins-8116013aa/)

---

Projeto acadêmico e pessoal, desenvolvido durante o curso técnico em Desenvolvimento de Sistemas do SENAI e mantido em constante evolução.
