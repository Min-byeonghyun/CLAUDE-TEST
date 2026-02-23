import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Toggle } from "@/components/ui/toggle";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ChevronDown, Bold, Copy, Settings, LogOut } from "lucide-react";

export const metadata: Metadata = {
  title: "컴포넌트 쇼케이스",
  description: "shadcn/ui 컴포넌트 라이브러리 시각적 참조",
};

// 쇼케이스 섹션 래퍼
function ShowcaseSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <div className="flex flex-wrap gap-3 items-center">{children}</div>
    </div>
  );
}

export default function ShowcasePage() {
  return (
    <div className="container max-w-screen-2xl py-12 space-y-12">
      {/* 제목 */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">
          컴포넌트 쇼케이스
        </h1>
        <p className="text-muted-foreground">
          shadcn/ui New York 스타일 컴포넌트 라이브러리
        </p>
      </div>

      <Separator />

      {/* Button 변형 */}
      <ShowcaseSection title="Button">
        <Button>기본</Button>
        <Button variant="secondary">보조</Button>
        <Button variant="outline">아웃라인</Button>
        <Button variant="ghost">고스트</Button>
        <Button variant="destructive">삭제</Button>
        <Button variant="link">링크</Button>
        <Button size="sm">소형</Button>
        <Button size="lg">대형</Button>
        <Button disabled>비활성</Button>
      </ShowcaseSection>

      <Separator />

      {/* Badge 변형 */}
      <ShowcaseSection title="Badge">
        <Badge>기본</Badge>
        <Badge variant="secondary">보조</Badge>
        <Badge variant="outline">아웃라인</Badge>
        <Badge variant="destructive">삭제</Badge>
      </ShowcaseSection>

      <Separator />

      {/* Card */}
      <ShowcaseSection title="Card">
        <Card className="w-full sm:w-[350px]">
          <CardHeader>
            <CardTitle>카드 제목</CardTitle>
            <CardDescription>카드 설명 텍스트</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              카드 본문 내용이 들어갑니다.
            </p>
          </CardContent>
          <CardFooter>
            <Button className="w-full">액션 버튼</Button>
          </CardFooter>
        </Card>
      </ShowcaseSection>

      <Separator />

      {/* Avatar */}
      <ShowcaseSection title="Avatar">
        <Avatar>
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>NX</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>UI</AvatarFallback>
        </Avatar>
      </ShowcaseSection>

      <Separator />

      {/* Skeleton */}
      <ShowcaseSection title="Skeleton">
        <div className="w-full space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-[90%]" />
          <Skeleton className="h-4 w-[80%]" />
        </div>
      </ShowcaseSection>

      <Separator />

      {/* Dropdown Menu */}
      <ShowcaseSection title="Dropdown Menu">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              메뉴
              <ChevronDown className="ml-2 size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuLabel>계정</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Settings className="mr-2 size-4" />
              설정
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Copy className="mr-2 size-4" />
              복사
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOut className="mr-2 size-4" />
              로그아웃
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </ShowcaseSection>

      <Separator />

      {/* Toggle */}
      <ShowcaseSection title="Toggle">
        <div className="flex items-center gap-2 border rounded-md p-2">
          <Toggle aria-label="텍스트 굵게">
            <Bold className="size-4" />
          </Toggle>
        </div>
      </ShowcaseSection>

      <Separator />

      {/* Tooltip */}
      <ShowcaseSection title="Tooltip">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline">호버 해보세요</Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>이것은 Tooltip입니다!</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </ShowcaseSection>
    </div>
  );
}
