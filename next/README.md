# Viana Barber — Next.js

Landing page da Viana Barber, em **Next.js 14 (App Router) + TypeScript + Tailwind CSS**.

## Estrutura

```
next/
├── public/
│   └── assets/
│       └── logo-viana-barber.png        # logo oficial
├── src/
│   ├── app/
│   │   ├── layout.tsx                   # fonts + metadata
│   │   ├── page.tsx                     # composição da landing
│   │   └── globals.css                  # tokens + tailwind
│   ├── components/
│   │   ├── Nav.tsx
│   │   ├── MobileMenu.tsx
│   │   ├── Hero.tsx
│   │   ├── Marquee.tsx
│   │   ├── Sobre.tsx
│   │   ├── Estilo.tsx
│   │   ├── Servicos.tsx
│   │   ├── Planos.tsx
│   │   ├── Galeria.tsx
│   │   ├── CTAStrip.tsx
│   │   ├── Contato.tsx
│   │   ├── Footer.tsx
│   │   ├── StickyWhats.tsx
│   │   ├── PhotoSlot.tsx
│   │   └── icons.tsx
│   └── lib/
│       └── data.ts                      # 🔧 TODOS os dados editáveis
└── package.json
```

## Como rodar

```bash
cd next
npm install
npm run dev
```

Abra <http://localhost:3000>.

## 🔧 O que substituir antes de publicar

Tudo está centralizado em **`src/lib/data.ts`**:

| Campo                     | Onde fica                           | Estado atual          |
| ------------------------- | ----------------------------------- | --------------------- |
| WhatsApp (formato intl.)  | `BRAND.whatsapp`                    | `WHATSAPP_REAL_AQUI`  |
| Telefone exibido          | `BRAND.phone`                       | `WHATSAPP_REAL_AQUI`  |
| Endereço                  | `BRAND.address`                     | `ENDERECO_REAL_AQUI`  |
| Horário                   | `BRAND.hours`                       | `HORARIO_REAL_AQUI`   |
| Preços dos serviços       | `SERVICES[].price`                  | `"Consultar"`         |
| Preços dos planos         | `PLANS[].price`                     | `"VALOR_AQUI"`        |
| Fotos da galeria/hero     | `GALLERY[].src` + `PhotoSlot` slots | `null` (placeholder)  |

Instagram (`@viana.barber__`) é o único dado real já preenchido.
