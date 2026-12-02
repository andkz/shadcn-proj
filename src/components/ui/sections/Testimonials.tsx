import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const testimonials = [
  {
    quote: "Tutaj wstaw treść prawdziwej opinii klienta.",
    name: "Imię i nazwisko",
    detail: "Firma lub stanowisko",
  },
  {
    quote: "Dodaj kolejną autentyczną opinię o współpracy.",
    name: "Imię i nazwisko",
    detail: "Firma lub stanowisko",
  },
  {
    quote: "Wybierz opinię, która najlepiej pokazuje efekty współpracy.",
    name: "Imię i nazwisko",
    detail: "Firma lub stanowisko",
  },
]

export function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="mx-auto w-full max-w-6xl px-6 py-12 border"
    >
      <div className="mb-8 max-w-xl">
        <h2
          id="testimonials-heading"
          className="text-3xl font-semibold tracking-tight"
        >
          Opinie klientów
        </h2>
        <p className="mt-3 text-muted-foreground">
          Dodaj tu autentyczne opinie osób, z którymi współpracujesz.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        {testimonials.map((testimonial, index) => (
          <Card
            key={`${testimonial.name}-${index}`}
            className={`rounded-2xl bg-muted/50 py-7 ring-0 ${
              index === 0 ? "lg:row-span-2 lg:justify-center lg:p-4" : ""
            }`}
          >
            <CardHeader>
              <CardTitle className={index === 0 ? "text-lg" : undefined}>
                {testimonial.name}
              </CardTitle>
              <CardDescription>{testimonial.detail}</CardDescription>
              <CardAction>
                <Avatar aria-hidden="true">
                  <AvatarFallback>IM</AvatarFallback>
                </Avatar>
              </CardAction>
            </CardHeader>
            <CardContent>
              <blockquote
                className={
                  index === 0
                    ? "text-xl leading-relaxed"
                    : "text-base leading-relaxed"
                }
              >
                “{testimonial.quote}”
              </blockquote>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
