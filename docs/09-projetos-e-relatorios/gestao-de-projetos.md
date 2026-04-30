# Gestao De Projetos

## Objetivo da pagina
Organizar projetos de modelagem em um registro central, com metadados, status e vinculos para ficha tecnica e calculo de custos.

### Escopo da funcionalidade
Este modulo cobre criacao, edicao, exclusao e persistencia de projetos, alem de vinculos com dados tecnicos existentes.

### Quando usar este modulo
Use quando precisar agrupar informacoes de uma colecao, cliente ou lote em acompanhamento unico.

## Procedimento principal

### Passo a passo
1. Acesse `Projetos` pelo dashboard.
2. Clique em `Novo` para iniciar um registro limpo.
3. Preencha nome, cliente, referencia, status, datas e observacoes.
4. Use `Vincular Ficha` para associar uma ficha tecnica existente.
5. Use `Vincular Custo` para associar um calculo de custo existente.
6. Clique em `Salvar` para persistir.

### Validacoes e resultado esperado
- Nome do projeto e obrigatorio para salvar.
- O projeto salvo aparece na lista lateral para edicao futura.
- Vinculos exibem o item associado por nome/codigo quando disponivel.
- Exclusao remove o registro salvo e atualiza a lista.

## Boas praticas

### Nomear com padrao
Use padrao consistente (colecao + peca + versao) para facilitar busca.

### Atualizar status sempre
Mantenha status e prazos atualizados para leitura rapida do andamento.

### Vincular artefatos principais
Sempre associe ficha tecnica e custo quando existirem para rastreabilidade.

## Erros comuns
- Salvar sem nome.
- Esquecer vinculos tecnicos.
- Duplicar registros para a mesma peca sem criterio.

## Proximos passos
Siga para `Relatorios Operacionais` para consolidar contagens e medias.
