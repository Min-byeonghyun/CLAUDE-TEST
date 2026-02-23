import Link from "next/link";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Button } from "@/components/ui/button";

// 내비게이션 링크 정의
const navLinks = [
  { href: "/", label: "홈" },
  { href: "/showcase", label: "컴포넌트" },
  { href: "https://github.com", label: "GitHub", external: true },
];

export function Header() {
  return (
    <header className="flex justify-center sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        {/* 로고 */}
        <Link
          href="/"
          className="mr-6 flex items-center space-x-2 font-bold hover:opacity-80 transition-opacity"
        >
          <span>Next Starter</span>
        </Link>

        {/* 데스크탑 내비게이션 */}
        <nav className="hidden md:flex items-center gap-6 text-sm flex-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
              {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* 우측: 테마 토글 + 모바일 메뉴 */}
        <div className="flex items-center gap-2 ml-auto">
          <ThemeToggle />
          <MobileNav links={navLinks} />
        </div>
      </div>
    </header>
  );
}
