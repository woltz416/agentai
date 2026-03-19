import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ToolLayoutProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color: "blue" | "emerald" | "violet" | "orange";
  children: React.ReactNode;
}

const colorMap = {
  blue: { bg: "bg-blue-50", icon: "text-blue-600", border: "border-blue-100" },
  emerald: { bg: "bg-emerald-50", icon: "text-emerald-600", border: "border-emerald-100" },
  violet: { bg: "bg-violet-50", icon: "text-violet-600", border: "border-violet-100" },
  orange: { bg: "bg-orange-50", icon: "text-orange-600", border: "border-orange-100" },
};

export default function ToolLayout({
  icon: Icon,
  title,
  description,
  color,
  children,
}: ToolLayoutProps) {
  const c = colorMap[color];
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8 flex items-start gap-4">
        <div className={cn("p-3 rounded-xl border", c.bg, c.border)}>
          <Icon className={cn("w-6 h-6", c.icon)} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
          <p className="text-sm text-slate-500 mt-1">{description}</p>
        </div>
      </div>
      {children}
    </div>
  );
}
