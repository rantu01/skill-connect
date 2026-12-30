"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BOOKING_HREF, BOOKING_LABEL, PHONE, PHONE_HREF } from "@/lib/contact";

export type QuizOption = { label: string; score: number };
export type QuizQuestion = { question: string; options: QuizOption[] };

function totalScore(questions: QuizQuestion[], answers: number[]) {
  return questions.reduce((sum, question, i) => {
    const optionIndex = answers[i];
    if (optionIndex == null || !question.options[optionIndex]) return sum;
    return sum + question.options[optionIndex].score;
  }, 0);
}

function maxScore(questions: QuizQuestion[]) {
  return questions.reduce((sum, question) => sum + Math.max(...question.options.map((option) => option.score)), 0);
}

// Result thresholds: total >= 20 -> Strong readiness, total >= 10 -> Partial readiness, otherwise -> Keep building your evidence.
function resultHeading(total: number) {
  if (total >= 20) return "Strong readiness";
  if (total >= 10) return "Partial readiness";
  return "Keep building your evidence";
}

function answerLabel(question: QuizQuestion, index: number | undefined) {
  if (index == null || index < 0 || index >= question.options.length) return "";
  return question.options[index].label;
}

export function TradeEligibilityQuiz({ questions }: { questions: QuizQuestion[] }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);

  const restart = () => {
    setStep(0);
    setAnswers([]);
    setFinished(false);
  };

  if (finished || step >= questions.length) {
    const total = totalScore(questions, answers);
    return (
      <div>
        <div className="text-center">
          <span className="inline-flex size-14 items-center justify-center rounded-full bg-accent-gradient text-accent-foreground"><CheckCircle2 className="size-7" /></span>
          <h3 className="mt-5 text-2xl font-bold">{resultHeading(total)}</h3>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">A free skills audit can confirm which qualification units you already meet and what gaps remain.</p>
          <p className="mx-auto mt-4 max-w-xl text-xs text-muted-foreground">This is an indicative self-assessment only, not a formal RPL outcome. Formal assessment is conducted by an accredited independent RTO.</p>
          <ul className="mx-auto mt-6 max-w-xl space-y-2 text-left">
            {questions.map((question, i) => (
              <li key={question.question} className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                <span className="font-semibold">{question.question}</span>
                <span className="text-muted-foreground">{answerLabel(question, answers[i])}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted-foreground">Total score: {total} of {maxScore(questions)}.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button variant="hero" size="lg" asChild><Link href={BOOKING_HREF}>{BOOKING_LABEL}<ArrowRight /></Link></Button>
            <Button variant="outline" size="lg" asChild><a href={PHONE_HREF}>Call {PHONE}</a></Button>
            <Button variant="ghost" size="lg" onClick={restart}>Start again</Button>
          </div>
        </div>
      </div>
    );
  }

  const question = questions[step];

  const choose = (optionIndex: number) => {
    const next = [...answers];
    next[step] = optionIndex;
    setAnswers(next);
    if (step === questions.length - 1) {
      setFinished(true);
    } else {
      setStep(step + 1);
    }
  };

  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        Question {step + 1} of {questions.length}
      </p>
      <h3 className="mt-3 text-2xl font-bold">{question.question}</h3>
      <div className="mt-5 space-y-3">
        {question.options.map((option, i) => (
          <Button key={option.label} variant="outline" size="lg" onClick={() => choose(i)}>
            {option.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
