"use client";

import { BarChart3, DollarSign, Users, Zap, Globe, Lock } from "lucide-react";

const FEATURES = [
  {
    icon: BarChart3,
    title: "Pipeline Visual",
    description: "Arrastra deals entre etapas customizables. Visualiza tu embudo de ventas en tiempo real con probabilidades y fechas de cierre.",
  },
  {
    icon: DollarSign,
    title: "Facturación Local",
    description: "Cálculo automático de impuestos (IVA, ICMS) por país. Genera facturas con cumplimiento regulatorio LATAM.",
  },
  {
    icon: Globe,
    title: "Multi-Moneda",
    description: "Soporta USD, MXN, ARS, BRL, CLP y más. Conversión automática y reportes en tu moneda base.",
  },
  {
    icon: Zap,
    title: "Integraciones Nativas",
    description: "Stripe, Mercado Pago, Wompi, Khipu. Sincroniza pagos y clientes automáticamente.",
  },
  {
    icon: Users,
    title: "Colaboración en Equipo",
    description: "Permisos por rol, asignación de deals y actividad en tiempo real. Escala tu equipo sin fricciones.",
  },
  {
    icon: Lock,
    title: "Seguridad Enterprise",
    description: "Encriptación end-to-end, SSO, auditoría de cambios. Cumple con LGPD y regulaciones locales.",
  },
];

export function Features() {
  return (
    <section id="features" className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-widest text-violet-400 font-semibold">
            Características
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
            Todo lo que necesitas para vender en LATAM
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Diseñado específicamente para SaaS de América Latina. Sin compromisos, sin workarounds.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="group rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 hover:border-violet-500/50 hover:bg-zinc-900/80 transition-all duration-300"
                style={{
                  background: "rgba(24,24,27,0.5)",
                  backdropFilter: "blur(12px)",
                }}
              >
                {/* Icon Box */}
                <div className="w-12 h-12 rounded-lg mb-4 flex items-center justify-center"
                     style={{
                       background: "linear-gradient(135deg, rgba(124,58,237,0.2), rgba(124,58,237,0.05))",
                       border: "1px solid rgba(124,58,237,0.2)",
                     }}>
                  <Icon className="w-6 h-6 text-violet-400" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Highlight Feature */}
        <div className="mt-16 rounded-2xl border border-violet-500/30 bg-gradient-to-br from-violet-500/10 to-cyan-500/10 p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-white mb-4">
                Reportes de MRR/ARR en tiempo real
              </h3>
              <p className="text-zinc-300 mb-6 leading-relaxed">
                Visualiza tu revenue por región, producto y cliente. Identifica churn antes de que suceda y toma decisiones basadas en datos.
              </p>
              <ul className="space-y-3">
                {["Proyecciones de revenue", "Análisis de churn por cohorte", "Comparativas región a región"].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-zinc-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-zinc-900 border border-zinc-800 p-6 h-64 flex items-center justify-center">
              <div className="text-center text-zinc-500">
                <BarChart3 className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Dashboard de reportes</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}