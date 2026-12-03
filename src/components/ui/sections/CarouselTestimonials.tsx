import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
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
    quote: "Wklej tutaj treść prawdziwej opinii klienta.",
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

export function CarouselTestimonials() {
  return (
    <section
      aria-labelledby="carousel-testimonials-heading"
      className="mx-auto w-full max-w-5xl px-6 pb-16"
    >
      <div className="mb-8 max-w-xl">
        <h2
          id="carousel-testimonials-heading"
          className="text-2xl font-semibold tracking-tight"
        >
          Więcej opinii
        </h2>
        <p className="mt-3 text-muted-foreground">
          Przewijaj, aby zobaczyć kolejne opinie.
        </p>
      </div>

      <Carousel opts={{ align: "start", loop: true }}>
        <CarouselContent>
          {testimonials.map((testimonial, index) => (
            <CarouselItem
              key={`${testimonial.name}-${index}`}
              className="sm:basis-1/2"
            >
              <Card className="h-full rounded-2xl bg-muted/50 py-7 ring-0">
                <CardHeader>
                  <CardTitle>{testimonial.name}</CardTitle>
                  <CardDescription>{testimonial.detail}</CardDescription>
                  <CardAction>
                    <Avatar aria-hidden="true">
                      <AvatarFallback>IM</AvatarFallback>
                    </Avatar>
                  </CardAction>
                </CardHeader>
                <CardContent>
                  <blockquote className="leading-relaxed">
                    “{testimonial.quote}”
                  </blockquote>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="mt-5 flex justify-end gap-2">
          <CarouselPrevious
            aria-label="Poprzednia opinia"
            className="static inset-auto my-0 translate-y-0"
          />
          <CarouselNext
            aria-label="Następna opinia"
            className="static inset-auto my-0 translate-y-0"
          />
        </div>
      </Carousel>
    </section>
  )
}
