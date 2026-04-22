import { ArrowRight, Building2, Factory, MapPin, Truck, Wrench } from "lucide-react";
import { Link } from "react-router-dom";

import { Seo } from "@/components/seo/Seo";
import { PageHero, SectionIntro } from "@/components/site/PageHero";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { seoByPath, geoCoverage, networkFlow } from "@/data/siteData";

const icons = [Factory, Truck, Building2, MapPin, Wrench];

const Network = () => {
  const seo = seoByPath["/network"];

  return (
    <SiteLayout>
      <Seo {...seo} path="/network" />
      <PageHero
        eyebrow="Network"
        title="A connected PVC ecosystem built for the way Tamil Nadu really works."
        description="TN-PVC Interiors is not just a directory. It mirrors the full journey from manufacturing to on-site installation so every stakeholder knows their place, responsibility, and business opportunity."
        actions={[
          { label: "See benefits", to: "/benefits" },
          { label: "Contact leadership", to: "/anubrindha", secondary: true },
        ]}
        aside={
          <div className="rounded-lg border border-border/70 bg-card p-6 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Coverage</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {geoCoverage.map((place) => (
                <span key={place} className="rounded-md border border-border/70 bg-surface px-3 py-2 text-sm text-muted-foreground">
                  {place}
                </span>
              ))}
            </div>
          </div>
        }
      />

      <section className="py-16">
        <div className="container space-y-10">
          <SectionIntro
            eyebrow="Flow model"
            title="Five layers, one platform."
            description="Every successful project depends on timing, communication, and trust across multiple levels of the chain. TN-PVC Interiors brings those levels into one digital structure."
          />
          <div className="grid gap-4 lg:grid-cols-5">
            {networkFlow.map((step, index) => {
              const Icon = icons[index];
              return (
                <div key={step.title} className="rounded-md border border-border/70 bg-card p-6 shadow-soft">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex size-12 items-center justify-center rounded-md bg-secondary text-primary">
                      <Icon className="size-5" />
                    </div>
                    <span className="font-display text-2xl text-muted-foreground">0{index + 1}</span>
                  </div>
                  <h2 className="mt-6 font-display text-2xl">{step.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-border/70 bg-surface py-16">
        <div className="container grid gap-10 lg:grid-cols-2">
          <div className="rounded-lg border border-border/70 bg-background p-6 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Operational clarity</p>
            <h2 className="mt-4 font-display text-3xl">Why the network structure matters.</h2>
            <div className="mt-6 space-y-4">
              {[
                "Manufacturers gain a clearer path to market demand.",
                "Distributors reduce friction in regional supply movement.",
                "Contractors coordinate labour and materials more precisely.",
                "Clients get access to visible, organised teams instead of fragmented contacts.",
              ].map((item) => (
                <p key={item} className="border-l-2 border-primary pl-4 text-sm leading-7 text-muted-foreground">
                  {item}
                </p>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-border/70 bg-card p-6 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Community reach</p>
            <h2 className="mt-4 font-display text-3xl">A WhatsApp-first hub designed for action.</h2>
            <p className="mt-4 text-sm leading-8 text-muted-foreground">
              The network is shaped around tools people already use. WhatsApp communication helps groups coordinate quickly, while the website adds credibility, discoverability, and structured information for Google Search and AI-driven discovery.
            </p>
            <Button asChild className="mt-8">
              <Link to="/ai-pvc-groups">
                Explore the partnership
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default Network;
