import Link from "next/link";
import { notFound } from "next/navigation";
import { CoachForm } from "@/components/coach-form";
import { coachText } from "@/lib/coach-i18n";
import { href, isLocale } from "@/lib/i18n";

export default async function Page({ params }: PageProps<"/[lang]/coach">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const text = coachText[lang];

  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-6 px-4 py-4">
      <Link href={href(lang)} className="font-heading text-2xl font-bold text-primary">
        mooisocial
      </Link>
      <h1 className="font-heading text-2xl font-bold text-primary">{text.title}</h1>
      <p className="text-muted-foreground">{text.intro}</p>
      <CoachForm text={text} lang={lang} />
    </main>
  );
}
