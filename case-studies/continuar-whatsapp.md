# Continuar pelo WhatsApp

[Página oficial](https://elunalab.com.br/apps/continuar-whatsapp) · Consulta em 30/11/2026.

## Problema e solução
Conversas de venda começam sem contexto do produto ou carrinho.

Levar contexto da vitrine para o atendimento assistido.

## Funcionalidades
- Contexto de produto e carrinho
- Configuração pelo lojista
- Integração à jornada de compra

## Stack e desafio
Node.js · Express · PostgreSQL · JavaScript. Famílias tecnológicas conferidas nos manifests; versões e
topologia de produção não são publicadas neste showcase.

Manter a experiência de compra coerente entre vitrine e conversa.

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
![Material oficial do produto](https://elunalab.com.br/assets/app-continuar-whatsapp.png)

A imagem vem da página pública oficial e é material de apresentação; não é uma captura nova de conta de lojista. [Vídeo demonstrativo oficial](https://www.youtube.com/watch?v=3rAoULTBjBg).

[Galeria oficial do marketplace Nuvemshop](https://www.nuvemshop.com.br/loja-aplicativos-nuvem/continuar-pelo-whatsapp) (mídia pública arquivada em 18/12/2026, arte de divulgação):

![Arte oficial Continuar pelo WhatsApp](../assets/marketplace-whatsapp.jpg)
