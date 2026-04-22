import { ExternalLink, Globe2, Handshake, MonitorSmartphone } from "lucide-react";

import { Seo } from "@/components/seo/Seo";
import { PageHero, SectionIntro } from "@/components/site/PageHero";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { brandAssets, partnershipPillars, seoByPath } from "@/data/siteData";

const AiPvcGroups = () => {
  const seo = seoByPath["/ai-pvc-groups"];

  return (
    <SiteLayout>
      <Seo {...seo} path="/ai-pvc-groups" image={brandAssets.aiPvcLogo} />
      <PageHero
        eyebrow="AI-PVC partnership"
        title="TN-PVC Interiors x AI-PVC Groups x Dexaz Groups"
        description="This partnership brings field experience, national PVC identity, and digital growth capability into one aligned platform for Tamil Nadu and beyond."
        aside={
          <div className="grid gap-4 sm:grid-cols-2">
            <img src={brandAssets.aiPvcLogo} alt="AI-PVC Groups partnership logo" className="aspect-square w-full rounded-lg border border-border/70 bg-card object-contain p-6 shadow-soft" loading="lazy" />
            <img src={brandAssets.dexazReference} alt="Dexaz Groups digital partnership reference" className="aspect-square w-full rounded-lg border border-border/70 object-cover shadow-soft" loading="lazy" />
          </div>
        }
      />

      <section className="py-16">
        <div className="container space-y-10">
          <SectionIntro
            eyebrow="Partnership pillars"
            title="Three brands, one growth direction."
            description="Each partner supports a different layer of the ecosystem, creating a more complete foundation for the PVC and UPVC interiors sector."
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {partnershipPillars.map((pillar) => {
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
        </div>
      </section>

      <section className="border-y border-border/70 bg-surface py-16">
        <div className="container grid gap-5 lg:grid-cols-3">
          {[
            {
              title: "Industry identity",
              description: "AI-PVC Groups strengthens the community layer and creates broader visibility for the PVC trade.",
              icon: Globe2,
            },
            {
              title: "Digital media partnership",
              description: "Dexaz Groups supports branding, websites, apps, and communication systems for long-term visibility.",
              icon: MonitorSmartphone,
            },
            {
              title: "Execution partnership",
              description: "TN-PVC Interiors keeps the platform grounded in field realities, customer needs, and project delivery.",
              icon: Handshake,
            },
          ].map((item) => {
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
        <div className="container mt-10 flex flex-col gap-3 sm:flex-row">
          <Button asChild>
            <a href="https://www.dexaz.in" target="_blank" rel="noreferrer">
              Visit Dexaz Groups
              <ExternalLink className="size-4" />
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href="https://www.tnpvc.co.in" target="_blank" rel="noreferrer">
              Visit TNPVC reference
              <ExternalLink className="size-4" />
            </a>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
};

export default AiPvcGroups;
