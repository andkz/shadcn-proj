import { Quote } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

const testimonials = [
  {
    quote:
      "FORMA znalazła balans między pięknem a tym, jak naprawdę żyjemy. Każdy detal ma sens.",
    name: "Karolina i Michał",
    detail: "Mieszkanie 78 m² · Żoliborz",
    initials: "KM",
  },
  {
    quote:
      "W końcu mamy dom, który jest nasz — nie katalogowy. Proces był konkretny, spokojny i bardzo ludzki.",
    name: "Ania Wysocka",
    detail: "Dom 160 m² · Konstancin",
    initials: "AW",
  },
  {
    quote:
      "Najlepsza decyzja remontu. Dostaliśmy nie tylko projekt, ale też pewność przy każdej trudnej decyzji.",
    name: "Tomasz Rybak",
    detail: "Apartament 52 m² · Powiśle",
    initials: "TR",
  },
]
export function Testimonials() {
  return (
    <section id="opinie" className="bg-muted/45 py-24 lg:py-32">
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-sm font-medium text-muted-foreground">
              Głosy mieszkańców
            </p>
            <h2 className="max-w-xl text-4xl font-semibold tracking-[-0.06em] sm:text-5xl">
              Projektujemy dla życia, nie do zdjęcia.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-6 text-muted-foreground">
            Każdy projekt zaczynamy od rozmowy o tym, jak chcesz mieszkać.
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.name}
              className="rounded-3xl border-border/80 bg-background shadow-none"
            >
              <CardHeader className="flex flex-row items-start justify-between gap-4 pb-4">
                <Avatar className="size-11">
                  <AvatarFallback>{testimonial.initials}</AvatarFallback>
                </Avatar>
                <Quote className="size-6 text-muted-foreground/50" />
              </CardHeader>
              <CardContent className="flex min-h-48 flex-col justify-between gap-8">
                <p className="text-xl leading-8 tracking-[-0.025em]">
                  {testimonial.quote}
                </p>
                <div>
                  <p className="text-sm font-medium">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.detail}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
