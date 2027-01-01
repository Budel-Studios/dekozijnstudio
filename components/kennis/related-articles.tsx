import Link from "next/link";
import type { ArticleMeta } from "@/lib/content";
import { ArrowRightIcon } from "@/components/icons";

export function RelatedArticles({ articles }: { articles: ArticleMeta[] }) {
  if (articles.length === 0) return null;

  return (
    <aside aria-label="Gerelateerde artikelen">
      <p className="mb-4 label-caps text-muted">
        Gerelateerde artikelen
      </p>
      <ul className="space-y-2">
        {articles.map((a) => (
          <li key={a.slug}>
            <Link
              href={`/kennis/${a.slug}`}
              className="group flex items-start gap-3 rounded-sm border border-border bg-surface p-4 transition-colors hover:border-ink/40"
            >
              <div className="flex-1">
                <p className="label-caps text-muted">
                  {a.category}
                </p>
                <p className="mt-1 text-sm font-medium leading-snug text-ink group-hover:text-accent-ink transition-colors">
                  {a.title}
                </p>
              </div>
              <ArrowRightIcon className="mt-0.5 size-4 shrink-0 text-ink/30 transition-transform group-hover:translate-x-0.5 group-hover:text-accent-ink" />
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
