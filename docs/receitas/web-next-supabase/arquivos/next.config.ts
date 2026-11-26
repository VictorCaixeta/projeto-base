import type { NextConfig } from "next";

// Cabeçalhos de segurança em todas as respostas.
const securityHeaders = [
  // Ninguém consegue abrir o app dentro de um iframe de outro site (clickjacking).
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  // Cache Components: a moldura de cada tela é pré-gerada e os dados de cada pessoa chegam em seguida.
  cacheComponents: true,
  experimental: {
    // Guarda no celular as telas já abertas por 30 s: voltar para uma aba recente é instantâneo.
    // Lançar, editar ou marcar pago atualiza na hora (as ações limpam essa memória).
    staleTimes: { dynamic: 30, static: 180 },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
