import { Suspense } from "react";
import { notFound } from "next/navigation";
import { AuthScreen } from "@/components/auth-screen";
import { isLocale } from "@/lib/i18n";

// Clerk leest het adres in de browser, daarom staat het scherm achter Suspense.
export default function Page({ params }: PageProps<"/[lang]/inloggen/[[...rest]]">) {
  return (
    <Suspense>
      <Screen params={params} />
    </Suspense>
  );
}

async function Screen({ params }: Pick<PageProps<"/[lang]/inloggen/[[...rest]]">, "params">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return <AuthScreen mode="inloggen" lang={lang} />;
}
