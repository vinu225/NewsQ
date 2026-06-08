import { useCallback, useState } from "react";
import { Upload, FileText, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type DroppedFile = { name: string; size: number; type: string };

export function DocumentDropzone({
  onFilesAdded,
}: {
  onFilesAdded: (files: DroppedFile[]) => void;
}) {
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState<DroppedFile[]>([]);

  const handleFiles = useCallback(
    (fileList: FileList | null) => {
      if (!fileList) return;
      const accepted = Array.from(fileList)
        .filter((f) => /\.(pdf|docx?|txt|md)$/i.test(f.name))
        .map((f) => ({ name: f.name, size: f.size, type: f.type }));
      if (accepted.length === 0) return;
      setFiles((prev) => [...prev, ...accepted]);
      onFilesAdded(accepted);
    },
    [onFilesAdded],
  );

  return (
    <div>
      <div
        onDragEnter={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={cn(
          "relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-card/50 p-12 text-center transition-all",
          dragActive && "border-primary bg-primary/5 scale-[1.01]",
        )}
      >
        <input
          type="file"
          multiple
          accept=".pdf,.doc,.docx,.txt,.md"
          onChange={(e) => handleFiles(e.target.files)}
          className="absolute inset-0 cursor-pointer opacity-0"
        />
        <div
          className={cn(
            "flex h-14 w-14 items-center justify-center rounded-full bg-muted text-muted-foreground transition",
            dragActive && "bg-primary text-primary-foreground",
          )}
        >
          <Upload className="h-6 w-6" />
        </div>
        <div className="mt-4 font-display text-2xl">Drop documents here</div>
        <div className="mt-1 text-sm text-muted-foreground">
          PDF, Word, or text files · or <span className="text-primary underline-offset-2 underline">browse</span>
        </div>
        <div className="mt-3 text-xs text-muted-foreground">Up to 50MB per file</div>
      </div>

      {files.length > 0 && (
        <div className="mt-4 space-y-2">
          {files.map((f, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-md border border-border bg-card px-3 py-2 text-sm"
            >
              <FileText className="h-4 w-4 text-muted-foreground" />
              <span className="flex-1 truncate">{f.name}</span>
              <span className="text-xs text-muted-foreground">
                {(f.size / 1024).toFixed(0)} KB
              </span>
              <button
                onClick={() => setFiles((prev) => prev.filter((_, j) => j !== i))}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
