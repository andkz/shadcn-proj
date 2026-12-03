import { ArrowUpRight } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
const questions = [
  [
    "Jak wygląda pierwsza rozmowa?",
    "Zaczynamy od 30-minutowej konsultacji online lub w naszym studio. Pytamy o Twoje potrzeby, rytuały i budżet, a potem proponujemy najlepszy zakres współpracy.",
  ],
  [
    "Ile trwa realizacja projektu?",
    "Projekt mieszkania zajmuje zwykle 8–12 tygodni. Przy większych domach i projektach z nadzorem dopasowujemy harmonogram do zakresu prac.",
  ],
  [
    "Czy pracujecie poza Warszawą?",
    "Tak. Prowadzimy projekty online w całej Polsce, a na miejscu działamy w Warszawie i okolicach. Współpracujemy ze sprawdzonymi ekipami w wielu miastach.",
  ],
  [
    "Czy pomagacie w zakupach i realizacji?",
    "Tak — możemy przygotować listę zakupową, zamówić elementy wyposażenia i koordynować prace na budowie. Zakres ustalamy na początku.",
  ],
]
export function Faq() {
  return (
    <section
      id="faq"
      className="mx-auto grid w-full max-w-[1280px] gap-12 px-6 py-24 lg:grid-cols-[0.75fr_1.25fr] lg:px-10 lg:py-32"
    >
      <div>
        <p className="mb-4 text-sm font-medium text-muted-foreground">
          Dobrze wiedzieć
        </p>
        <h2 className="max-w-sm text-4xl font-semibold tracking-[-0.06em] sm:text-5xl">
          Masz pytania? Mamy odpowiedzi.
        </h2>
        <a
          href="mailto:hello@forma.studio"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium underline decoration-border underline-offset-8 hover:decoration-foreground"
        >
          Napisz do nas <ArrowUpRight className="size-4" />
        </a>
      </div>
      <Accordion className="w-full">
        {questions.map(([question, answer], index) => (
          <AccordionItem key={question} value={`item-${index + 1}`}>
            <AccordionTrigger className="py-6 text-left text-lg">
              {question}
            </AccordionTrigger>
            <AccordionContent className="max-w-2xl pb-6 text-base leading-7 text-muted-foreground">
              {answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
