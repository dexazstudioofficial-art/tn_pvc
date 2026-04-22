import { BadgeIndianRupee, Fingerprint, HardHat, ShieldCheck } from "lucide-react";

import { Seo } from "@/components/seo/Seo";
import { PageHero } from "@/components/site/PageHero";
import { SiteLayout } from "@/components/site/SiteLayout";
import { audienceBenefits, seoByPath } from "@/data/siteData";

const labourFeatures = [
  {
    title: "Fairer payment visibility",
    description: "The platform vision supports clearer communication so labour teams are not left uncertain about rates and settlements.",
    icon: BadgeIndianRupee,
  },
  {
    title: "Professional identity",
    description: "Planned ID systems can help labour teams carry stronger recognition, credibility, and placement value across projects.",
    icon: Fingerprint,
  },
  {
    title: "Safer discipline",
    description: "The community is built with a serious goal of improving site discipline, accountability, and respect on the ground.",
    icon: ShieldCheck,
  },
  {
    title: "Consistent work connection",
    description: "Better contractor and distributor access can help labour professionals stay more connected to genuine projects.",
    icon: HardHat,
  },
];

const Labour = () => {
  const seo = seoByPath["/labour"];

  return (
    <SiteLayout>
      <Seo {...seo} path="/labour" />
      <PageHero
        eyebrow="For labour teams"
        title="Respect, visibility, and more structured work opportunities for labour teams."
        description="TN-PVC Interiors aims to build a better environment for the workers who actually execute PVC and UPVC interiors on the ground."
      />

      <section className="py-16">
        <div className="container grid gap-5 lg:grid-cols-2">
          {labourFeatures.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-md border border-border/70 bg-card p-6 shadow-soft">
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

      <section className="border-y border-border/70 bg-surface py-16">
        <div className="container rounded-lg border border-border/70 bg-background p-8 shadow-soft">
          <h2 className="font-display text-3xl">How TN-PVC supports labour professionals</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {audienceBenefits.labour.map((point) => (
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

export default Labour;
