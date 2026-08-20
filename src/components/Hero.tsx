import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

interface HeroProps {
  onStart: () => void
}

export default function Hero({ onStart }: HeroProps) {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1920&h=1280&fit=crop)" }} aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-b from-cream/85 via-cream/75 to-cream" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-cream/90 via-cream/50 to-transparent" aria-hidden="true" />

      <div className="relative container-x flex flex-col items-start gap-8 py-32 md:py-40">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-olive/30 bg-white/70 px-4 py-1.5 text-sm font-medium text-olive-dark backdrop-blur"
        >
          <span className="size-2 rounded-full bg-olive animate-pulse" />
          Подбор массажа онлайн
        </motion.div>

        <motion.h1
          className="max-w-3xl font-heading text-5xl font-semibold leading-[1.1] tracking-tight text-graphite md:text-7xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          Какой массаж подойдёт{" "}
          <span className="relative inline-block text-olive">
            именно вам?
            <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 260 8" fill="none" aria-hidden="true">
              <motion.path
                d="M3 5 Q 130 -2 257 5"
                stroke="#5C7A5B"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 1.1, duration: 0.8, ease: "easeOut" }}
              />
            </svg>
          </span>
        </motion.h1>

        <motion.p
          className="max-w-lg text-lg leading-relaxed text-graphite-soft md:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          Ответьте на 3 простых вопроса — подберём массаж, который решит именно вашу задачу. Без длинных списков и сложных терминов.
        </motion.p>

        <motion.button
          type="button"
          onClick={onStart}
          className="group inline-flex items-center justify-center gap-3 rounded-full bg-olive px-10 py-5 text-lg font-bold text-white shadow-[0_20px_60px_rgba(92,122,91,0.35)] transition-all hover:-translate-y-0.5 hover:bg-olive-dark"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.7 }}
        >
          Подобрать массаж
          <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
        </motion.button>

        <motion.div
          className="flex items-center gap-6 text-sm text-graphite-soft"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <span className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-olive" />
            11 техник
          </span>
          <span className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-terracotta" />
            Сертифицированные мастера
          </span>
          <span className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-olive-muted" />
            Авторская методика
          </span>
        </motion.div>
      </div>
    </section>
  )
}