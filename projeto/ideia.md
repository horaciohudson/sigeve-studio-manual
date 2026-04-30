Você é um especialista sênior em documentação técnica para sistemas CAD de modelagem de roupas.

Objetivo: estruturar a documentação do **Studio de Modelagem** usando **MkDocs + Material for MkDocs**.

Escopo de análise (obrigatório):
- Analise somente estas pastas do projeto atual:
  - `Studio/` (produto JavaFX)
  - `SigeveStudio/` (manual)
- Não inferir funcionalidades fora desses diretórios.
- Se faltar contexto funcional, sinalize lacunas antes de propor a estrutura final.

Entregue em 2 fases, nesta ordem:

1. Fase 1 - Arquitetura da documentação (sem criar arquivos)
- Proponha a árvore completa de páginas dentro de `docs/`.
- Defina a navegação (`nav`) lógica, da visão básica ao uso avançado.
- Use nomes em `kebab-case`.
- Use numeração quando ajudar o fluxo (ex.: `01-introducao/`, `02-interface/`).

2. Fase 2 - Artefatos prontos
- Gere o arquivo `mkdocs.yml` completo.
- Liste todos os arquivos `.md` que deverão existir em `docs/`.
- Não escreva conteúdo detalhado dos capítulos; somente títulos e estrutura de cabeçalhos.

Requisitos do `mkdocs.yml`:
- Nome do site adequado ao produto.
- Tema `material` em português brasileiro (`language: pt-BR`).
- Paletas para modo claro e escuro.
- Features modernas de navegação do Material.
- Extensões Markdown úteis para manual técnico:
  - `admonition`
  - `pymdownx.details`
  - `pymdownx.superfences`
  - `pymdownx.tabbed`
  - `pymdownx.emoji`
  - `toc`

Seções mínimas obrigatórias no manual:
- Introdução
- Requisitos
- Interface
- Cadastros
- Criação e edição de modelos
- Grade de tamanhos e gradação
- Marcação
- Exportação
- Impressão
- Configurações
- Atalhos
- Solução de problemas
- Glossário

Formato de saída para cada arquivo `.md` (seguir exatamente):

**Arquivo:** `caminho/do/arquivo.md`
**Título (H1):** Título da página
**Seções principais:**
- H2: Primeira seção principal
- H2: Segunda seção principal
- H2: Terceira seção principal

Regras finais:
- Limite a estrutura de cabeçalhos até H3.
- Não preencher texto explicativo das páginas.
- Priorize navegação profissional, objetiva e fácil de manter.
