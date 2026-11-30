# CSV Importar Produtos

[Página oficial](https://elunalab.com.br/apps/csv-importar-produtos) · Consulta em 30/11/2026.

## Problema e solução
Preparar muitos produtos manualmente exige repetição e validação.

Organizar uma importação estruturada a partir de CSV.

## Funcionalidades
- Leitura de CSV
- Validação de registros
- Fluxo de importação

## Stack e desafio
Node.js · Express · csv-parse · PostgreSQL. Famílias tecnológicas conferidas nos manifests; versões e
topologia de produção não são publicadas neste showcase.

Validar arquivos incompletos e preservar identidade estável entre registros.

## Plataformas e estado consultado
- Nuvemshop: **Em homologação**.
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
![Material oficial do produto](https://elunalab.com.br/assets/app-csv-importar-produtos-hd.jpg)

A imagem vem da página pública oficial e é material de apresentação; não é uma captura nova de conta de lojista. [Vídeo demonstrativo oficial](https://www.youtube.com/watch?v=TkjxUDk5558).