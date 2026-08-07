import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-paper px-4 text-center">
      <p className="font-mono text-sm text-gold-dark">404</p>
      <h1 className="text-display-lg">This counter's empty</h1>
      <p className="max-w-sm text-ink-soft">The page you're looking for doesn't exist, or has moved.</p>
      <Link href="/">
        <Button className="mt-2">Back to New Bardhaman Sweet Shop</Button>
      </Link>
    </div>
  );
}
