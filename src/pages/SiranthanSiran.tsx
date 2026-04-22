import { ExternalLink, Mail, Phone } from "lucide-react";

import { Seo } from "@/components/seo/Seo";
import { PageHero } from "@/components/site/PageHero";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { founders, seoByPath } from "@/data/siteData";

const founder = founders.find((item) => item.slug === "siranthan-siran")!;

const SiranthanSiran = () => {
  const seo = seoByPath["/siranthan-siran"];

  return (
    <SiteLayout>
      <Seo {...seo} path="/siranthan-siran" image={founder.image} />
      <PageHero
        eyebrow="Founder story"
        title="Siranthan Siran"
        description={founder.intro}
        aside={<img src={founder.image} alt={founder.name} className="aspect-[4/4.4] w-full rounded-lg border border-border/70 object-cover shadow-soft" loading="eager" />}
      />

      <section className="py-16">
        <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4 rounded-lg border border-border/70 bg-card p-6 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Leadership profile</p>
            <h2 className="font-display text-3xl">{founder.role}</h2>
            <div className="space-y-3 text-sm leading-7 text-muted-foreground">
              {founder.highlights.map((highlight) => (
                <p key={highlight} className="border-l-2 border-primary pl-4">
                  {highlight}
                </p>
              ))}
            </div>
            <div className="flex flex-col gap-3 pt-4">
              <Button asChild>
                <a href="tel:+918489143405">
                  <Phone className="size-4" />
                  {founder.phone}
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href="mailto:siranthan.siran.sk.1@gmail.com">
                  <Mail className="size-4" />
                  {founder.email}
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href={founder.link} target="_blank" rel="noreferrer">
                  Instagram profile
                  <ExternalLink className="size-4" />
                </a>
              </Button>
            </div>
          </div>

          <div className="rounded-lg border border-border/70 bg-surface p-6 shadow-soft">
            <h2 className="font-display text-3xl">Life story & business journey</h2>
            <div className="mt-6 space-y-5 text-sm leading-8 text-muted-foreground">
              {founder.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default SiranthanSiran;
