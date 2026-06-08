import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { DocumentDropzone } from "@/features/uploads/DocumentDropzone";
import { YouTubeInput } from "@/features/uploads/YouTubeInput";
import { ProcessingWizard } from "@/features/uploads/ProcessingWizard";
import { Button } from "@/components/ui/button";
import { BrainCircuit } from "lucide-react";

export const Route = createFileRoute("/uploads")({
  head: () => ({
    meta: [
      { title: "Uploads · Quiz Muse" },
      { name: "description", content: "Drop a PDF, paste a YouTube link, or upload notes to generate an adaptive quiz." },
      { property: "og:title", content: "Ingestion & Upload Hub · Quiz Muse" },
      { property: "og:description", content: "Drop a PDF, paste a YouTube link, or upload notes to generate an adaptive quiz." },
    ],
  }),
  component: UploadsPage,
});

function UploadsPage() {
  const [hasInput, setHasInput] = useState(false);
  const [processing, setProcessing] = useState(false);

  return (
    <div className="mx-auto max-w-5xl px-6 py-8 space-y-8">
      <div>
        <div className="text-xs uppercase tracking-widest text-muted-foreground">Ingestion & Upload Hub</div>
        <h1 className="mt-1 font-display text-4xl">Feed Quiz Muse a source.</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Documents and lectures are chunked, embedded, and converted into adaptive questions with full source
          attribution back to the original page or timestamp.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3 space-y-6">
          <DocumentDropzone onFilesAdded={() => setHasInput(true)} />
        </div>
        <div className="lg:col-span-2 rounded-xl border border-border bg-card p-6">
          <YouTubeInput onConfirmed={() => setHasInput(true)} />
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-5">
        <div>
          <div className="font-display text-xl">Ready to generate?</div>
          <div className="text-sm text-muted-foreground">
            {hasInput
              ? "We'll run the RAG pipeline on your source and draft a balanced quiz."
              : "Add at least one source above to enable generation."}
          </div>
        </div>
        <Button size="lg" disabled={!hasInput || processing} onClick={() => setProcessing(true)}>
          <BrainCircuit className="mr-2 h-4 w-4" />
          Generate quiz
        </Button>
      </div>

      <ProcessingWizard active={processing} />
    </div>
  );
}
