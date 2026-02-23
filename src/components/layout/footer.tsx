import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="flex justify-center border-t border-border/40">
      <div className="container max-w-screen-2xl py-8">
        <Separator className="mb-8" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>
            Built with{" "}
            <Link
              href="https://nextjs.org"
              className="hover:text-foreground underline underline-offset-4"
              target="_blank"
              rel="noopener noreferrer"
            >
              Next.js
            </Link>
            {" "}and{" "}
            <Link
              href="https://ui.shadcn.com"
              className="hover:text-foreground underline underline-offset-4"
              target="_blank"
              rel="noopener noreferrer"
            >
              shadcn/ui
            </Link>
          </p>
          <p>{new Date().getFullYear()} Next Starter. MIT License.</p>
        </div>
      </div>
    </footer>
  );
}
