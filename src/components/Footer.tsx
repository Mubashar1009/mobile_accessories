"use client";

import { ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Box } from "@/components/ui/box";
import { Flex } from "@/components/ui/flex";
import { Grid } from "@/components/ui/grid";
import { Heading } from "@/components/ui/heading";
import { Paragraph } from "@/components/ui/paragraph";

export function Footer() {
  return (
    <Box as="footer">
      {/* CTA Banner */}
      <Box as="section" className="bg-primary">
        <Flex
          direction="col"
          align="center"
          gap="md"
          className="mx-auto max-w-7xl px-4 py-10 text-center sm:flex-row sm:justify-between sm:px-6 sm:text-left"
        >
          <Box>
            <Heading level="h2" className="text-2xl font-extrabold text-primary-foreground sm:text-3xl">
              Ready to Order?
            </Heading>
            <Paragraph className="mt-1 text-sm text-primary-foreground/80">
              Browse our collection and order directly via WhatsApp. It&apos;s that simple.
            </Paragraph>
          </Box>
          <a
            href="#products"
            className="inline-flex items-center gap-2 rounded-lg bg-primary-foreground px-6 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary-foreground/90"
          >
            Shop Now
            <ArrowRight className="h-4 w-4" />
          </a>
        </Flex>
      </Box>

      {/* Main Footer */}
      <Box className="bg-foreground text-background">
        <Box className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <Grid cols={1} gap="xl" className="sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <Box>
              <Flex align="center" gap="sm">
                <Flex align="center" justify="center" className="h-9 w-9 rounded-lg bg-primary">
                  <ShoppingBag className="h-5 w-5 text-primary-foreground" />
                </Flex>
                <Box as="span" className="text-xl font-bold">Al-Rehman Mobile Shop</Box>
              </Flex>
              <Paragraph className="mt-4 text-sm leading-relaxed text-background/60">
                Premium smart wearables &amp; tech accessories. Genuine products, honest prices. Trusted by customers nationwide.
              </Paragraph>
              {/* Social icons */}
              <Flex gap="sm" className="mt-5">
                {/* Facebook */}
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-background/10 text-background/70 transition-colors hover:bg-primary hover:text-primary-foreground"
                  aria-label="Facebook"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                {/* Instagram */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-background/10 text-background/70 transition-colors hover:bg-primary hover:text-primary-foreground"
                  aria-label="Instagram"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </a>
                {/* WhatsApp */}
                <a
                  href="https://wa.me/923074204521"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-background/10 text-background/70 transition-colors hover:bg-primary hover:text-primary-foreground"
                  aria-label="WhatsApp"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </a>
              </Flex>
            </Box>

            {/* Quick Links */}
            <Box>
              <Heading level="h3" className="text-sm font-bold uppercase tracking-wider text-background/90">
                Shop
              </Heading>
              <Box as="ul" className="mt-4 space-y-2.5">
                {[
                  { label: "Earbuds", href: "/earbuds" },
                  { label: "Headphones", href: "/headphones" },
                  { label: "Speakers", href: "/speakers" },
                  { label: "Power Banks", href: "/power-banks" },
                  { label: "Smart Trackers", href: "/smart-trackers" },
                  { label: "LCD Panels", href: "/lcd-panels" },
                  { label: "Parts", href: "/parts" },
                  { label: "Cables", href: "/cables" },
                  { label: "Chargers", href: "/chargers" },
                ].map((item) => (
                  <Box as="li" key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm text-background/60 transition-colors hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  </Box>
                ))}
              </Box>
            </Box>

            {/* Support */}
            <Box>
              <Heading level="h3" className="text-sm font-bold uppercase tracking-wider text-background/90">
                Support
              </Heading>
              <Box as="ul" className="mt-4 space-y-2.5">
                {["Contact Us", "Warranty Policy", "Shipping Info", "Returns & Exchanges", "FAQ", "Track Order"].map(
                  (item) => (
                    <Box as="li" key={item}>
                      <Link
                        href="/"
                        className="text-sm text-background/60 transition-colors hover:text-primary"
                      >
                        {item}
                      </Link>
                    </Box>
                  )
                )}
              </Box>
            </Box>

            {/* Newsletter */}
            <Box>
              <Heading level="h3" className="text-sm font-bold uppercase tracking-wider text-background/90">
                Stay Updated
              </Heading>
              <Paragraph className="mt-4 text-sm leading-relaxed text-background/60">
                Get the latest on new products, exclusive deals, and tech updates.
              </Paragraph>
              <Flex as="form" gap="sm" className="mt-4" onSubmit={(e: React.FormEvent) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-lg border border-background/20 bg-background/5 px-3 py-2.5 text-sm text-background placeholder:text-background/40 focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Subscribe
                </button>
              </Flex>
              <Paragraph className="mt-2 text-xs text-background/40">
                No spam, unsubscribe at any time.
              </Paragraph>
            </Box>
          </Grid>
        </Box>

        {/* Bottom bar */}
        <Box className="border-t border-background/10">
          <Flex
            direction="col"
            align="center"
            justify="between"
            gap="sm"
            className="mx-auto max-w-7xl px-4 py-5 sm:flex-row sm:px-6"
          >
            <Paragraph className="text-xs text-background/50">
              &copy; {new Date().getFullYear()} Al-Rehman Mobile Shop. All rights reserved.
            </Paragraph>
            <Flex gap="lg" className="text-xs text-background/50">
              <Link href="/" className="transition-colors hover:text-background/80">Privacy Policy</Link>
              <Link href="/" className="transition-colors hover:text-background/80">Terms of Service</Link>
              <Link href="/" className="transition-colors hover:text-background/80">Cookie Policy</Link>
            </Flex>
          </Flex>
        </Box>
      </Box>
    </Box>
  );
}
