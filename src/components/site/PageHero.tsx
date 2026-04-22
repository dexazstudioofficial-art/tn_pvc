import type { ReactNode } from "react";

import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Action = {
  label: string;
  to: string;
  secondary?: boolean;
};

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  actions?: Action[];
  aside?: ReactNode;
  compact?: boolean;
};

export const PageHero = ({ eyebrow, title, description, actions = [], aside, compact = false }: PageHeroProps) => {
  return (
    <section className="relative overflow-hidden border-b border-border bg-surface py-20 lg:py-28">
      {/* Decorative gradient blob */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 -ml-[20rem] -mt-20 h-[40rem] w-[40rem] rounded-full bg-primary/10 blur-[120px]" />
      
      <div className={cn("container relative z-10 flex flex-col items-center text-center", compact && "py-0")}>
        <div className="max-w-4xl space-y-6">
          <p className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            {eyebrow}
          </p>
          <div className="space-y-6">
            <h1 className="font-display text-5xl leading-tight text-foreground sm:text-6xl lg:text-7xl">
              {title}
            </h1>
            <p className="mx-auto max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
              {description}
            </p>
          </div>

          {actions.length > 0 ? (
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              {actions.map((action) => (
                <Button asChild key={action.to} variant={action.secondary ? "outline" : "default"} size="lg" className="w-full sm:w-auto rounded-full px-8">
                  <Link to={action.to}>
                    {action.label}
                    {!action.secondary ? <ArrowRight className="ml-2 size-4" /> : null}
                  </Link>
                </Button>
              ))}
            </div>
          ) : null}
        </div>

        {aside ? <div className="mt-16 w-full max-w-4xl text-left">{aside}</div> : null}
      </div>
    </section>
  );
};

type SectionIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export const SectionIntro = ({ eyebrow, title, description, align = "left" }: SectionIntroProps) => {
  return (
    <div className={cn("space-y-3", align === "center" && "mx-auto max-w-3xl text-center")}>
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">{eyebrow}</p>
      <h2 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">{title}</h2>
      <p className="text-base leading-8 text-muted-foreground">{description}</p>
    </div>
  );
};
