import Link from "next/link";
import { FileText, Mail, FileSearch, Share2, ArrowRight } from "lucide-react";

const tools = [
  {
    href: "/listing-generator",
    icon: FileText,
    title: "Listing Description Generator",
    description:
      "Enter property details and let AI craft a compelling, professional MLS listing description in seconds.",
    color: "blue",
    badge: "Most Popular",
  },
  {
    href: "/email-writer",
    icon: Mail,
    title: "Lead Follow-up Email Writer",
    description:
      "Provide lead context and conversation history — AI drafts personalized follow-up emails or texts.",
    color: "emerald",
    badge: null,
  },
  {
    href: "/document-summarizer",
    icon: FileSearch,
    title: "Document Summarizer",
    description:
      "Upload a contract, offer, or disclosure PDF and get a plain-English summary of the key terms.",
    color: "violet",
    badge: null,
  },
  {
    href: "/social-media-generator",
    icon: Share2,
    title: "Social Media Post Generator",
    description:
      "Generate ready-to-post Facebook and Instagram content for new listings, open houses, or market updates.",
    color: "orange",
    badge: null,
  },
];

const colorMap: Record<
  string,
  { bg: string; icon: string; border: string; badge: string }
> = {
  blue: {
    bg: "bg-blue-50",
    icon: "text-blue-600",
    border: "border-blue-100",
    badge: "bg-blue-100 text-blue-700",
  },
  emerald: {
    bg: "bg-emerald-50",
    icon: "text-emerald-600",
    border: "border-emerald-100",
    badge: "",
  },
  violet: {
    bg: "bg-violet-50",
    icon: "text-violet-600",
    border: "border-violet-100",
    badge: "",
  },
  orange: {
    bg: "bg-orange-50",
    icon: "text-orange-600",
    border: "border-orange-100",
    badge: "",
  },
};

export default function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero */}
      <div className="text-center mb-14">
        <span className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
          Beta
        </span>
        <h1 className="text-4xl font-bold text-slate-900 mb-4">
          Your AI-powered real estate toolkit
        </h1>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto">
          Save hours every week. AgentAI helps you write listings, follow up with leads, understand
          documents, and stay active on social — all with AI.
        </p>
      </div>

      {/* Tool Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tools.map(({ href, icon: Icon, title, description, color, badge }) => {
          const c = colorMap[color];
          return (
            <Link
              key={href}
              href={href}
              className="group relative bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-md hover:border-slate-300 transition-all duration-200"
            >
              {badge && (
                <span
                  className={`absolute top-4 right-4 text-xs font-semibold px-2.5 py-0.5 rounded-full ${c.badge}`}
                >
                  {badge}
                </span>
              )}
              <div className={`inline-flex p-3 rounded-xl ${c.bg} ${c.border} border mb-4`}>
                <Icon className={`w-6 h-6 ${c.icon}`} />
              </div>
              <h2 className="text-lg font-semibold text-slate-900 mb-2">{title}</h2>
              <p className="text-sm text-slate-500 leading-relaxed mb-4">{description}</p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 group-hover:gap-2 transition-all">
                Open tool <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          );
        })}
      </div>

      {/* Footer note */}
      <p className="text-center text-xs text-slate-400 mt-12">
        AgentAI uses AI to assist — always review outputs before sending or publishing.
      </p>
    </div>
  );
}
