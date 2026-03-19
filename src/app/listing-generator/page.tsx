"use client";

import { useState } from "react";
import { FileText } from "lucide-react";
import ToolLayout from "@/components/ToolLayout";
import OutputCard from "@/components/OutputCard";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import { useStream } from "@/lib/useStream";

export default function ListingGeneratorPage() {
  const [form, setForm] = useState({
    address: "",
    price: "",
    bedrooms: "",
    bathrooms: "",
    sqft: "",
    propertyType: "Single Family",
    highlights: "",
    tone: "Professional",
  });
  const { output, loading, error, stream } = useStream();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await stream("/api/listing-generator", JSON.stringify(form));
  };

  return (
    <ToolLayout
      icon={FileText}
      title="Listing Description Generator"
      description="Fill in the property details and AI will write a compelling MLS description."
      color="blue"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">Address</label>
              <Input name="address" placeholder="123 Main St, Austin TX" value={form.address} onChange={handleChange} />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">List Price</label>
              <Input name="price" placeholder="650,000" value={form.price} onChange={handleChange} />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Property Type</label>
              <select name="propertyType" value={form.propertyType} onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500">
                {["Single Family", "Condo", "Townhouse", "Multi-Family", "Land"].map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Bedrooms</label>
              <Input name="bedrooms" placeholder="4" value={form.bedrooms} onChange={handleChange} />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Bathrooms</label>
              <Input name="bathrooms" placeholder="2.5" value={form.bathrooms} onChange={handleChange} />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">Square Footage</label>
              <Input name="sqft" placeholder="2,400" value={form.sqft} onChange={handleChange} />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">Key Highlights & Features</label>
              <Textarea name="highlights" rows={4}
                placeholder="Updated kitchen, large backyard, cul-de-sac, new roof 2023, walking distance to top-rated schools..."
                value={form.highlights} onChange={handleChange} />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">Tone</label>
              <select name="tone" value={form.tone} onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500">
                {["Professional", "Luxury", "Warm & Inviting", "Concise"].map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <Button type="submit" loading={loading} className="w-full" size="lg">
            Generate Description
          </Button>
        </form>

        <div>
          {output ? (
            <OutputCard output={output} label="Listing Description" />
          ) : (
            <div className="h-full min-h-[200px] flex items-center justify-center bg-slate-100 rounded-xl border border-dashed border-slate-300 p-8 text-center">
              <div>
                <FileText className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-sm text-slate-400">Your generated listing description will appear here.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </ToolLayout>
  );
}
