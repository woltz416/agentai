"use client";

import { useState } from "react";
import { Share2, Facebook, Instagram } from "lucide-react";
import ToolLayout from "@/components/ToolLayout";
import OutputCard from "@/components/OutputCard";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";

const platforms = [
  { id: "facebook", label: "Facebook", icon: Facebook },
  { id: "instagram", label: "Instagram", icon: Instagram },
  { id: "both", label: "Both", icon: Share2 },
];

export default function SocialMediaGeneratorPage() {
  const [form, setForm] = useState({
    postType: "New Listing",
    address: "",
    price: "",
    highlights: "",
    platform: "both",
    includeHashtags: true,
    includeEmojis: true,
  });
  const [posts, setPosts] = useState<{ facebook?: string; instagram?: string }>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, type, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setPosts({});
    setError("");

    try {
      const res = await fetch("/api/social-media-generator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error(`Server error ${res.status}`);

      const reader = res.body?.getReader();
      if (!reader) throw new Error("No response body");

      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
      }

      // Parse the __PLATFORM:X__ delimiters
      const fbMatch = buffer.match(/__PLATFORM:Facebook__\n([\s\S]*?)(?=__PLATFORM:|$)/);
      const igMatch = buffer.match(/__PLATFORM:Instagram__\n([\s\S]*?)(?=__PLATFORM:|$)/);

      setPosts({
        facebook: fbMatch?.[1]?.trim() || undefined,
        instagram: igMatch?.[1]?.trim() || undefined,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const hasPosts = posts.facebook || posts.instagram;

  return (
    <ToolLayout
      icon={Share2}
      title="Social Media Post Generator"
      description="Generate ready-to-post Facebook and Instagram content for listings and updates."
      color="orange"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">Post Type</label>
              <select name="postType" value={form.postType} onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500">
                {["New Listing", "Open House", "Just Sold", "Price Reduction", "Market Update", "Client Testimonial"].map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">Property Address</label>
              <Input name="address" placeholder="123 Oak Ave, Austin TX" value={form.address} onChange={handleChange} />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">Price</label>
              <Input name="price" placeholder="425,000" value={form.price} onChange={handleChange} />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">Key Details / Highlights</label>
              <Textarea name="highlights" rows={3}
                placeholder="3BR/2BA, renovated kitchen, pool, great schools, open house Saturday 1-4pm..."
                value={form.highlights} onChange={handleChange} />
            </div>

            <div className="col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-2">Platform</label>
              <div className="flex gap-2">
                {platforms.map(({ id, label, icon: Icon }) => (
                  <button key={id} type="button"
                    onClick={() => setForm((p) => ({ ...p, platform: id }))}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg border text-sm font-medium transition-colors ${
                      form.platform === id
                        ? "border-orange-400 bg-orange-50 text-orange-700"
                        : "border-slate-200 text-slate-500 hover:border-slate-300"
                    }`}>
                    <Icon className="w-4 h-4" />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="col-span-2 flex gap-4">
              <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                <input type="checkbox" name="includeHashtags" checked={form.includeHashtags}
                  onChange={handleChange} className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                Include hashtags
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                <input type="checkbox" name="includeEmojis" checked={form.includeEmojis}
                  onChange={handleChange} className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                Include emojis
              </label>
            </div>
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}
          <Button type="submit" loading={loading} className="w-full" size="lg">
            Generate Posts
          </Button>
        </form>

        <div className="space-y-4">
          {hasPosts ? (
            <>
              {posts.facebook && (
                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <Facebook className="w-4 h-4 text-blue-600" />
                    <span className="text-xs font-semibold text-slate-600">Facebook</span>
                  </div>
                  <OutputCard output={posts.facebook} label="Facebook Post" />
                </div>
              )}
              {posts.instagram && (
                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <Instagram className="w-4 h-4 text-pink-500" />
                    <span className="text-xs font-semibold text-slate-600">Instagram</span>
                  </div>
                  <OutputCard output={posts.instagram} label="Instagram Caption" />
                </div>
              )}
            </>
          ) : (
            <div className="h-full min-h-[200px] flex items-center justify-center bg-slate-100 rounded-xl border border-dashed border-slate-300 p-8 text-center">
              <div>
                <Share2 className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-sm text-slate-400">Your social media posts will appear here.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </ToolLayout>
  );
}
