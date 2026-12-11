import Link from "next/link";
import { Menu } from "lucide-react";
import { href, locales, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Props = { lang: Locale; path?: string; login?: string; label: string };

const item = "flex h-12 items-center rounded-xl px-4 text-base";

// Taal en inloggen: uitklapmenu op de telefoon, naast elkaar op grotere schermen.
export function SiteMenu({ lang, path = "", login, label }: Props) {
  const links = (
    <>
      {locales.map((locale) => (
        <Link
          key={locale}
          href={href(locale, path)}
          aria-current={locale === lang ? "page" : undefined}
          className={cn(item, "uppercase", locale === lang && "bg-secondary font-semibold")}
        >
          {locale}
        </Link>
      ))}
      {login && (
        <Link href={href(lang, "/inloggen")} className={item}>
          {login}
        </Link>
      )}
    </>
  );

  return (
    <>
      <nav aria-label={label} className="hidden items-center gap-1 sm:flex">
        {links}
      </nav>
      <details className="relative sm:hidden">
        <summary
          aria-label={label}
          className="flex size-12 cursor-pointer list-none items-center justify-center rounded-xl border bg-card [&::-webkit-details-marker]:hidden"
        >
          <Menu aria-hidden className="size-6" />
        </summary>
        <nav className="absolute right-0 z-40 mt-2 flex w-48 flex-col gap-1 rounded-2xl border bg-card p-2 shadow-xl">
          {links}
        </nav>
      </details>
    </>
  );
}
