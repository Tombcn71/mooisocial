import { Suspense } from "react";
import { notFound } from "next/navigation";
import { AuthScreen } from "@/components/auth-screen";
import { isLocale } from "@/lib/i18n";

// Clerk leest het adres in de browser, daarom staat het scherm achter Suspense.
export default function Page({ params, searchParams }: PageProps<"/[lang]/aanmelden/[[...rest]]">) {
  return (
    <Suspense>
      <Screen params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function Screen({ params, searchParams }: Pick<PageProps<"/[lang]/aanmelden/[[...rest]]">, "params" | "searchParams">) {
  const { lang } = await params;
  const { save } = await searchParams;
  if (!isLocale(lang)) notFound();

  return <AuthScreen mode="aanmelden" lang={lang} saving={save === "1"} />;
}
