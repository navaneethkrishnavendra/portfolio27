"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Download,
  Maximize2,
  Minimize2,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { SITE_META } from "@/data/portfolio";

interface PdfViewerClientProps {
  url: string;
}

export function PdfViewerClient({ url }: PdfViewerClientProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [pdfDoc, setPdfDoc] = useState<any>(null);
  const [numPages, setNumPages] = useState(0);
  const [pageNum, setPageNum] = useState(1);
  const [scale, setScale] = useState(1.25);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        setLoading(true);
        setError(null);
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
        const loadingTask = pdfjs.getDocument(url);
        const doc = await loadingTask.promise;
        if (cancelled) return;
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setLoading(false);
      } catch (err) {
        if (cancelled) return;
        console.warn("PDF.js load warning, falling back to browser iframe:", err);
        setError("Interactive PDF engine could not initialize offline — showing native browser PDF viewer below.");
        setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [url]);

  useEffect(() => {
    if (!pdfDoc || !canvasRef.current) return;
    let cancelled = false;
    let renderTask: { cancel?: () => void; promise: Promise<void> } | null = null;
    async function render() {
      try {
        const page = await pdfDoc.getPage(pageNum);
        const viewport = page.getViewport({ scale });
        const canvas = canvasRef.current;
        if (!canvas || cancelled) return;
        const context = canvas.getContext("2d");
        if (!context) return;
        canvas.height = viewport.height;
        canvas.width = viewport.width;
        renderTask = page.render({ canvasContext: context, viewport });
        await renderTask?.promise;
      } catch (err: any) {
        if (err?.name !== "RenderingCancelledException") {
          console.warn("PDF page render error:", err);
        }
      }
    }
    render();
    return () => {
      cancelled = true;
      renderTask?.cancel?.();
    };
  }, [pdfDoc, pageNum, scale]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" && pageNum < numPages) setPageNum((p) => p + 1);
      if (e.key === "ArrowLeft" && pageNum > 1) setPageNum((p) => p - 1);
      if (e.key === "Escape" && fullscreen) setFullscreen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pageNum, numPages, fullscreen]);

  return (
    <div
      className={
        fullscreen
          ? "fixed inset-0 z-[95] bg-[#151515] text-[#FAF8F4] flex flex-col p-4"
          : "border border-[var(--border-strong)] bg-[#151515] text-[#FAF8F4]"
      }
    >
      {/* Controls bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-white/15 bg-[#0F0F0F]">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-[#FF5900] uppercase tracking-[0.16em]">
            Selected Portfolio PDF
          </span>
          {numPages > 0 && (
            <span className="font-mono text-xs text-white/70">
              Page {pageNum} / {numPages}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {pdfDoc && (
            <>
              <button
                onClick={() => setPageNum((p) => Math.max(1, p - 1))}
                disabled={pageNum <= 1}
                aria-label="Previous page"
                className="p-2 border border-white/20 disabled:opacity-30 hover:border-[#FF5900]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setPageNum((p) => Math.min(numPages, p + 1))}
                disabled={pageNum >= numPages}
                aria-label="Next page"
                className="p-2 border border-white/20 disabled:opacity-30 hover:border-[#FF5900]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setScale((s) => Math.max(0.6, +(s - 0.2).toFixed(2)))}
                aria-label="Zoom out"
                className="p-2 border border-white/20 hover:border-[#FF5900] ml-1"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="font-mono text-[11px] w-11 text-center">{Math.round(scale * 100)}%</span>
              <button
                onClick={() => setScale((s) => Math.min(2.6, +(s + 0.2).toFixed(2)))}
                aria-label="Zoom in"
                className="p-2 border border-white/20 hover:border-[#FF5900]"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </>
          )}
          <button
            onClick={() => setFullscreen((f) => !f)}
            aria-label={fullscreen ? "Exit fullscreen" : "Fullscreen"}
            className="p-2 border border-white/20 hover:border-[#FF5900] ml-1"
          >
            {fullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
          <a
            href={SITE_META.portfolioPdfUrl}
            download="VNK-Selected-Portfolio.pdf"
            className="inline-flex items-center gap-1.5 bg-[#FF5900] hover:bg-[#E04E00] text-[#FAF8F4] font-mono text-[10px] uppercase tracking-[0.14em] px-3 py-2 ml-1"
          >
            <Download className="w-3.5 h-3.5" />
            Download (2.2 MB)
          </a>
        </div>
      </div>

      {/* Viewer stage */}
      {loading && (
        <div className="h-[520px] flex flex-col items-center justify-center gap-3 text-white/70">
          <Loader2 className="w-6 h-6 animate-spin text-[#FF5900]" />
          <p className="font-mono text-xs uppercase tracking-[0.16em]">Loading optimized PDF...</p>
        </div>
      )}

      {!loading && error && (
        <div className="p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs text-amber-300 font-mono bg-amber-500/10 border border-amber-400/30 p-3">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
          <iframe
            src={url}
            title="VNK Selected Portfolio PDF"
            className="w-full h-[72vh] bg-white"
          />
        </div>
      )}

      {!loading && !error && pdfDoc && (
        <>
          <div
            className={`overflow-auto flex justify-center p-4 sm:p-8 bg-[#1E1E1E] ${
              fullscreen ? "flex-1" : "min-h-[540px] max-h-[75vh]"
            }`}
          >
            <canvas ref={canvasRef} className="shadow-2xl max-w-full h-auto bg-white" />
          </div>

          {/* Page jump strip */}
          <div className="px-4 py-3 border-t border-white/15 bg-[#0F0F0F] overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-1.5 min-w-max">
              {Array.from({ length: numPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPageNum(p)}
                  className={`font-mono text-[10px] w-8 h-8 border transition-colors ${
                    p === pageNum
                      ? "bg-[#FF5900] border-[#FF5900] text-[#FAF8F4]"
                      : "border-white/20 text-white/60 hover:border-white/60"
                  }`}
                >
                  {String(p).padStart(2, "0")}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
