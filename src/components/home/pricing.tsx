import Link from "next/link";
import { Check } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { href, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const text = {
  es: {
    title: "Elige tu plan",
    month: "/mes",
    start: "Empieza gratis",
    soon: "Muy pronto",
    plans: [
      { name: "Gratis", price: "0 €", features: ["1 pregunta por semana", "1 red social", "1 foto de la semana"] },
      { name: "Constante", price: "15 €", features: ["1 pregunta cada día", "LinkedIn, Instagram y Facebook", "3 fotos de la semana", "Tus colores"] },
      { name: "Con coach", price: "49 €", features: ["Todo lo de Constante", "Artículos para LinkedIn", "Tu coach revisa tus publicaciones"] },
    ],
  },
  en: {
    title: "Choose your plan",
    month: "/month",
    start: "Start for free",
    soon: "Coming soon",
    plans: [
      { name: "Free", price: "€0", features: ["1 question a week", "1 social network", "1 photo a week"] },
      { name: "Consistent", price: "€15", features: ["1 question every day", "LinkedIn, Instagram and Facebook", "3 photos a week", "Your colours"] },
      { name: "With coach", price: "€49", features: ["Everything in Consistent", "LinkedIn articles", "Your coach reviews your posts"] },
    ],
  },
} satisfies Record<Locale, unknown>;

const button = "mt-auto h-14 w-full rounded-full text-lg";

export function Pricing({ lang }: { lang: Locale }) {
  const t = text[lang];

  return (
    <section className="flex flex-col gap-8">
      <h2 className="font-heading text-4xl font-black text-foreground">{t.title}</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {t.plans.map((plan, index) => (
          <Card key={plan.name} className={cn(index === 1 && "ring-4 ring-accent")}>
            <CardHeader>
              <CardTitle className="text-2xl text-foreground">{plan.name}</CardTitle>
              <p className="font-heading text-4xl font-black">
                {plan.price}
                <span className="text-base font-normal text-muted-foreground">{t.month}</span>
              </p>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col gap-3 text-lg">
              {plan.features.map((feature) => (
                <p key={feature} className="flex gap-2">
                  <Check aria-hidden className="mt-1 size-5 shrink-0 text-accent" />
                  {feature}
                </p>
              ))}
              {index === 0 ? (
                <Link href={href(lang, "/empezar")} className={cn(buttonVariants(), button)}>
                  {t.start}
                </Link>
              ) : (
                <Button variant="secondary" className={button}>
                  {t.soon}
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
