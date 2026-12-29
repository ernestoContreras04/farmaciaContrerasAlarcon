// URL que codifica el QR: abre la vista de entrega del personal (pide la contraseña del panel).
export function urlEntrega(id: string): string {
  const url = new URL(`/pedidos/${id}`, window.location.origin);
  // DEV_LAN_IP solo existe en `next dev` (next.config.ts): un móvil no puede abrir localhost.
  if (process.env.DEV_LAN_IP && ['localhost', '127.0.0.1'].includes(url.hostname)) {
    url.hostname = process.env.DEV_LAN_IP;
  }
  return url.href;
}
