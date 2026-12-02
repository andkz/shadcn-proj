import { Faq } from "@/components/ui/sections/faq"
import { Testimonials } from "@/components/ui/sections/Testimonials"
import { CarouselTestimonials } from "@/components/ui/sections/CarouselTestimonials"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"
import { DownloadIcon, FileTextIcon, Trash2Icon } from "lucide-react"

export function App() {
  return (
    <>
      <Faq />
      <Testimonials />
      <CarouselTestimonials />
      <section
        aria-labelledby="attachments-heading"
        className="mx-auto w-full max-w-5xl px-6 pb-16"
      >
        <h2
          id="attachments-heading"
          className="mb-6 text-2xl font-semibold tracking-tight"
        >
          Załączniki
        </h2>
        <AttachmentGroup>
          <Attachment>
            <AttachmentMedia>
              <FileTextIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>raport-pdf.pdf</AttachmentTitle>
              <AttachmentDescription>PDF · 2,4 MB</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction aria-label="Pobierz raport">
                <DownloadIcon />
              </AttachmentAction>
              <AttachmentAction aria-label="Usuń raport">
                <Trash2Icon />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
        </AttachmentGroup>
      </section>
    </>
  )
}

export default App