# Template a Partir de Captura e Formulas

## Objetivo
Montar template reaproveitando captura parametrica validada e formulas homologadas, reduzindo tempo de implantacao.

## Sequencia recomendada
1. Confirmar versao da captura.
2. Confirmar versao das formulas.
3. Montar o template com vinculos explicitos.
4. Testar cenarios nominal, minimo e maximo.

## Procedimento operacional

### 1. Selecionar base da captura
1. Carregue a versao aprovada da captura.
2. Verifique variaveis obrigatorias da peca.
3. Confirme limites tecnicos herdados.

### 2. Aplicar pacote de formulas
1. Vincule formulas por grupo funcional.
2. Revise dependencia entre regras.
3. Garanta que cada `out_` esteja mapeado em geometria.

### 3. Configurar metadados do template
1. Informe categoria, dificuldade e publico-alvo.
2. Descreva entradas obrigatorias para uso correto.
3. Registre versoes de captura e formulas no cabecalho tecnico.

### 4. Executar validacao cruzada
1. Gere molde com tres perfis de medida.
2. Compare comportamento entre perfis.
3. Marque variacoes aceitaveis e desvios bloqueantes.

## Indicadores de qualidade
- Taxa de geracao sem erro.
- Consistencia de medidas criticas.
- Tempo medio de preenchimento para o usuario.
- Quantidade de ajustes manuais apos geracao.

## Erros comuns
- Vincular formula de versao diferente da captura.
- Deixar `out_` sem mapeamento final.
- Publicar sem validar perfil extremo.
- Nao registrar mudanca de comportamento no resumo tecnico.

## Proximos passos
- Concluir ciclo em [Versionamento e Publicacao de Template](versionamento-e-publicacao-de-template.md).
