import { motion } from "framer-motion"
import type { MassageType } from "@/lib/data"

interface ResultCardProps {
  massage: MassageType
  rank: number
}

export default function ResultCard({ massage, rank }: ResultCardProps) {
  const isTop = rank === 0

  return (
    <motion.div
      className={`relative flex flex-col gap-4 rounded-3xl border p-7 transition-all ${
        isTop
          ? "border-olive bg-olive-light/30 shadow-[0_24px_64px_rgba(92,122,91,0.15)]"
          : "border-border bg-white"
      }`}
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: rank * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {isTop && (
        <span className="absolute -top-3 left-6 rounded-full bg-olive px-4 py-1 text-xs font-bold uppercase tracking-wide text-white">
          Лучший вариант
        </span>
      )}

      <div className="flex items-start justify-between gap-3">
        <h3 className="font-heading text-2xl font-semibold text-graphite">
          {massage.name}
        </h3>
        <span className="shrink-0 rounded-full bg-cream-deep px-3 py-1 text-sm font-semibold text-olive-dark">
          {massage.price}
        </span>
      </div>

      <p className="text-[15px] leading-relaxed text-graphite-soft">
        {massage.purpose}
      </p>

      <div className="flex flex-col gap-2 border-t border-border pt-4">
        <div className="flex items-start gap-2 text-sm text-graphite-soft">
          <span className="mt-0.5 size-1.5 shrink-0 rounded-full bg-olive" />
          <span>{massage.features}</span>
        </div>
        <div className="flex items-start gap-2 text-sm text-graphite-soft">
          <span className="mt-0.5 size-1.5 shrink-0 rounded-full bg-terracotta" />
          <span>{massage.ideal}</span>
        </div>
        <div className="flex items-start gap-2 text-sm text-graphite-soft">
          <span className="mt-0.5 size-1.5 shrink-0 rounded-full bg-olive-muted" />
          <span>{massage.duration}</span>
        </div>
      </div>
    </motion.div>
  )
}