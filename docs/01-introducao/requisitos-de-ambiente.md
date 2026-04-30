# Requisitos de Ambiente

## Requisitos de hardware
Use uma estacao com recursos suficientes para manter fluidez na edicao CAD e na renderizacao de visualizacoes.

### Recomendacao minima
CPU moderna, 8 GB de RAM, SSD e resolucao minima de tela que permita trabalhar com multiplas janelas.

### Recomendacao para uso intenso
16 GB de RAM ou mais e monitor com boa area util para CAD, dashboard e modulos auxiliares em paralelo.

## Requisitos de software
Garanta que o ambiente esteja alinhado com o stack JavaFX e servicos de autenticacao usados pelo Studio.

### Componentes principais
Java 17+, dependencias Maven resolvidas e conectividade com o Gateway configurado para autenticacao.

### Dependencias de rede
Acesso estavel ao endpoint do Gateway. Sem esse acesso, login e validacao de sessao falham.

## Preparacao inicial do ambiente
Antes do primeiro uso, execute um checklist simples para evitar falhas logo na abertura.

### Checklist rapido
1. Confirmar Java e Maven.
2. Confirmar URL do Gateway.
3. Confirmar permissoes de escrita em diretorios de trabalho.
4. Abrir o Dashboard e validar carga dos modulos.

### Validacao de operacao
Abra login, autentique, entre no Dashboard e teste ao menos um modulo de modelagem (por exemplo, Templates ou CAD).
