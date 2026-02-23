import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CtaSection() {
  return (
    <section className="container max-w-screen-2xl py-16 md:py-24 text-center">
      <div className="rounded-2xl bg-muted/50 border border-border/50 py-16 px-8">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl mb-4">
          지금 바로 시작하세요
        </h2>
        <p className="text-muted-foreground max-w-md mx-auto mb-8">
          모든 컴포넌트가 어떻게 동작하는지 쇼케이스 페이지에서 확인하세요.
        </p>
        <Button size="lg" asChild>
          <Link href="/showcase">
            컴포넌트 쇼케이스
            <ArrowRight className="ml-2 size-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
