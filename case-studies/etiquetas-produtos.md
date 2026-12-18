# Etiquetas

[Página oficial](https://elunalab.com.br/apps/etiquetas-produtos) · Consulta em 18/12/2026.

## Problema e solução
Informações visuais de produtos precisam de consistência no catálogo.

Configurar etiquetas e regras de exibição na vitrine.

## Funcionalidades
- Etiquetas de produto
- Configuração de exibição
- Integração à vitrine

## Stack e desafio
Node.js · Express · JavaScript · PostgreSQL. Famílias tecnológicas conferidas nos manifests; versões e
topologia de produção não são publicadas neste showcase.

Exibir informações nos pontos suportados sem alterar dados do catálogo.

## Plataformas e estado consultado
- Nuvemshop: **Homologado; publicação pendente** (instalação pública ainda não disponível).
- Yampi: **Em desenvolvimento**.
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
![Material oficial do produto](https://elunalab.com.br/assets/app-etiquetas-produtos-hd.jpg)

A imagem vem da página pública oficial e é material de apresentação; não é uma captura nova de conta de lojista. Não foi localizado vídeo específico na fonte consultada; nenhum vídeo foi inventado.