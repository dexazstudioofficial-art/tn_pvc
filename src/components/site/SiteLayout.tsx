import type { ReactNode } from "react";

import { Menu, Phone } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { NavLink } from "@/components/NavLink";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { brandAssets, navItems, siteName, siteTagline } from "@/data/siteData";
import { cn } from "@/lib/utils";

type SiteLayoutProps = {
  children: ReactNode;
};

export const SiteLayout = ({ children }: SiteLayoutProps) => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container sticky top-4 z-50">
        <header className="rounded-2xl border border-border bg-background shadow-md">
          <div className="flex min-h-16 items-center justify-between gap-4 px-4 sm:px-6">
            <Link to="/" className="flex min-w-0 items-center gap-3">
              <img src={brandAssets.tnPvcLogo} alt="TN-PVC Interiors logo" className="size-10 rounded-md object-contain" loading="eager" />
              <div className="min-w-0 hidden sm:block">
                <p className="truncate font-display text-base leading-none text-foreground">{siteName}</p>
                <p className="truncate text-xs text-muted-foreground">{siteTagline}</p>
              </div>
            </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                activeClassName="bg-secondary text-foreground"
                end={item.path === "/"}
              >
                {item.shortLabel ?? item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button asChild>
              <a href="tel:+918870826404">
                <Phone className="size-4" />
                Call Now
              </a>
            </Button>
          </div>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open navigation menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[88vw] max-w-sm bg-background px-0">
              <SheetHeader className="border-b border-border px-6 pb-4 text-left">
                <SheetTitle className="font-display text-xl">{siteName}</SheetTitle>
                <SheetDescription>{siteTagline}</SheetDescription>
              </SheetHeader>
              <div className="flex h-full flex-col justify-between px-6 py-6">
                <div className="space-y-2">
                  {navItems.map((item) => (
                    <SheetClose asChild key={item.path}>
                      <NavLink
                        to={item.path}
                        end={item.path === "/"}
                        className={cn(
                          "block rounded-md px-4 py-3 text-base font-medium text-muted-foreground transition-colors",
                          location.pathname === item.path ? "bg-secondary text-foreground" : "hover:bg-secondary hover:text-foreground",
                        )}
                      >
                        {item.label}
                      </NavLink>
                    </SheetClose>
                  ))}
                </div>

                <div className="space-y-4 border-t border-border pt-6">
                  <img src={brandAssets.aiPvcLogo} alt="AI-PVC Groups logo" className="size-16 rounded-md object-contain" loading="lazy" />
                  <Button asChild className="w-full justify-center">
                    <a href="tel:+918489143405">
                      <Phone className="size-4" />
                      Contact Leadership
                    </a>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
          </div>
        </header>
      </div>

      <main className="mt-8">{children}</main>

      <footer className="border-t border-border/70 bg-surface">
        <div className="container grid gap-10 py-10 lg:grid-cols-[1fr_0.8fr]">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src={brandAssets.tnPvcLogo} alt="TN-PVC Interiors blue logo" className="size-12 rounded-md object-contain" loading="lazy" />
              <img src={brandAssets.aiPvcLogo} alt="AI-PVC Groups logo mark" className="size-12 rounded-md object-contain" loading="lazy" />
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-2xl">TN-PVC Interiors</h2>
              <p className="max-w-2xl text-sm leading-7 text-muted-foreground">
                A WhatsApp-based PVC and UPVC interiors community for Tamil Nadu, powered by AI-PVC Groups and digital execution support from Dexaz Groups.
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Contact</p>
              <a className="block text-sm text-muted-foreground transition-colors hover:text-foreground" href="tel:+918870826404">
                Srinivasan • +91 8870826404
              </a>
              <a className="block text-sm text-muted-foreground transition-colors hover:text-foreground" href="tel:+918489143405">
                Siranthan Siran • +91 8489143405
              </a>
              <a
                className="block break-all text-sm text-muted-foreground transition-colors hover:text-foreground"
                href="mailto:siranthan.siran.sk.1@gmail.com"
              >
                siranthan.siran.sk.1@gmail.com
              </a>
            </div>
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Links</p>
              <a className="block text-sm text-muted-foreground transition-colors hover:text-foreground" href="https://www.dexaz.in" target="_blank" rel="noreferrer">
                Dexaz Groups
              </a>
              <a className="block text-sm text-muted-foreground transition-colors hover:text-foreground" href="https://www.facebook.com/srinivasan.x" target="_blank" rel="noreferrer">
                Srinivasan Facebook
              </a>
              <a className="block text-sm text-muted-foreground transition-colors hover:text-foreground" href="https://www.instagram.com/siranthan_siran?igsh=aDZ4dGx4cHdtdmZr" target="_blank" rel="noreferrer">
                Siranthan Instagram
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
