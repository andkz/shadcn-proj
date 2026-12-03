import { ArrowUpRight, Menu, Sparkles } from "lucide-react"
import { Faq } from "@/components/ui/sections/faq"
import { Testimonials } from "@/components/ui/sections/Testimonials"
import { Button } from "@/components/ui/button"

export function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-20 w-full max-w-[1280px] items-center justify-between px-6 lg:px-10">
          <a
            href="#top"
            className="flex items-center gap-3"
            aria-label="Forma home"
          >
            <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Sparkles className="size-4" />
            </span>
            <span className="text-lg font-semibold tracking-[-0.04em]">
              FORMA / studio
            </span>
          </a>
          <nav
            className="hidden items-center gap-8 text-sm text-muted-foreground md:flex"
            aria-label="Główna nawigacja"
          >
            <a
              className="transition-colors hover:text-foreground"
              href="#studio"
            >
              Studio
            </a>
            <a
              className="transition-colors hover:text-foreground"
              href="#opinie"
            >
              Opinie
            </a>
            <a className="transition-colors hover:text-foreground" href="#faq">
              FAQ
            </a>
          </nav>
          <Button
            size="sm"
            className="hidden rounded-full px-5 md:inline-flex"
            render={<a href="mailto:hello@forma.studio" />}
          >
            Porozmawiajmy <ArrowUpRight data-icon="inline-end" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Otwórz menu"
          >
            <Menu />
          </Button>
        </div>
      </header>
      <main id="top">
        <section
          id="studio"
          className="mx-auto grid w-full max-w-[1280px] gap-12 px-6 pt-16 pb-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:px-10 lg:pt-24 lg:pb-32"
        >
          <div className="max-w-3xl">
            <p className="mb-7 text-sm font-medium text-muted-foreground">
              Studio wnętrz / Warszawa i online
            </p>
            <h1 className="max-w-3xl text-5xl leading-[0.98] font-semibold tracking-[-0.07em] sm:text-7xl lg:text-[6.6rem]">
              Przestrzeń, w której chce się{" "}
              <span className="text-muted-foreground">zostać.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-muted-foreground">
              Projektujemy wnętrza z charakterem — funkcjonalne, spokojne i
              dopasowane do rytmu Twojego życia. Od pierwszego szkicu do
              ostatniej lampy.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button
                size="lg"
                className="rounded-full px-6"
                render={<a href="mailto:hello@forma.studio" />}
              >
                Umów konsultację <ArrowUpRight data-icon="inline-end" />
              </Button>
              <a
                href="#opinie"
                className="text-sm font-medium underline decoration-border underline-offset-8 transition-colors hover:decoration-foreground"
              >
                Zobacz, co mówią klienci
              </a>
            </div>
          </div>
          <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] bg-primary p-6 text-primary-foreground sm:min-h-[520px]">
            <div className="absolute -top-20 -right-20 size-72 rounded-full border border-primary-foreground/20" />
            <div className="absolute -bottom-28 -left-20 size-80 rounded-full border border-primary-foreground/20" />
            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-start justify-between text-sm text-primary-foreground/65">
                <span>01 — 04</span>
                <span>Dom prywatny / Mokotów</span>
              </div>
              <div>
                <div className="mb-8 h-px w-full bg-primary-foreground/25" />
                <p className="max-w-xs text-3xl leading-tight font-medium tracking-[-0.04em]">
                  „Dobre wnętrze nie krzyczy. Ono robi miejsce na Twoje życie.”
                </p>
                <p className="mt-6 text-sm text-primary-foreground/65">
                  — Marta Zielińska, założycielka FORMA
                </p>
              </div>
            </div>
          </div>
        </section>
        <Testimonials />
        <Faq />
      </main>
      <footer className="mx-auto flex w-full max-w-[1280px] flex-col gap-4 border-t border-border px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <span>© 2026 FORMA / studio</span>
        <span>Wnętrza z myślą o codzienności.</span>
      </footer>
    </div>
  )
}
export default App
