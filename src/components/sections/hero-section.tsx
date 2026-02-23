import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Github } from "lucide-react";

export function HeroSection() {
  return (
    <section className="container max-w-screen-2xl py-24 md:py-32 lg:py-40 text-center">
      <Badge variant="outline" className="mb-6">
        Next.js 16 + React 19
      </Badge>
      <h1 className="text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl mb-6">
        모던 웹 개발을 위한
        <br />
        <span className="text-muted-foreground">완벽한 스타터킷</span>
      </h1>
      <p className="max-w-2xl mx-auto text-muted-foreground text-lg md:text-xl mb-10">
        Next.js 15 App Router, Tailwind CSS v4, shadcn/ui로 구성된
        <br />
        프로덕션 레디 스타터킷. 다크모드와 반응형 레이아웃이 기본 포함됩니다.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button size="lg" asChild>
          <Link href="/showcase">
            컴포넌트 보기
            <ArrowRight className="ml-2 size-4" />
          </Link>
        </Button>
        <Button size="lg" variant="outline" asChild>
          <Link href="https://github.com" target="_blank" rel="noopener noreferrer">
            <Github className="mr-2 size-4" />
            GitHub
          </Link>
        </Button>
      </div>
    </section>
  );
}
