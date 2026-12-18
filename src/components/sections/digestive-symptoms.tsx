import { getTranslations } from "next-intl/server";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/routing";

// Franja para el tráfico del anuncio de Meta «Gastritis», que aterriza en la
// home (2026-12-17). Repite los síntomas del anuncio para que quien llega los
// encuentre nada más bajar del hero. La web se adapta al anuncio, no al revés.
// Sin botones de llamar ni WhatsApp: ya están siempre en la barra inferior.
export async function DigestiveSymptoms() {
  const t = await getTranslations("digestive");

  return (
    <section
      id="salud-digestiva"
      className="scroll-mt-24 bg-white py-12 md:py-16"
      aria-labelledby="digestive-heading"
    >
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-red-primary">
            {t("eyebrow")}
          </p>
          <h2
            id="digestive-heading"
            className="mb-4 font-heading text-3xl font-bold text-slate-dark text-balance md:text-4xl lg:text-5xl"
          >
            {t("title")}
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            {t("text")}
          </p>

          <div className="mt-8 flex justify-center">
            <Button asChild size="lg" variant="outline" className="gap-2">
              <Link href="/services/examen-heces">
                {t("ctaMore")}
                <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
