import React, { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { X, Download, ExternalLink, ZoomIn, ZoomOut, Loader2, AlertCircle } from 'lucide-react';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PdfViewerModalProps {
  title: string;
  url: string;
  initialPage?: number;
  onClose: () => void;
}

export const PdfViewerModal: React.FC<PdfViewerModalProps> = ({
  title,
  url,
  initialPage = 1,
  onClose,
}) => {
  const [numPages, setNumPages] = useState<number>(0);
  const [scale, setScale] = useState<number>(1.35);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pageRefs = useRef<(HTMLCanvasElement | null)[]>([]);
  const pdfDocRef = useRef<pdfjsLib.PDFDocumentProxy | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setNumPages(0);
    pageRefs.current = [];

    const loadingTask = pdfjsLib.getDocument({
      url,
      standardFontDataUrl: '/pdfjs/standard_fonts/',
    });

    const loadPdf = async () => {
      try {
        const pdf = await loadingTask.promise;
        if (cancelled) {
          await pdf.cleanup();
          return;
        }
        pdfDocRef.current = pdf;
        setNumPages(pdf.numPages);
        setLoading(false);
      } catch (err) {
        if (!cancelled) {
          console.error('PDF load error:', err);
          setError('Could not render PDF preview inline.');
          setLoading(false);
        }
      }
    };

    loadPdf();

    return () => {
      cancelled = true;
      loadingTask.destroy().catch(() => {});
      if (pdfDocRef.current) {
        pdfDocRef.current.cleanup().catch(() => {});
        pdfDocRef.current = null;
      }
    };
  }, [url]);

  useEffect(() => {
    let cancelled = false;
    const pdf = pdfDocRef.current;
    if (!pdf || numPages === 0) return;

    const renderPages = async () => {
      const outputScale = Math.min(window.devicePixelRatio || 1, 2);

      for (let pageNum = 1; pageNum <= numPages; pageNum++) {
        if (cancelled) return;
        const canvas = pageRefs.current[pageNum - 1];
        if (!canvas) continue;

        try {
          const page = await pdf.getPage(pageNum);
          if (cancelled) return;

          const viewport = page.getViewport({ scale });
          canvas.width = Math.floor(viewport.width * outputScale);
          canvas.height = Math.floor(viewport.height * outputScale);
          canvas.style.width = `${Math.floor(viewport.width)}px`;
          canvas.style.height = `${Math.floor(viewport.height)}px`;

          const context = canvas.getContext('2d');
          if (!context) continue;

          context.setTransform(outputScale, 0, 0, outputScale, 0, 0);
          await page.render({
            canvas,
            canvasContext: context,
            viewport,
          }).promise;
        } catch (err) {
          console.error(`Error rendering page ${pageNum}:`, err);
        }
      }

      if (!cancelled && initialPage > 1 && initialPage <= numPages) {
        const targetCanvas = pageRefs.current[initialPage - 1];
        targetCanvas?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    renderPages();

    return () => {
      cancelled = true;
    };
  }, [numPages, scale, initialPage]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-stone-950/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl h-[88vh] bg-white dark:bg-stone-900 rounded-3xl border border-stone-200 dark:border-stone-800 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-stone-200 dark:border-stone-800 shrink-0 bg-white dark:bg-stone-900">
          <div className="min-w-0 flex-1">
            <h3 className="text-sm sm:text-base font-bold text-stone-900 dark:text-stone-100 truncate">
              {title}
            </h3>
            {numPages > 0 && (
              <p className="text-[11px] font-mono-data text-stone-500 dark:text-stone-400">
                {numPages} {numPages === 1 ? 'Page' : 'Pages'}
              </p>
            )}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Zoom controls */}
            <div className="hidden sm:flex items-center gap-1 mr-1 bg-stone-100 dark:bg-stone-800 rounded-lg p-1">
              <button
                type="button"
                onClick={() => setScale((s) => Math.max(0.75, +(s - 0.2).toFixed(2)))}
                className="p-1.5 rounded-md text-stone-600 dark:text-stone-300 hover:bg-white dark:hover:bg-stone-700 transition-colors"
                title="Zoom out"
                aria-label="Zoom out"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="px-1.5 text-[11px] font-mono-data text-stone-700 dark:text-stone-300">
                {Math.round((scale / 1.35) * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setScale((s) => Math.min(2.4, +(s + 0.2).toFixed(2)))}
                className="p-1.5 rounded-md text-stone-600 dark:text-stone-300 hover:bg-white dark:hover:bg-stone-700 transition-colors"
                title="Zoom in"
                aria-label="Zoom in"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            <a
              href={url}
              download
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-stone-700 dark:text-stone-200 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 rounded-lg transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download</span>
            </a>

            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-stone-900 dark:bg-stone-100 dark:text-stone-900 rounded-lg hover:bg-stone-800 dark:hover:bg-white transition-colors"
            >
              <span>Open Tab</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800"
              aria-label="Close certificate preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Canvas Viewport */}
        <div
          ref={containerRef}
          className="flex-1 overflow-auto bg-stone-200/70 dark:bg-stone-950 p-4 sm:p-6 flex flex-col items-center gap-6"
        >
          {loading && (
            <div className="flex flex-col items-center justify-center h-full gap-3 text-stone-500">
              <Loader2 className="w-7 h-7 animate-spin text-amber-700 dark:text-amber-400" />
              <span className="text-xs font-mono-data">Rendering certificate...</span>
            </div>
          )}

          {error && (
            <div className="flex flex-col items-center justify-center h-full text-center max-w-sm gap-3">
              <AlertCircle className="w-8 h-8 text-amber-600" />
              <p className="text-sm text-stone-600 dark:text-stone-300">{error}</p>
              <a
                href={url}
                download
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-stone-900 dark:bg-stone-100 dark:text-stone-900 rounded-lg"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>
            </div>
          )}

          {!loading &&
            !error &&
            Array.from({ length: numPages }, (_, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2 max-w-full">
                {numPages > 1 && (
                  <span className="text-[11px] font-mono-data text-stone-500 dark:text-stone-400">
                    Page {idx + 1} of {numPages}
                  </span>
                )}
                <div className="rounded-xl overflow-hidden shadow-lg bg-white border border-stone-200 dark:border-stone-800 max-w-full overflow-x-auto">
                  <canvas
                    ref={(el) => {
                      pageRefs.current[idx] = el;
                    }}
                    className="block"
                  />
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
