"use client";

import { useState, useRef } from "react";
import { FileSearch, Upload, X } from "lucide-react";
import ToolLayout from "@/components/ToolLayout";
import OutputCard from "@/components/OutputCard";
import Button from "@/components/ui/Button";
import { useStream } from "@/lib/useStream";

export default function DocumentSummarizerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [docType, setDocType] = useState("Purchase Agreement");
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { output, loading, error, stream } = useStream();

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped?.type === "application/pdf") setFile(dropped);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    formData.append("docType", docType);
    await stream("/api/document-summarizer", formData);
  };

  return (
    <ToolLayout
      icon={FileSearch}
      title="Document Summarizer"
      description="Upload a PDF contract or offer and get a plain-English breakdown of the key terms."
      color="violet"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div
            onDrop={handleDrop}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onClick={() => inputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
              dragOver ? "border-violet-400 bg-violet-50" : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            <input ref={inputRef} type="file" accept=".pdf" className="hidden"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
            {file ? (
              <div className="flex items-center justify-center gap-2 text-sm text-slate-700">
                <FileSearch className="w-5 h-5 text-violet-500" />
                <span className="font-medium truncate max-w-[200px]">{file.name}</span>
                <button type="button" onClick={(e) => { e.stopPropagation(); setFile(null); }}
                  className="text-slate-400 hover:text-slate-600">
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <Upload className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-sm text-slate-500">
                  Drop a PDF here or <span className="text-violet-600 font-medium">browse</span>
                </p>
                <p className="text-xs text-slate-400 mt-1">PDF only, up to 32MB</p>
              </>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Document Type</label>
            <select value={docType} onChange={(e) => setDocType(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500">
              {["Purchase Agreement", "Buyer's Offer", "Disclosure Statement", "Lease Agreement", "Inspection Report", "Other"].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}
          <Button type="submit" loading={loading} disabled={!file} className="w-full" size="lg">
            Summarize Document
          </Button>
        </form>

        <div>
          {output ? (
            <OutputCard output={output} label="Document Summary" />
          ) : (
            <div className="h-full min-h-[200px] flex items-center justify-center bg-slate-100 rounded-xl border border-dashed border-slate-300 p-8 text-center">
              <div>
                <FileSearch className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-sm text-slate-400">Your plain-English document summary will appear here.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </ToolLayout>
  );
}
