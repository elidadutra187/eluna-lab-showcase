# Catálogo em PDF

[Página oficial](https://elunalab.com.br/apps/catalogo-pdf) · Consulta em 30/11/2026; [listagem Nuvemshop](https://www.nuvemshop.com.br/loja-aplicativos-nuvem/elunalab-catalogo-pdf) verificada em 18/12/2026.

## Problema e solução
Compartilhar um catálogo exige retrabalho fora da loja.

Transformar dados de produtos em materiais PDF compartilháveis.

## Funcionalidades
- Composição de catálogo
- Imagens e apresentação de produtos
- Geração de PDF

## Stack e desafio
Node.js · React · PDFKit · Sharp · PostgreSQL. Famílias tecnológicas conferidas nos manifests; versões e
topologia de produção não são publicadas neste showcase.

Compor documentos legíveis com imagens e catálogos de tamanhos variados.

## Plataformas e estado consultado
- Nuvemshop: **Publicado**.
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
![Material oficial do produto](https://elunalab.com.br/assets/app-catalogo-pdf.png)

A imagem vem da página pública oficial e é material de apresentação; não é uma captura nova de conta de lojista. [Vídeo demonstrativo oficial](https://www.youtube.com/watch?v=UfyYCWCTO60).

[Galeria oficial do marketplace Nuvemshop](https://www.nuvemshop.com.br/loja-aplicativos-nuvem/elunalab-catalogo-pdf) (mídia pública arquivada em 18/12/2026, arte de divulgação):

![Arte oficial Catálogo PDF](../assets/marketplace-catalogo-pdf.jpg)
