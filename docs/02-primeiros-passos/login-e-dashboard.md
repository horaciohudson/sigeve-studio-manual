# Login e Dashboard

## Login do Studio
A autenticacao ocorre via Gateway e cria a sessao usada pelos modulos durante a operacao.

### Campos principais
`Usuario` e `Senha` sao obrigatorios. Mensagens de erro aparecem na propria tela de login.

### Comportamentos relevantes
A janela de login persiste tamanho, lembra ultimo usuario e permite modo de cadastro (quando habilitado).

## Leitura do Dashboard
O Dashboard e o ponto central de navegacao do Studio.

### Blocos de interface
- Cabecalho com usuario e data.
- Menu lateral por dominio (CAD, Modelagem, Producao e Sistema).
- Cartoes de acesso rapido.
- Barra de status na base da tela.

### Modulos de acesso direto
Editor CAD, Templates, Moldes Digitais, Medidas, Graduacao, Fichas Tecnicas, Custos, Materia-Prima, Encaixe, Projetos, Relatorios e Configuracoes.

## Rotina recomendada apos login

### Checklist de sessao
1. Confirmar usuario autenticado.
2. Confirmar status operacional.
3. Abrir modulo inicial do trabalho do dia.

### Encerramento correto
Ao fechar a aplicacao, o Studio tenta encerrar sessao e workers de fundo de forma segura.
