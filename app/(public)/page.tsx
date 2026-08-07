import Link from "next/link";
import { Section, SectionHeader } from "@/components/layout/Container";
import { ScallopDivider } from "@/components/ui/ScallopDivider";
import { Button } from "@/components/ui/Button";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductArt } from "@/components/product/ProductArt";
import { MOCK_PRODUCTS, FEATURED_PRODUCT_IDS } from "@/lib/mock-data";
import type { ArtVariant, Category } from "@/lib/types";

const CATEGORY_CARDS: { category: Category; label: string; blurb: string; art: ArtVariant }[] = [
  { category: "SWEETS", label: "Sweets", blurb: "Ladoo, barfi, jamun & more", art: "ladoo" },
  { category: "NAMKEEN", label: "Namkeen", blurb: "Savoury, spiced, by weight", art: "namkeen" },
  { category: "SNACKS", label: "Snacks", blurb: "Fresh-fried, made to order", art: "namkeen" },
  { category: "SEASONAL", label: "Seasonal", blurb: "Festival specials & gifting", art: "jalebi" },
];

export default function HomePage() {
  const featured = FEATURED_PRODUCT_IDS.map((id) => MOCK_PRODUCTS.find((p) => p.id === id)!).filter(Boolean);

  return (
    <>
      {/* Hero — brand band */}
      <section className="bg-maroon text-paper">
        <div className="container-shop grid gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:items-center lg:py-24">
          <div>
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-gold-tint">
              Since the corner of Market Road
            </p>
            <h1 className="text-display-lg sm:text-display-xl">
              Sweets made the way they always were.
            </h1>
            <p className="mt-4 max-w-md text-paper/80">
              Fresh mithai, namkeen and snacks, weighed and boxed at the counter — now a few
              taps away for delivery or pickup.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products">
                <Button size="lg" className="bg-gold text-ink hover:bg-gold-dark hover:text-paper">
                  Browse products
                </Button>
              </Link>
              <Link href="/products">
                <Button size="lg" variant="ghost" className="text-paper hover:bg-paper/10">
                  See today's specials
                </Button>
              </Link>
            </div>
          </div>
          <div className="hidden justify-self-end lg:block">
            <div className="grid w-64 grid-cols-2 gap-3">
              <ProductArt variant="ladoo" className="rounded-lg" />
              <ProductArt variant="barfi" className="translate-y-6 rounded-lg" />
              <ProductArt variant="jalebi" className="rounded-lg" />
              <ProductArt variant="gift-box" className="translate-y-6 rounded-lg" />
            </div>
          </div>
        </div>
      </section>
      <ScallopDivider color="paper" />

      {/* Featured products */}
      <Section band="paper">
        <SectionHeader
          eyebrow="From the counter"
          title="This week's picks"
          subtitle="A few favourites, fresh today."
          action={
            <Link href="/products" className="text-sm font-semibold text-maroon hover:underline">
              View all products →
            </Link>
          }
        />
        <ProductGrid products={featured} />
      </Section>

      {/* Category showcase */}
      <Section band="paper-deep">
        <SectionHeader eyebrow="Explore" title="Shop by category" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {CATEGORY_CARDS.map((c) => (
            <Link
              key={c.category}
              href={`/products?category=${c.category}`}
              className="group overflow-hidden rounded-lg border border-paper-line bg-paper shadow-card transition-shadow hover:shadow-raised"
            >
              <ProductArt variant={c.art} className="transition-transform group-hover:scale-105" />
              <div className="p-4">
                <p className="font-display text-lg">{c.label}</p>
                <p className="text-sm text-ink-faint">{c.blurb}</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Story */}
      <Section band="paper">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark">
            Our story
          </p>
          <h2 className="text-display-md">Small batches, every morning.</h2>
          <p className="mt-4 text-ink-soft">
            Everything on the counter is made fresh in-house, in small batches, using the same
            recipes and the same brass kadhai the shop started with. No preservatives, no
            shortcuts — just sweets the way your grandmother remembers them.
          </p>
        </div>
      </Section>

      {/* Visit CTA */}
      <ScallopDivider color="maroon" />
      <section className="bg-maroon-dark text-paper">
        <div className="container-shop flex flex-col items-center gap-4 py-16 text-center">
          <h2 className="text-display-md">Order ahead, skip the queue</h2>
          <p className="max-w-md text-paper/75">
            Place your order online and pick it up whenever suits you — or have it delivered
            straight to your door.
          </p>
          <Link href="/products">
            <Button size="lg" className="bg-gold text-ink hover:bg-gold-dark hover:text-paper">
              Start your order
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}
