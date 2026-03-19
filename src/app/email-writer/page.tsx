"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import ToolLayout from "@/components/ToolLayout";
import OutputCard from "@/components/OutputCard";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import { useStream } from "@/lib/useStream";

export default function EmailWriterPage() {
  const [form, setForm] = useState({
    leadName: "",
    leadInterest: "",
    lastContact: "",
    context: "",
    outputType: "Email",
    tone: "Friendly & Professional",
  });
  const { output, loading, error, stream } = useStream();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await stream("/api/email-writer", JSON.stringify(form));
  };

  return (
    <ToolLayout
      icon={Mail}
      title="Lead Follow-up Email Writer"
      description="Enter lead info and context — AI will draft a personalized follow-up message."
      color="emerald"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">Lead Name</label>
              <Input name="leadName" placeholder="Sarah Johnson" value={form.leadName} onChange={handleChange} />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">What are they looking for?</label>
              <Input name="leadInterest" placeholder="3BR home in North Austin, budget $500k"
                value={form.leadInterest} onChange={handleChange} />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">Last Contact Date</label>
              <Input name="lastContact" type="date" value={form.lastContact} onChange={handleChange} />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">Additional Context</label>
              <Textarea name="context" rows={4}
                placeholder="They toured 2 homes last week, liked open floor plans, concerned about school district..."
                value={form.context} onChange={handleChange} />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Output Type</label>
              <select name="outputType" value={form.outputType} onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500">
                {["Email", "Text Message"].map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Tone</label>
              <select name="tone" value={form.tone} onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500">
                {["Friendly & Professional", "Formal", "Casual", "Urgent"].map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <Button type="submit" loading={loading} className="w-full" size="lg">
            Draft Message
          </Button>
        </form>

        <div>
          {output ? (
            <OutputCard output={output} label={form.outputType} />
          ) : (
            <div className="h-full min-h-[200px] flex items-center justify-center bg-slate-100 rounded-xl border border-dashed border-slate-300 p-8 text-center">
              <div>
                <Mail className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-sm text-slate-400">Your drafted follow-up message will appear here.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </ToolLayout>
  );
}
