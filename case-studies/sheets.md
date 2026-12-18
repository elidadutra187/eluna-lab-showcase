# Sheets

[Página oficial](https://elunalab.com.br/apps/sheets) · Consulta em 18/12/2026.

## Problema e solução
A consolidação manual de pedidos e itens vendidos em planilhas consome tempo e dificulta a análise operacional.

Reunir dados de vendas da loja no Google Sheets para acompanhamento e análise.

## Funcionalidades
- Consolidação de pedidos e itens vendidos
- Dados de vendas organizados em planilha
- Base para acompanhamento e análise da operação

## Stack e desafio
Node.js · Express · JavaScript · PostgreSQL. Famílias tecnológicas conferidas nos manifests; versões e
topologia de produção não são publicadas neste showcase.

Preservar identificadores e tipos de dados durante a troca com planilhas.

## Plataformas e estado consultado
- Nuvemshop: **Publicado**.
- Yampi: **Publicado**.
- Shopify: **Em desenvolvimento**.

O estado acima foi conferido na página oficial da ELUNA Lab na data indicada.
Não representa uma auditoria independente do marketplace nem prova instalação
real em cada plataforma. Piloto online e aprovação no marketplace são estados
distintos. Consulte a página oficial para mudanças posteriores.

## Arquitetura conceitual

```mermaid
flowchart LR
  A[Interface do lojista] --> B[Serviço da aplicação]
  B --> C[Adaptador da plataforma]
  C --> D[Catálogo e APIs autorizadas]
  D --> E[Eventos autenticados]
  E --> B
  B --> F[Estado isolado por loja]
```

Este diagrama comunica responsabilidades, não expõe a infraestrutura real.
Identidade, autorização, consistência e limites da plataforma são preocupações
transversais. Nenhuma regra de preço, assinatura, cliente ou endpoint interno
faz parte desta demonstração pública.

## Material visual
![Material oficial do produto](https://elunalab.com.br/assets/app-sheets.png)

A imagem vem da página pública oficial e é material de apresentação; não é uma captura nova de conta de lojista. [Vídeo demonstrativo oficial](https://www.youtube.com/watch?v=liQoLpnfM3I).