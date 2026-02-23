import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Zap, Palette, Moon, Smartphone, Code2, Shield } from "lucide-react";

// 기능 목록 데이터
const features = [
  {
    icon: Zap,
    title: "Next.js 15 App Router",
    description: "최신 React Server Components와 스트리밍 지원",
  },
  {
    icon: Palette,
    title: "Tailwind CSS v4",
    description: "CSS 변수 기반 디자인 토큰, config 파일 없는 설정",
  },
  {
    icon: Moon,
    title: "다크 모드",
    description: "next-themes 기반 시스템/라이트/다크 테마 자동 전환",
  },
  {
    icon: Smartphone,
    title: "반응형 디자인",
    description: "모바일 우선 설계, 모든 화면 크기 지원",
  },
  {
    icon: Code2,
    title: "TypeScript",
    description: "Strict 모드 TypeScript로 타입 안전성 보장",
  },
  {
    icon: Shield,
    title: "shadcn/ui",
    description: "접근성이 고려된 Radix UI 기반 컴포넌트",
  },
];

export function FeaturesSection() {
  return (
    <section className="container max-w-screen-2xl py-16 md:py-24">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl mb-4">주요 기능</h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          프로덕션 환경에서 바로 사용 가능한 기술 스택과 설정
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => (
          <Card key={feature.title} className="border-border/50 hover:border-border transition-colors">
            <CardHeader>
              <feature.icon className="size-8 mb-2 text-primary" />
              <CardTitle className="text-lg">{feature.title}</CardTitle>
              <CardDescription>{feature.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
}
