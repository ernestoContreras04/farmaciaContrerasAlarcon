This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Probar el QR de entrega desde un móvil

1. Conecta el ordenador y el móvil a la misma red Wi-Fi (sin VPN ni red de invitados) y ejecuta `npm run dev`.
2. En el ordenador, abre un pedido en `http://localhost:3000/pedido/{id}` (o confirma uno nuevo). Su QR codifica `http://{IP del ordenador}:3000/pedidos/{id}`.
3. Escanéalo con la cámara del móvil, entra con la contraseña del panel y pulsa «Marcar como entregado».

`next.config.ts` detecta la IP al arrancar; si cambias de red, reinicia `npm run dev`. En producción el QR usa el dominio HTTPS desde el que se abre la web.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
