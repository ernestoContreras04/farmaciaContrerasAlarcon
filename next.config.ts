import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

// IP del ordenador en la Wi-Fi; en*, para no coger la de una VPN.
function ipLocal(): string | undefined {
  return Object.entries(networkInterfaces())
    .filter(([nombre]) => nombre.startsWith("en"))
    .flatMap(([, direcciones]) => direcciones ?? [])
    .find(d => d.family === "IPv4" && !d.internal && !d.address.startsWith("169.254."))?.address;
}

// Solo en `next dev`: un móvil de la misma red puede abrir la web, y los QR usan esta IP en vez de localhost.
export default function config(phase: string): NextConfig {
  const ip = phase === PHASE_DEVELOPMENT_SERVER ? ipLocal() : undefined;
  return ip ? { allowedDevOrigins: [ip], env: { DEV_LAN_IP: ip } } : {};
}
