import { cn } from "@/lib/utils";

interface SidebarProps {
  children: React.ReactNode;
  className?: string;
}

export function Sidebar({ children, className }: SidebarProps) {
  return (
    <aside
      className={cn(
        "hidden lg:block w-72 shrink-0 space-y-6",
        className
      )}
    >
      {children}
    </aside>
  );
}
