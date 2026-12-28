import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";

/** Isi halaman 404, satu tampilan untuk dua bahasa. */
export function NotFound({
  title,
  lead,
  home,
}: {
  title: string;
  lead: string;
  home: { label: string; href: string };
}) {
  return (
    <Container className="flex min-h-[60vh] flex-col items-start justify-center gap-6 py-24">
      <Eyebrow>404</Eyebrow>
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
      <p className="max-w-xl text-lg text-brand-charcoal">{lead}</p>
      <ButtonLink href={home.href} size="lg" withArrow>
        {home.label}
      </ButtonLink>
    </Container>
  );
}
