import { motion } from "framer-motion"
import { ArrowLeft, MessageCircle, Phone } from "lucide-react"
import type { MassageType } from "@/lib/data"
import { CONTACTS } from "@/lib/data"
import ResultCard from "./ResultCard"

interface ResultScreenProps {
  results: MassageType[]
  onRestart: () => void
}

export default function ResultScreen({ results, onRestart }: ResultScreenProps) {
  return (
    <div className="flex flex-col gap-10">
      <div className="text-center">
        <motion.span
          className="mb-4 inline-block rounded-full bg-olive-light px-4 py-1.5 text-sm font-semibold text-olive-dark"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          Результат подбора
        </motion.span>

        <motion.h2
          className="mt-4 font-heading text-4xl font-semibold text-graphite md:text-5xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          Вам может подойти:
        </motion.h2>

        <motion.p
          className="mt-3 text-base text-graphite-soft"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Вот варианты, которые подходят под ваши запросы
        </motion.p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {results.map((m, i) => (
          <ResultCard key={m.id} massage={m} rank={i} />
        ))}
      </div>

      <motion.div
        className="flex flex-col items-center gap-6 rounded-3xl border border-border bg-white p-8 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <p className="max-w-md text-sm leading-relaxed text-graphite-soft">
          Если сомневаетесь, мастер поможет подобрать вариант индивидуально. Каждое тело уникально — и мы это понимаем.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={CONTACTS.yclients}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-olive px-8 py-4 text-base font-bold text-white shadow-[0_12px_36px_rgba(92,122,91,0.3)] transition-all hover:-translate-y-0.5 hover:bg-olive-dark"
          >
            <Phone className="size-4" />
            Записаться
          </a>
          <a
            href={CONTACTS.tg}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-olive bg-white px-8 py-4 text-base font-semibold text-olive transition-all hover:-translate-y-0.5 hover:bg-olive-light"
          >
            <MessageCircle className="size-4" />
            Задать вопрос
          </a>
        </div>
      </motion.div>

      <div className="text-center">
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex items-center gap-2 text-sm font-medium text-graphite-soft transition-colors hover:text-olive"
        >
          <ArrowLeft className="size-4" />
          Пройти заново
        </button>
      </div>
    </div>
  )
}