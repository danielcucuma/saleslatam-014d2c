"use client";

import Link from "next/link";
import { ArrowRight, TrendingUp } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-zinc-950 pt-32 pb-24 md:pt-40 md:pb-32 font-geist">
      {/* Orb decorativo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
           style={{
             background: "radial-gradient(ellipse, rgba(124,58,237,0.15) 0%, transparent 70%)",
             filter: "blur(40px)",
           }} />

      {/* Grid de puntos */}
      <div className="absolute inset-0 pointer-events-none"
           style={{
             backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
             backgroundSize: "24px 24px",
           }} />

      <div className="relative max-w-4xl mx-auto px-4 md:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-violet-500/30 bg-violet-500/10 text-xs text-violet-300 font-medium mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
          Nuevo · Facturación local LATAM
        </div>

        {/* Headline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
          CRM para SaaS de{" "}
          <span style={{
            background: "linear-gradient(135deg, #a78bfa 0%, #38bdf8 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}>
            América Latina
          </span>
        </h1>

        {/* Subtítulo */}
        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Gestiona ventas, clientes y facturación con soporte nativo para múltiples monedas, impuestos locales e integraciones con payment gateways regionales.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link href="/signup"
                className="px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-violet-500 rounded-lg hover:from-violet-500 hover:to-violet-400 transition-all active:scale-95 flex items-center gap-2 shadow-lg"
                style={{ boxShadow: "0 0 24px rgba(124,58,237,0.35)" }}>
            Empezar gratis
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a href="#features"
             className="px-6 py-3 text-sm font-semibold text-zinc-300 border border-zinc-700 rounded-lg hover:border-zinc-500 hover:text-white transition-colors">
            Ver características →
          </a>
        </div>

        {/* Social Proof */}
        <div className="flex items-center justify-center gap-6 text-sm text-zinc-400">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            <span>↑ 150+ SaaS lanzados</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-zinc-700" />
          <span>Sin tarjeta de crédito</span>
        </div>
      </div>
    </section>
  );
}