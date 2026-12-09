import Link from "next/link";
import { FactoryVideo } from "@/components/factory/FactoryVideo";
import { SectionTitle } from "@/components/ui/brand";
import { Reveal } from "@/components/ui/Reveal";
import type { Factory } from "@/lib/db/types";
import { factoryVideoText, getGalleryFilms } from "@/lib/factory-videos";
import { href, type Locale } from "@/lib/i18n/config";

export function FactoryVideoGallery({ locale, factories }: { locale: Locale; factories: Factory[] }) {
  const t = factoryVideoText[locale];
  const published = new Set(factories.map((factory) => factory.slug));
  const films = getGalleryFilms(locale);

  return (
    <section className="section hairline-t bg-paper-warm">
      <div className="container-grid">
        <SectionTitle kicker={t.kicker} title={t.title} lead={t.lead} />
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {films.map(({ key, heading, factorySlug, brandPath, video }) => (
            <Reveal key={key} className="min-w-0">
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="text-h3 text-ink-900">{heading}</h3>
                {factorySlug && published.has(factorySlug) ? (
                  <Link href={href(locale, `/factory/${factorySlug}`)} className="text-sm font-medium text-forest hover:underline">
                    {t.detail} <span aria-hidden="true">→</span>
                  </Link>
                ) : brandPath ? (
                  <Link href={href(locale, brandPath)} className="text-sm font-medium text-forest hover:underline">
                    {t.brandDetail} <span aria-hidden="true">→</span>
                  </Link>
                ) : null}
              </div>
              <FactoryVideo {...video} locale={locale} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
