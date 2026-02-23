import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

// 기술 스택 목록
const techStack = [
  { name: "Next.js 15", category: "프레임워크" },
  { name: "React 19", category: "UI 라이브러리" },
  { name: "TypeScript 5", category: "언어" },
  { name: "Tailwind CSS v4", category: "스타일링" },
  { name: "shadcn/ui", category: "컴포넌트" },
  { name: "next-themes", category: "테마" },
  { name: "Lucide React", category: "아이콘" },
  { name: "Radix UI", category: "헤드리스 UI" },
];

export function TechStackSection() {
  return (
    <section className="container max-w-screen-2xl py-16">
      <Separator className="mb-16" />
      <div className="text-center mb-10">
        <h2 className="text-2xl font-bold tracking-tight mb-2">기술 스택</h2>
      </div>
      <div className="flex flex-wrap gap-3 justify-center">
        {techStack.map((tech) => (
          <Badge key={tech.name} variant="secondary" className="text-sm px-4 py-2">
            {tech.name}
            <span className="ml-2 text-xs text-muted-foreground">/ {tech.category}</span>
          </Badge>
        ))}
      </div>
    </section>
  );
}
