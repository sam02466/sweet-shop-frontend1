import Link from "next/link";
import { Container } from "./Container";

const HOURS = [
  { day: "Monday – Saturday", time: "9:00 AM – 9:00 PM" },
  { day: "Sunday", time: "10:00 AM – 8:00 PM" },
];

export function Footer() {
  return (
    <footer className="bg-maroon-dark text-paper">
      <Container className="grid gap-10 py-14 sm:grid-cols-3">
        <div>
          <p className="font-display text-xl font-semibold">New Bardhaman Sweet Shop</p>
          <p className="mt-2 max-w-xs text-sm text-paper/70">
            Sweets, namkeen and snacks, made fresh daily and boxed the traditional way.
          </p>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gold-tint">Business hours</p>
          <ul className="space-y-1.5 text-sm text-paper/80">
            {HOURS.map((h) => (
              <li key={h.day} className="flex justify-between gap-6">
                <span>{h.day}</span>
                <span className="font-mono">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gold-tint">Visit or call</p>
          <ul className="space-y-1.5 text-sm text-paper/80">
            <li>Mr. Prashant</li>
            <li>Near ISM Gate, Mini Market, Police Line, Dhanbad, Jharkhand</li>
            <li>
              <a href="tel:+916295098639" className="hover:text-gold-tint">
                +91 62950 98639
              </a>
            </li>
            <li>
              <a href="mailto:hello@newbardhamansweets.example" className="hover:text-gold-tint">
                hello@newbardhamansweets.example
              </a>
            </li>
          </ul>
          <Link
            href="/admin/login"
            className="mt-4 inline-block text-xs text-paper/50 underline-offset-2 hover:text-paper/80 hover:underline"
          >
            Shop owner login
          </Link>
          <Link
            href="/track"
            className="mt-2 block text-xs text-paper/50 underline-offset-2 hover:text-paper/80 hover:underline"
          >
            Track your order
          </Link>
          <Link
            href="/order-history"
            className="mt-2 block text-xs text-paper/50 underline-offset-2 hover:text-paper/80 hover:underline"
          >
            Order history
          </Link>
        </div>
      </Container>
      <div className="border-t border-paper/10 py-4">
        <Container>
          <p className="text-xs text-paper/50">© 2026 New Bardhaman Sweet Shop. All rights reserved.</p>
        </Container>
      </div>
    </footer>
  );
}
