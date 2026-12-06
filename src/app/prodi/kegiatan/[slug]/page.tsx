import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ArticleBody } from "@/components/site/article-body";
import { HighlightCard } from "@/components/site/highlight-card";
import { ShareBar } from "@/components/site/share-bar";
import { formatLongDate } from "@/lib/format/dates";
import { estimateReadingTime } from "@/lib/site/content";
import { getSite } from "@/lib/site/get-site";
import { kegiatanSlug, kegiatanText, sourceHost } from "@/lib/site/kegiatan";

export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

async function findKegiatan(slug: string) {
  const site = await getSite();
  const items = [...site.kegiatan].sort((a, b) => b.date.localeCompare(a.date));
  const item = items.find((k) => kegiatanSlug(k) === slug);
  return { item, items };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { item } = await findKegiatan(slug);
  if (!item) return { title: "Kegiatan tidak ditemukan" };
  return {
    title: item.title,
    description: item.summary.slice(0, 160),
    openGraph: {
      type: "article",
      title: item.title,
      description: item.summary.slice(0, 160),
      publishedTime: item.date,
      images: item.image ? [{ url: item.image, alt: item.title }] : undefined,
    },
  };
}

export default async function KegiatanDetailPage({ params }: Props) {
  const { slug } = await params;
  const { item, items } = await findKegiatan(slug);
  if (!item) notFound();

  const text = kegiatanText(item);
  const host = sourceHost(item.source);
  const related = items
    .filter((k) => k !== item)
    .sort((a, b) => Number(b.category === item.category) - Number(a.category === item.category))
    .slice(0, 3);

  return (
    <>
      <article className="px-4 pb-20 pt-10 sm:px-6 sm:pt-16">
        <header className="mx-auto max-w-[720px]">
          <Link
            href="/prodi/berita#kegiatan"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-label-2 transition-colors hover:text-accent"
          >
            <ArrowLeft className="size-4" /> Kegiatan
          </Link>
          <p className="mt-6 text-[14px] font-semibold uppercase tracking-[0.05em] text-accent">
            {item.category}
          </p>
          <h1 className="mt-3 text-[clamp(1.9rem,1.5rem+2vw,2.9rem)] font-bold leading-[1.15] tracking-[-0.025em] text-label text-balance">
            {item.title}
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-hairline/70 py-4 text-[14px] text-label-2">
            <span className="font-semibold text-label">Redaksi Ekonomi Syariah</span>
            <span aria-hidden>·</span>
            <time dateTime={item.date}>{formatLongDate(item.date)}</time>
            <span aria-hidden>·</span>
            <span>{estimateReadingTime(text)}</span>
          </div>
        </header>

        {item.image && (
          <figure className="mx-auto mt-8 max-w-[980px]">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[22px] bg-mist">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image} alt={item.title} className="absolute inset-0 size-full object-cover" />
            </div>
          </figure>
        )}

        <div className="site-prose mx-auto mt-10 max-w-[720px]">
          <ArticleBody text={text} />
        </div>

        <footer className="mx-auto mt-12 max-w-[720px] space-y-5 border-t border-hairline pt-6">
          {host && (
            <p className="text-[14px] text-label-3">
              Sumber rujukan:{" "}
              <a
                href={item.source}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-hairline underline-offset-4 hover:text-accent"
              >
                {host}
              </a>
            </p>
          )}
          <ShareBar title={item.title} />
        </footer>
      </article>

      {related.length > 0 && (
        <section className="bg-mist px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-[1024px]">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] text-label">Kegiatan lainnya</h2>
            <div className="mt-7 grid gap-5 sm:grid-cols-3">
              {related.map((k) => (
                <HighlightCard key={kegiatanSlug(k)} item={k} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
