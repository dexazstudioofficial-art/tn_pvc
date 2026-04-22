import { Fingerprint, Headphones, Search, ShieldCheck } from "lucide-react";

import { Seo } from "@/components/seo/Seo";
import { PageHero, SectionIntro } from "@/components/site/PageHero";
import { SiteLayout } from "@/components/site/SiteLayout";
import { platformBenefits, seoByPath } from "@/data/siteData";

const focusAreas = [
  {
    title: "Digital identity cards",
    description: "Professional identity systems can help create recognition, reduce confusion on sites, and strengthen verification across the network.",
    icon: Fingerprint,
  },
  {
    title: "Walkie-talkie style communication",
    description: "A voice-first coordination layer can help field teams stay aligned without delay during active installation work.",
    icon: Headphones,
  },
  {
    title: "Search visibility",
    description: "Well-structured content helps customers discover TN-PVC Interiors through Google Search, AI assistants, and other digital surfaces.",
    icon: Search,
  },
  {
    title: "Safer work culture",
    description: "The platform supports better discipline, accountability, and stronger expectations for professional conduct in the field.",
    icon: ShieldCheck,
  },
];

const Benefits = () => {
  const seo = seoByPath["/benefits"];

  return (
    <SiteLayout>
      <Seo {...seo} path="/benefits" />
      <PageHero
        eyebrow="Benefits"
        title="Designed to improve business growth, trust, and field coordination."
        description="TN-PVC Interiors is built to help the PVC and UPVC trade move beyond informal coordination and into a more visible, accountable, and opportunity-rich ecosystem."
      />

      <section className="py-16">
        <div className="container space-y-10">
          <SectionIntro
            eyebrow="Platform value"
            title="A benefit stack for real trade problems."
            description="The website and community are structured around daily business pain points—lead flow, worker visibility, communication speed, professional trust, and customer confidence."
            align="center"
          />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {platformBenefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div key={benefit.title} className="rounded-md border border-border/70 bg-card p-6 shadow-soft">
                  <div className="flex size-12 items-center justify-center rounded-md bg-secondary text-primary">
                    <Icon className="size-5" />
                  </div>
                  <h2 className="mt-5 font-display text-2xl">{benefit.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-border/70 bg-surface py-16">
        <div className="container grid gap-5 lg:grid-cols-2">
          {focusAreas.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-md border border-border/70 bg-background p-6 shadow-soft">
                <div className="flex size-12 items-center justify-center rounded-md bg-secondary text-primary">
                  <Icon className="size-5" />
                </div>
                <h2 className="mt-5 font-display text-2xl">{item.title}</h2>
                <p className="mt-3 text-sm leading-8 text-muted-foreground">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </SiteLayout>
  );
};

export default Benefits;
