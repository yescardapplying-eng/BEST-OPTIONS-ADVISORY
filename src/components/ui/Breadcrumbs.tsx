import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BreadcrumbItem, getBreadcrumbJsonLd } from "@/lib/seo";

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  dark?: boolean;
  includeSchema?: boolean;
}

export function Breadcrumbs({
  items,
  dark = false,
  includeSchema = true,
}: BreadcrumbsProps) {
  const jsonLd = includeSchema ? getBreadcrumbJsonLd(items) : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <nav aria-label="Breadcrumb" className="mb-5">
        <ol
          className={`flex flex-wrap items-center gap-1.5 text-xs sm:text-sm ${
            dark ? "text-[#D6DDD1]" : "text-[#52675B]"
          }`}
        >
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={item.path} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight
                    className="h-3.5 w-3.5 opacity-60"
                    aria-hidden="true"
                  />
                )}
                {isLast ? (
                  <span
                    aria-current="page"
                    className={`font-medium ${
                      dark ? "text-[#C6A15B]" : "text-[#052E24]"
                    }`}
                  >
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.path}
                    className={`underline-offset-4 hover:underline ${
                      dark ? "hover:text-white" : "hover:text-[#14532D]"
                    }`}
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
