import Link from "next/link";
import { notFound } from "next/navigation";
import { UserButton } from "@clerk/nextjs";
import { SiteMenu } from "@/components/site-menu";
import { Feedback } from "@/components/feedback";
import { TodayScreen } from "@/components/today/today-screen";
import { clerkIsConfigured } from "@/lib/clerk";
import { dictionaries, href, isLocale } from "@/lib/i18n";
import { todayText } from "@/lib/today-i18n";

export default async function Page({ params }: PageProps<"/[lang]/hoy">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-6 px-4 py-4">
      <header className="flex items-center justify-between">
        <Link href={href(lang)} className="font-heading text-2xl font-bold text-primary">
          mooisocial
        </Link>
        <div className="flex items-center gap-3">
          {clerkIsConfigured && <UserButton />}
          <SiteMenu lang={lang} path="/hoy" label={dictionaries[lang].language} />
        </div>
      </header>
      <TodayScreen key={lang} lang={lang} text={todayText[lang]} post={dictionaries[lang].demo} />
      <Feedback lang={lang} />
    </main>
  );
}
