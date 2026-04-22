import { BadgeCheck, Home, Shield, Sparkles } from "lucide-react";

import { Seo } from "@/components/seo/Seo";
import { PageHero } from "@/components/site/PageHero";
import { SiteLayout } from "@/components/site/SiteLayout";
import { audienceBenefits, seoByPath } from "@/data/siteData";

const clientFocus = [
  {
    title: "Verified connections",
    description: "Clients can approach a more visible professional network instead of relying only on scattered word-of-mouth referrals.",
    icon: BadgeCheck,
  },
  {
    title: "Interior solutions for homes",
    description: "The platform supports PVC and UPVC work such as cupboards, wall finishes, and other modern interior applications.",
    icon: Home,
  },
  {
    title: "Project transparency",
    description: "Better communication across contractor, distributor, and labour teams can make planning easier for the customer.",
    icon: Shield,
  },
  {
    title: "Modern finish expectations",
    description: "The network promotes smoother service and professional execution so clients get a cleaner overall experience.",
    icon: Sparkles,
  },
];

const Clients = () => {
  const seo = seoByPath["/clients"];

  return (
    <SiteLayout>
      <Seo {...seo} path="/clients" />
      <PageHero
        eyebrow="For clients"
        title="Helping customers find PVC and UPVC interior work with more confidence."
        description="TN-PVC Interiors is being built so families, homeowners, and commercial clients can connect with a stronger ecosystem for design execution, pricing clarity, and dependable delivery."
      />

      <section className="py-16">
        <div className="container grid gap-5 lg:grid-cols-2">
          {clientFocus.map((item) => {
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
          <h2 className="font-display text-3xl">Why clients benefit from the TN-PVC approach</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {audienceBenefits.clients.map((point) => (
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

export default Clients;
