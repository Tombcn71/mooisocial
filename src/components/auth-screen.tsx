import Link from "next/link";
import { SignIn, SignUp } from "@clerk/nextjs";
import { clerkIsConfigured } from "@/lib/clerk";
import { dictionaries, type Locale } from "@/lib/i18n";

export function AuthScreen({ mode, lang }: { mode: "inloggen" | "aanmelden"; lang: Locale }) {
  const signInUrl = `/${lang}/inloggen`;
  const signUpUrl = `/${lang}/aanmelden`;

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-6 text-center">
      <Link href={`/${lang}`} className="font-heading text-3xl font-bold text-primary">
        mooi.social
      </Link>
      {!clerkIsConfigured ? (
        <p className="max-w-md">{dictionaries[lang].authMissing}</p>
      ) : mode === "inloggen" ? (
        <SignIn path={signInUrl} signUpUrl={signUpUrl} fallbackRedirectUrl={`/${lang}/hoy`} />
      ) : (
        <SignUp path={signUpUrl} signInUrl={signInUrl} fallbackRedirectUrl={`/${lang}/empezar`} />
      )}
    </main>
  );
}
