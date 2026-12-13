import Link from "next/link";
import { notFound } from "next/navigation";
import { href, isLocale } from "@/lib/i18n";
import { onboardingText } from "@/lib/onboarding-i18n";
import { Onboarding } from "./onboarding";

export default async function Page({ params }: PageProps<"/[lang]/empezar">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-8 px-5 py-5">
      <Link href={href(lang)} className="font-heading text-2xl font-black text-foreground">
        mooi.social
      </Link>
      <Onboarding key={lang} lang={lang} text={onboardingText[lang]} />
    </main>
  );
}
