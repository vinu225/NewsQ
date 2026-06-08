import { useState } from "react";
import { FileText, Youtube, ExternalLink } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Question, SourceRef } from "@/services/mockData";

export function SourceViewerModal({
  question,
  open,
  onOpenChange,
}: {
  question: Question | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  if (!question) return null;
  const src = question.source;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl p-0 overflow-hidden">
        <DialogHeader className="border-b border-border px-6 py-4">
          <DialogTitle className="font-display text-2xl">
            Source attribution
          </DialogTitle>
          <p className="text-sm text-muted-foreground">
            {question.prompt}
          </p>
        </DialogHeader>
        <div className="grid md:grid-cols-2 max-h-[75vh] overflow-hidden">
          <div className="border-r border-border bg-muted/30 overflow-hidden">
            {src.type === "pdf" ? <PdfPane src={src} /> : <VideoPane src={src} />}
          </div>
          <ExcerptPane src={src} explanation={question.explanation} />
        </div>
      </DialogContent>
    </Dialog>
  );
}

function PdfPane({ src }: { src: Extract<SourceRef, { type: "pdf" }> }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 border-b border-border bg-card px-4 py-2 text-xs">
        <FileText className="h-3.5 w-3.5 text-muted-foreground" />
        <span className="truncate font-medium">{src.name}</span>
        <Badge variant="outline" className="ml-auto text-[10px]">Page {src.page}</Badge>
      </div>
      <div className="relative flex-1 min-h-[400px]">
        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center text-xs text-muted-foreground">
            Loading PDF…
          </div>
        )}
        <iframe
          src={`${src.url}#page=${src.page}`}
          title={src.name}
          onLoad={() => setLoaded(true)}
          className="h-full w-full"
        />
      </div>
    </div>
  );
}

function VideoPane({ src }: { src: Extract<SourceRef, { type: "video" }> }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 border-b border-border bg-card px-4 py-2 text-xs">
        <Youtube className="h-3.5 w-3.5 text-destructive" />
        <span className="truncate font-medium">{src.title}</span>
        <Badge variant="outline" className="ml-auto text-[10px] font-mono">
          {formatTime(src.startSeconds)}
        </Badge>
      </div>
      <div className="relative flex-1 min-h-[400px] bg-black">
        <iframe
          src={`https://www.youtube.com/embed/${src.videoId}?start=${src.startSeconds}&autoplay=1`}
          title={src.title}
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
          className="absolute inset-0 h-full w-full"
        />
      </div>
    </div>
  );
}

function ExcerptPane({ src, explanation }: { src: SourceRef; explanation: string }) {
  return (
    <div className="overflow-y-auto p-6">
      <div className="text-xs uppercase tracking-widest text-muted-foreground">
        {src.type === "pdf" ? "Relevant excerpt" : "Transcript moment"}
      </div>
      <blockquote className="mt-3 border-l-2 border-primary pl-4 text-sm italic leading-relaxed text-foreground/90">
        “{src.type === "pdf" ? src.excerpt : src.transcript}”
      </blockquote>

      <div className="mt-6 text-xs uppercase tracking-widest text-muted-foreground">Why this is the answer</div>
      <p className="mt-2 text-sm leading-relaxed">{explanation}</p>

      <div className="mt-6">
        {src.type === "pdf" ? (
          <Button asChild variant="outline" size="sm">
            <a href={`${src.url}#page=${src.page}`} target="_blank" rel="noreferrer">
              Open PDF in new tab <ExternalLink className="ml-2 h-3.5 w-3.5" />
            </a>
          </Button>
        ) : (
          <Button asChild variant="outline" size="sm">
            <a
              href={`https://www.youtube.com/watch?v=${src.videoId}&t=${src.startSeconds}s`}
              target="_blank"
              rel="noreferrer"
            >
              Open on YouTube <ExternalLink className="ml-2 h-3.5 w-3.5" />
            </a>
          </Button>
        )}
      </div>
    </div>
  );
}

function formatTime(s: number) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${sec.toString().padStart(2, "0")}`;
}
