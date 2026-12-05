import Section, { SectionHeader, SectionTitle } from "@/components/ui/section";
import Button from "@/components/ui/button";
import { contact } from "@/constants/home";
import { site } from "@/constants/site";

const ContactSection = () => {
  return (
    <Section id="contact" className="pb-16">
      <SectionHeader>
        <SectionTitle>Contact</SectionTitle>
      </SectionHeader>
      <p className="mb-1.5 max-w-[720px] text-[28px] font-bold leading-[1.3] tracking-[-0.01em] text-foreground">{contact.headline}</p>
      <p className="mb-4 text-[20px] font-medium text-foreground">{contact.sub}</p>
      <ul className="mb-[26px] list-none p-0">
        {contact.details.map((d) => <li key={d} className="mb-1.5 text-[17px] font-medium">{d}</li>)}
      </ul>
      <div className="flex flex-wrap items-center gap-3">
        <Button href={`mailto:${site.email}`} size="xl" rounded>Email me</Button>
        <Button href={site.linkedin} variant="outline" size="xl" rounded>LinkedIn</Button>
        <Button href={site.resumePdf} target="_blank" variant="outline" size="xl" rounded>Resume</Button>
      </div>
    </Section>
  )
}

export default ContactSection
