"use client"
import { useState } from "react"

export default function Home() {
  const [step, setStep] = useState(0)
  const [score, setScore] = useState(0)

  const questions = [
    {
      question: "Hast du eine 3a?",
      yes: 20,
      no: 0
    },
    {
      question: "Arbeitest du im Homeoffice?",
      yes: 15,
      no: 0
    },
    {
      question: "Hast du Weiterbildungskosten?",
      yes: 15,
      no: 0
    }
  ]

  const handleAnswer = (value: number) => {
    setScore(score + value)
    setStep(step + 1)
  }

  if (step >= questions.length) {
    return (
      <main className="p-10 text-center">
        <h1 className="text-3xl font-bold mb-4">
          Dein Steuer-Score: {score}/100
        </h1>

        <p className="mb-6">
          Du verschenkst wahrscheinlich mehrere tausend CHF pro Jahr 😬
        </p>

        <button className="bg-black text-white px-6 py-3 rounded-xl">
          Report freischalten (9 CHF)
        </button>
      </main>
    )
  }

  return (
    <main className="p-10 text-center">
      <h1 className="text-2xl mb-6">
        {questions[step].question}
      </h1>

      <div className="flex gap-4 justify-center">
        <button
          onClick={() => handleAnswer(questions[step].yes)}
          className="bg-green-500 text-white px-6 py-3 rounded-xl"
        >
          Ja
        </button>

        <button
          onClick={() => handleAnswer(questions[step].no)}
          className="bg-red-500 text-white px-6 py-3 rounded-xl"
        >
          Nein
        </button>
      </div>
    </main>
  )
}
