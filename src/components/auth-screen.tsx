import Link from "next/link";
import { SignIn, SignUp } from "@clerk/nextjs";
import { clerkIsConfigured } from "@/lib/clerk";
import { dictionaries, href, type Locale } from "@/lib/i18n";

const saveText = {
  es: { title: "Guarda tu trabajo", text: "Entra con Google y tus datos quedan guardados." },
  en: { title: "Save your work", text: "Continue with Google and keep everything safe." },
};

export function AuthScreen({ mode, lang, saving = false }: { mode: "inloggen" | "aanmelden"; lang: Locale; saving?: boolean }) {
  const save = saveText[lang];
  const signInUrl = href(lang, "/inloggen");
  const signUpUrl = href(lang, "/aanmelden");

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-6 text-center">
      <Link href={href(lang)} className="font-heading text-3xl font-black text-foreground">
        mooi.social
      </Link>
      {saving && (
        <div className="flex max-w-sm flex-col gap-2">
          <h1 className="font-heading text-3xl font-black">{save.title}</h1>
          <p className="text-lg text-muted-foreground">{save.text}</p>
        </div>
      )}
      {!clerkIsConfigured ? (
        <p className="max-w-md">{dictionaries[lang].authMissing}</p>
      ) : mode === "inloggen" ? (
        <SignIn path={signInUrl} signUpUrl={signUpUrl} fallbackRedirectUrl={href(lang, "/hoy")} />
      ) : (
        <SignUp path={signUpUrl} signInUrl={signInUrl} fallbackRedirectUrl={href(lang, saving ? "/hoy" : "/empezar")} />
      )}
    </main>
  );
}
