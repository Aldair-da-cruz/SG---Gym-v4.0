import Link from "next/link";
import { usePathname } from "next/navigation";
import { MENU } from "./menu-list";
import { cn } from "@/lib/utils";

export default function ListMembroMenu() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center gap-x-1">
      {MENU.map((item) => {
        const isActive = pathname === item.href;
        
        return (
          <Link
            href={item.href}
            key={item.name}
            className={cn(
              "flex items-center gap-x-2 px-4 py-2 rounded-lg transition-all duration-200",
              "hover:bg-white/10",
              isActive 
                ? "bg-white/20 text-white font-medium" 
                : "text-white/70 hover:text-white"
            )}
          >
            <item.icon 
              size={18} 
              className={cn(
                "transition-colors duration-200",
                isActive ? "text-white" : "text-white/70 group-hover:text-white"
              )} 
            />
            <span className="text-sm">{item.name}</span>
          </Link>
        );
      })}
    </nav>
  );
}
