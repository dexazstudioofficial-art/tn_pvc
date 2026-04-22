import { Calculator, ClipboardCheck, Route, Users } from "lucide-react";

import { Seo } from "@/components/seo/Seo";
import { PageHero } from "@/components/site/PageHero";
import { SiteLayout } from "@/components/site/SiteLayout";
import { audienceBenefits, seoByPath } from "@/data/siteData";

const pillars = [
  {
    title: "Lead generation",
    description: "Gain visibility with customers and district-level opportunities through a central, search-friendly brand presence.",
    icon: Users,
  },
  {
    title: "Square-foot planning",
    description: "Collect measurements, share quotes, and prepare project planning with stronger clarity across the supply chain.",
    icon: Calculator,
  },
  {
    title: "Material coordination",
    description: "Stay closer to distributors and project timelines so site delays are reduced and execution improves.",
    icon: Route,
  },
  {
    title: "Execution control",
    description: "Coordinate labour teams with better communication tools and clearer payment responsibility.",
    icon: ClipboardCheck,
  },
];

const Contractors = () => {
  const seo = seoByPath["/contractors"];

  return (
    <SiteLayout>
      <Seo {...seo} path="/contractors" />
      <PageHero
        eyebrow="For contractors"
        title="A stronger operating system for contractors in PVC and UPVC interiors."
        description="Contractors sit at the center of customer trust, labour coordination, material planning, and execution quality. TN-PVC Interiors supports that responsibility with visibility and structure."
      />

      <section className="py-16">
        <div className="container grid gap-5 lg:grid-cols-2">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="rounded-md border border-border/70 bg-card p-6 shadow-soft">
                <div className="flex size-12 items-center justify-center rounded-md bg-secondary text-primary">
                  <Icon className="size-5" />
                </div>
                <h2 className="mt-5 font-display text-2xl">{pillar.title}</h2>
                <p className="mt-3 text-sm leading-8 text-muted-foreground">{pillar.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-y border-border/70 bg-surface py-16">
        <div className="container rounded-lg border border-border/70 bg-background p-8 shadow-soft">
          <h2 className="font-display text-3xl">Contractor advantages inside the TN-PVC community</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {audienceBenefits.contractors.map((point) => (
              <div key={point} className="rounded-md border border-border/70 bg-card px-5 py-4 text-sm leading-7 text-muted-foreground">
                {point}
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default Contractors;
