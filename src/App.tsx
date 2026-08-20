import { useCallback, useState } from "react"
import Footer from "@/components/Footer"
import Hero from "@/components/Hero"
import Quiz from "@/components/Quiz"

export default function App() {
  const [started, setStarted] = useState(false)

  const handleStart = useCallback(() => {
    setStarted(true)
    setTimeout(() => {
      document.getElementById("quiz")?.scrollIntoView({ behavior: "smooth" })
    }, 100)
  }, [])

  return (
    <div className="min-h-screen bg-cream text-graphite antialiased">
      <Hero onStart={handleStart} />
      {started && <Quiz />}
      <Footer />
    </div>
  )
}