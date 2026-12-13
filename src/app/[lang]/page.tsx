import Link from "next/link";
import { notFound } from "next/navigation";
import { Faq } from "@/components/home/faq";
import { SiteMenu } from "@/components/site-menu";
import { DemoChat } from "@/components/home/demo-chat";
import { Hand, Laptop, Smile, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { dictionaries, href, isLocale } from "@/lib/i18n";
import { photoText } from "@/lib/photo-text";
import { cn } from "@/lib/utils";

const photoIcons = [Laptop, Hand, Smile];
const photoTilts = ["-rotate-3", "rotate-1", "rotate-3"];
const bigButton = "h-14 w-full rounded-full px-8 text-lg sm:w-auto";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dictionaries[lang];

  return (
    <>
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:p-6">
        <span className="font-heading text-3xl font-black text-foreground">mooi.social</span>
        <SiteMenu lang={lang} login={t.login} label={t.language} />
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-4 py-4 sm:gap-24 sm:px-6 sm:py-10">
        <section className="grid grid-cols-1 items-center gap-10 *:min-w-0 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col items-start gap-4 sm:gap-6">
            <Badge variant="secondary" className="h-auto gap-2 px-3 py-1.5 text-sm whitespace-normal text-foreground sm:px-4 sm:text-base">
              <Sparkles aria-hidden />
              {t.hero.badge}
            </Badge>
            <h1 className="font-heading text-3xl leading-tight font-black tracking-tight text-balance text-foreground sm:text-6xl">
              {t.hero.lines.map((line, index) => (
                <span key={line} className="block">
                  {index === 1 ? <span className="rounded-2xl bg-accent px-2">{line}</span> : line}
                </span>
              ))}
            </h1>
            <p className="max-w-lg text-base text-muted-foreground sm:text-xl">
              {t.hero.text}
            </p>
            <Link href={href(lang, "/empezar")} className={cn(buttonVariants(), bigButton)}>
              {t.hero.cta}
            </Link>

          </div>
          <DemoChat key={lang} text={t.demo} />
        </section>

        <section className="flex flex-col gap-8">
          <h2 className="font-heading text-2xl sm:text-4xl font-black text-foreground">{t.how.title}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {t.how.steps.map(([title, text]) => (
              <Card key={title}>
                <CardHeader>
                  <CardTitle className="text-2xl text-foreground">{title}</CardTitle>
                </CardHeader>
                <CardContent className="text-lg">{text}</CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
            <div className="mx-auto flex w-full max-w-lg flex-col items-center gap-3 text-center">
              <h2 className="font-heading text-xl font-black text-foreground">{photoText[lang].meaning}</h2>
              <p className="text-muted-foreground">{photoText[lang].creative}</p>
              <ul className="grid grid-cols-3 gap-2 sm:gap-3">
                {photoText[lang].tasks.map((task, index) => {
                  const Icon = photoIcons[index];
                  return (
                    <li
                      key={task}
                      className={cn(
                        "flex min-w-0 flex-col items-center justify-center gap-2 rounded-2xl border bg-card p-2 py-4 text-center text-xs font-semibold shadow-md sm:aspect-4/5 sm:gap-3 sm:p-3 sm:text-sm",
                        photoTilts[index],
                      )}
                    >
                      <Icon aria-hidden className="size-8 text-accent" />
                      {task}
                    </li>
                  );
                })}
              </ul>
            </div>
        </section>

        <section className="flex flex-col items-center gap-6 rounded-4xl bg-primary px-5 py-10 sm:px-6 sm:py-16 text-center text-primary-foreground">
          <h2 className="max-w-2xl font-heading text-2xl sm:text-4xl font-black">
            {t.closing.title}
          </h2>
          <p className="max-w-xl text-base sm:text-xl">
            {t.closing.text}
          </p>
          <Link href={href(lang, "/empezar")} className={cn(buttonVariants(), bigButton, "bg-accent text-accent-foreground hover:bg-accent/80")}>
            {t.closing.cta}
          </Link>
        </section>

        <Faq lang={lang} />

      </main>

      <footer className="p-8 text-center text-muted-foreground">
        {t.footer}
      </footer>
    </>
  );
}
