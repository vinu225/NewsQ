import { useEffect, useState } from "react";
import { Youtube, CheckCircle2, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { mockYoutubeMeta } from "@/services/mockData";

export function YouTubeInput({
  onConfirmed,
}: {
  onConfirmed: (meta: { videoId: string; title: string; thumbnail: string }) => void;
}) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [meta, setMeta] = useState<ReturnType<typeof mockYoutubeMeta>>(null);

  useEffect(() => {
    setMeta(null);
    if (!url) return;
    setLoading(true);
    const t = setTimeout(() => {
      const m = mockYoutubeMeta(url);
      setMeta(m);
      if (m) onConfirmed(m);
      setLoading(false);
    }, 600);
    return () => clearTimeout(t);
  }, [url, onConfirmed]);

  return (
    <div className="space-y-3">
      <label className="flex items-center gap-2 text-sm font-medium">
        <Youtube className="h-4 w-4 text-destructive" />
        YouTube lecture URL
      </label>
      <Input
        placeholder="https://www.youtube.com/watch?v=…"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="h-11"
      />

      {url && !meta && !loading && (
        <div className="text-xs text-muted-foreground">
          Paste a valid YouTube link to fetch the lecture metadata.
        </div>
      )}

      {loading && (
        <div className="flex items-center gap-2 rounded-md border border-border bg-card p-3 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" />
          Fetching video metadata…
        </div>
      )}

      {meta && (
        <div className="flex items-start gap-3 rounded-md border border-success/40 bg-success/5 p-3">
          <img
            src={meta.thumbnail}
            alt={meta.title}
            className="h-16 w-28 rounded object-cover"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-success" />
              <span className="text-xs uppercase tracking-widest text-success">Source confirmed</span>
            </div>
            <div className="mt-1 font-medium text-sm truncate">{meta.title}</div>
            <div className="text-xs text-muted-foreground font-mono">{meta.videoId}</div>
          </div>
        </div>
      )}
    </div>
  );
}
