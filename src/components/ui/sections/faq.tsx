import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function Faq() {
  return (
    <section className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-6 py-16">
      <div>
        <h2 className="text-2xl font-semibold">Najczęstsze pytania</h2>
        <p className="text-sm text-muted-foreground">
          Nie znalazłeś odpowiedzi? Odezwij się bezpośrednio.
        </p>
      </div>

      <Accordion className="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger>Jak wygląda współpraca?</AccordionTrigger>
          <AccordionContent>
            Ustalamy zakres, przygotowuję projekt i wdrażam całość.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-2">
          <AccordionTrigger>Ile trwa realizacja?</AccordionTrigger>
          <AccordionContent>
            Zazwyczaj od kilku dni do dwóch tygodni, zależnie od skali.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>Ile trwa realizacja?</AccordionTrigger>
          <AccordionContent>
            Zazwyczaj od kilku dni do dwóch tygodni, zależnie od skali.
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <div>
        <Button>Skontaktuj się</Button>
      </div>
    </section>
  )
}