import { AnimatePresence, motion } from "framer-motion"
import { ArrowLeft } from "lucide-react"
import { useCallback, useMemo, useState } from "react"
import { QUESTIONS } from "@/lib/data"
import { recommend } from "@/lib/quiz"
import ProgressBar from "./ProgressBar"
import QuizStep from "./QuizStep"
import ResultScreen from "./ResultScreen"

export default function Quiz() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})

  const currentQuestion = QUESTIONS[step]
  const isResult = step >= QUESTIONS.length
  const results = useMemo(() => (isResult ? recommend(answers) : []), [isResult, answers])

  const handleSelect = useCallback(
    (value: string) => {
      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }))
      setStep((s) => s + 1)
    },
    [currentQuestion],
  )

  const handleBack = useCallback(() => {
    setStep((s) => Math.max(0, s - 1))
  }, [])

  const handleRestart = useCallback(() => {
    setStep(0)
    setAnswers({})
  }, [])

  return (
    <section id="quiz" className="scroll-mt-16 py-20 md:py-28">
      <div className="container-x">
        {!isResult && (
          <div className="mx-auto flex max-w-2xl flex-col gap-8">
            <div className="flex items-center gap-4">
              {step > 0 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-white text-graphite-soft transition-colors hover:text-olive"
                  aria-label="Назад"
                >
                  <ArrowLeft className="size-5" />
                </button>
              )}
              <ProgressBar current={step + 1} total={QUESTIONS.length} />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <QuizStep
                  title={currentQuestion.title}
                  subtitle={currentQuestion.subtitle}
                  options={currentQuestion.options}
                  onSelect={handleSelect}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {isResult && (
          <ResultScreen results={results} onRestart={handleRestart} />
        )}
      </div>
    </section>
  )
}