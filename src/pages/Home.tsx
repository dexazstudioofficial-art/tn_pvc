import { ArrowRight, CheckCircle2, ChevronRight, MapPin, MessageCircleMore, PhoneCall, Users2 } from "lucide-react";
import { Link } from "react-router-dom";

import { Seo } from "@/components/seo/Seo";
import { PageHero, SectionIntro } from "@/components/site/PageHero";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  audienceBenefits,
  brandAssets,
  contactCards,
  founders,
  geoCoverage,
  networkFlow,
  platformBenefits,
  quickStats,
  seoByPath,
  siteDescription,
} from "@/data/siteData";
import { cn } from "@/lib/utils";

const Home = () => {
  const seo = seoByPath["/"];

  return (
    <SiteLayout>
      <Seo
        {...seo}
        path="/"
        image={brandAssets.tnPvcLogo}
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "TN-PVC Interiors",
            description: siteDescription,
            url: typeof window !== "undefined" ? `${window.location.origin}/` : "/",
            contactPoint: [
              {
                "@type": "ContactPoint",
                telephone: "+91 8870826404",
                contactType: "customer support",
                areaServed: "Tamil Nadu",
              },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "TN-PVC Interiors",
            url: typeof window !== "undefined" ? window.location.origin : "/",
            description: seo.description,
          },
        ]}
      />

      <PageHero
        eyebrow="Tamil Nadu PVC & UPVC Community"
        title="A stronger digital network for PVC interiors across Tamil Nadu."
        description="TN-PVC Interiors brings manufacturers, distributors, contractors, labour teams, and customers into one WhatsApp-based ecosystem powered by AI-PVC Groups. The mission is simple: improve trust, speed, visibility, worker coordination, and customer service for every PVC and UPVC project."
        actions={[
          { label: "Explore the Network", to: "/network" },
          { label: "Meet the Founders", to: "/siranthan-siran", secondary: true },
        ]}
        aside={
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="col-span-1 flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm sm:col-span-2 min-h-[160px]">
              <div className="flex items-center justify-between gap-4">
                <img src={brandAssets.tnPvcLogo} alt="TN-PVC Interiors logo" className="size-16 rounded-full object-contain p-2" loading="eager" />
                <img src={brandAssets.aiPvcLogo} alt="AI-PVC Groups logo" className="size-16 rounded-md object-contain p-2 bg-[#0a2342]" loading="eager" />
              </div>
              <p className="text-sm font-medium leading-7 text-muted-foreground mt-4">
                Powered by <span className="font-bold text-foreground">AI-PVC Groups</span> with digital support from <span className="font-bold text-foreground">Dexaz Groups</span>.
              </p>
            </div>
            {quickStats.map((stat, index) => (
              <div key={stat.label} className={cn("flex flex-col justify-center rounded-2xl border border-border bg-card p-6 shadow-sm min-h-[140px]", index === 0 && "bg-primary text-primary-foreground border-transparent")}>
                <p className="font-display text-4xl">{stat.value}</p>
                <p className="mt-3 text-sm opacity-90">{stat.label}</p>
              </div>
            ))}
          </div>
        }
      />

      <section className="py-16">
        <div className="container grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="space-y-5">
            <SectionIntro
              eyebrow="Why This Platform Matters"
              title="Built to solve trust, coordination, and growth gaps in the field."
              description="The TN-PVC model is designed to reduce unsafe site behaviour, improve payment fairness, make worker identity visible, and give customers a smoother path to quality PVC and UPVC interiors."
            />
            <div className="grid gap-4">
              {[
                "Encourages disciplined, accountable site work.",
                "Supports proper payment flow from contractor to worker.",
                "Creates a digital identity layer for professionals.",
                "Expands visibility through search, media, and community reach.",
              ].map((item) => (
                <div key={item} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <CheckCircle2 className="size-5" />
                  </div>
                  <p className="text-sm font-medium leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {platformBenefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={benefit.title} className={cn("rounded-2xl border-border bg-card shadow-sm", index === 0 || index === 3 ? "sm:col-span-2" : "col-span-1")}>
                  <CardContent className="space-y-4 p-8">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon className="size-6" />
                    </div>
                    <div className="space-y-2">
                      <h2 className="font-display text-xl leading-tight">{benefit.title}</h2>
                      <p className="text-sm leading-7 text-muted-foreground">{benefit.description}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-border/70 bg-surface py-16">
        <div className="container space-y-10">
          <SectionIntro
            eyebrow="How the Ecosystem Works"
            title="From factories to finished interiors, one connected flow."
            description="TN-PVC Interiors reflects the real field journey of a project and makes each layer more visible and collaborative."
          />
          <div className="grid gap-4 lg:grid-cols-5">
            {networkFlow.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon className="size-6" />
                    </div>
                    <span className="font-display text-sm font-semibold text-muted-foreground/60">0{index + 1}</span>
                  </div>
                  <h3 className="font-display text-xl">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container space-y-10">
          <SectionIntro
            eyebrow="Value by Audience"
            title="Specific benefits for contractors, clients, and labour teams."
            description="Each side of the PVC ecosystem needs different kinds of support, and the platform has been designed to serve those needs clearly."
            align="center"
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {[
              { title: "For Contractors", points: audienceBenefits.contractors, to: "/contractors" },
              { title: "For Clients", points: audienceBenefits.clients, to: "/clients" },
              { title: "For Labour", points: audienceBenefits.labour, to: "/labour" },
            ].map((group) => (
              <div key={group.title} className="flex flex-col rounded-2xl border border-border bg-card p-8 shadow-sm">
                <h3 className="font-display text-2xl">{group.title}</h3>
                <div className="mt-6 flex-1 space-y-4">
                  {group.points.map((point) => (
                    <div key={point} className="flex items-start gap-3">
                      <div className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <ChevronRight className="size-3" />
                      </div>
                      <p className="text-sm leading-relaxed">{point}</p>
                    </div>
                  ))}
                </div>
                <Button asChild variant="outline" className="mt-8 w-full rounded-2xl">
                  <Link to={group.to}>View Details</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border/70 bg-surface py-16">
        <div className="container grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div className="space-y-5">
            <SectionIntro
              eyebrow="Founders & Digital Leadership"
              title="A field-driven community backed by builders, operators, and digital creators."
              description="TN-PVC Interiors is powered by strong experience from the trade, operations leadership from the ground, and digital execution built for long-term growth."
            />
            <div className="grid gap-4 sm:grid-cols-3">
              {founders.map((founder) => (
                <Link key={founder.slug} to={`/${founder.slug}`} className="group rounded-2xl border border-border bg-card p-4 shadow-sm transition-transform hover:-translate-y-1">
                  <img src={founder.image} alt={founder.name} className="aspect-[4/4.5] w-full rounded-2xl object-cover" loading="lazy" />
                  <div className="px-2 pb-2 pt-4">
                    <h3 className="font-display text-xl group-hover:text-primary">{founder.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{founder.role}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
          <img
            src={brandAssets.dexazReference}
            alt="Dexaz Groups and TN-PVC digital reference visual"
            className="h-full max-h-[640px] w-full rounded-2xl border border-border object-cover shadow-sm"
            loading="lazy"
          />
        </div>
      </section>

      <section className="py-16">
        <div className="container grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-5">
            <SectionIntro
              eyebrow="Social & Search Presence"
              title="Visible across social platforms and ready for discoverable growth."
              description="The community is growing as a searchable, shareable identity across web, WhatsApp, and leadership channels."
            />
            <div className="flex flex-wrap gap-3">
              {geoCoverage.map((place) => (
                <span key={place} className="rounded-md border border-border/70 bg-card px-3 py-2 text-sm text-muted-foreground">
                  {place}
                </span>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {contactCards.map((item) => {
              const Icon = item.icon;
              return (
                <a key={item.title} href={item.href} className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-transform hover:-translate-y-1">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="size-6" />
                  </div>
                  <p className="mt-6 font-display text-xl">{item.title}</p>
                  <p className="mt-2 break-all text-sm leading-7 text-muted-foreground">{item.value}</p>
                </a>
              );
            })}
            <div className="flex flex-col justify-between rounded-2xl border-transparent bg-primary p-8 text-primary-foreground shadow-sm sm:col-span-2">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-display text-3xl">Join the TN-PVC Movement</p>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/90">
                    Whether you are a customer, supplier, contractor, or labour team, the platform is built to make PVC and UPVC interiors more trusted and better connected.
                  </p>
                </div>
                <Users2 className="mt-1 hidden size-10 opacity-50 sm:block" />
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button asChild variant="secondary">
                  <a href="tel:+918870826404">
                    <PhoneCall className="size-4" />
                    Call Srinivasan
                  </a>
                </Button>
                <Button asChild variant="outline" className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                  <a href="mailto:siranthan.siran.sk.1@gmail.com">
                    <MessageCircleMore className="size-4" />
                    Email Siranthan
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border/70 bg-surface py-14">
        <div className="container flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Ready to Explore More?</p>
            <h2 className="mt-2 font-display text-3xl">Discover the full 10-page TN-PVC website.</h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild>
              <Link to="/benefits">
                See Business Benefits
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/ai-pvc-groups">
                <MapPin className="size-4" />
                Partnership Story
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default Home;
