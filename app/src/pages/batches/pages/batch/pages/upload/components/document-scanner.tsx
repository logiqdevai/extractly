import { useTranslation } from "react-i18next";
import { useCallback, useEffect, useRef, useState } from "react";
import { Camera, Check, ImagePlus, RotateCcw, RotateCw, Sparkles, Trash2, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import UnsavedChangesDialog from "@/components/ui/unsaved-changes-dialog";
import { useUnsavedChangesGuard } from "@/hooks/use-unsaved-changes-guard";
import { canvasFromFile, cropPage, findPage, pagesToPdf, rotate, scanFileName, snapshot, toBlob } from "@/features/documents/utils/scanner/canvas";
import type { Quad } from "@/features/documents/utils/scanner/geometry";
import { CornerEditor } from "./corner-editor";

interface ScannedPage {
  id: string;
  blob: Blob;
  url: string;
}

interface Capture {
  canvas: HTMLCanvasElement;
  quad: Quad;
  url: string;
}

const Steps = {
  CAMERA: "camera",
  ADJUST: "adjust",
} as const;
type Step = (typeof Steps)[keyof typeof Steps];

interface DocumentScannerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Receives the finished multi-page PDF. It only lives in browser memory. */
  onComplete: (file: File) => void;
}

const CameraErrors = {
  UNSUPPORTED: "unsupported",
  BLOCKED: "blocked",
  FAILED: "failed",
  PHOTO_FAILED: "photoFailed",
} as const;
type CameraError = (typeof CameraErrors)[keyof typeof CameraErrors];

function cameraSupported() {
  return typeof navigator !== "undefined" && !!navigator.mediaDevices?.getUserMedia;
}

/**
 * Phone scanner: take photos of each page, fix the corners, straighten and clean them up,
 * and get one PDF. Pages stay in memory and are never saved anywhere.
 */
export function DocumentScanner({ open, onOpenChange, onComplete }: DocumentScannerProps) {
  const { t } = useTranslation("batches");
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState<Step>(Steps.CAMERA);
  const [cameraError, setCameraError] = useState<CameraError | null>(cameraSupported() ? null : CameraErrors.UNSUPPORTED);
  const [cameraReady, setCameraReady] = useState(false);
  const [capture, setCapture] = useState<Capture | null>(null);
  const [improve, setImprove] = useState(true);
  const [pages, setPages] = useState<ScannedPage[]>([]);
  const [busy, setBusy] = useState(false);

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setCameraReady(false);
  }, []);

  const startCamera = useCallback(async () => {
    if (!cameraSupported()) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 }, height: { ideal: 1440 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => undefined);
      }
      setCameraError(null);
      setCameraReady(true);
    } catch (error) {
      const name = (error as DOMException).name;
      setCameraError(name === "NotAllowedError" ? CameraErrors.BLOCKED : CameraErrors.FAILED);
    }
  }, []);

  // Camera runs only while the camera step is on screen.
  useEffect(() => {
    if (!open || step !== Steps.CAMERA) return;
    void startCamera();
    return stopCamera;
  }, [open, step, startCamera, stopCamera]);

  const reset = useCallback(() => {
    setPages((current) => {
      current.forEach((page) => URL.revokeObjectURL(page.url));
      return [];
    });
    setCapture(null);
    setStep(Steps.CAMERA);
  }, []);

  const close = useCallback(() => {
    stopCamera();
    reset();
    onOpenChange(false);
  }, [onOpenChange, reset, stopCamera]);

  const { requestClose, dialogProps } = useUnsavedChangesGuard({ isDirty: pages.length > 0 || !!capture, onClose: close, disabled: busy });

  const beginAdjust = (canvas: HTMLCanvasElement) => {
    setCapture({ canvas, quad: findPage(canvas), url: canvas.toDataURL("image/jpeg", 0.8) });
    setStep(Steps.ADJUST);
  };

  const takePhoto = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth) return;
    beginAdjust(snapshot(video));
  };

  const openPhotoFile = async (file: File | undefined) => {
    if (!file) return;
    setBusy(true);
    try {
      beginAdjust(await canvasFromFile(file));
    } catch {
      setCameraError(CameraErrors.PHOTO_FAILED);
    } finally {
      setBusy(false);
    }
  };

  const rotateCapture = (turns: number) => {
    if (!capture) return;
    beginAdjust(rotate(capture.canvas, turns));
  };

  const keepPage = async () => {
    if (!capture) return;
    setBusy(true);
    try {
      const page = cropPage(capture.canvas, capture.quad, improve);
      const blob = await toBlob(page);
      setPages((current) => [...current, { id: crypto.randomUUID(), blob, url: URL.createObjectURL(blob) }]);
      setCapture(null);
      setStep(Steps.CAMERA);
    } finally {
      setBusy(false);
    }
  };

  const removePage = (id: string) =>
    setPages((current) => {
      const page = current.find((item) => item.id === id);
      if (page) URL.revokeObjectURL(page.url);
      return current.filter((item) => item.id !== id);
    });

  const finish = async () => {
    if (!pages.length) return;
    setBusy(true);
    try {
      const file = await pagesToPdf(
        pages.map((page) => page.blob),
        scanFileName(),
      );
      onComplete(file);
      close();
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={(next) => !next && requestClose()}>
        <DialogContent
          className="flex h-dvh max-h-dvh w-screen max-w-none flex-col gap-0 overflow-hidden rounded-none border-0 bg-surface-dark p-0 text-white sm:h-[92dvh] sm:max-w-3xl sm:rounded-xl [&>button:last-child]:hidden"
          onInteractOutside={(event) => event.preventDefault()}
        >
          <div className="flex items-center justify-between gap-2 px-4 py-3">
            <div className="min-w-0">
              <DialogTitle className="text-lg text-white">{step === Steps.ADJUST ? t("scanner.adjustTitle") : t("scanner.title")}</DialogTitle>
              <DialogDescription className="text-xs text-white/70">
                {step === Steps.ADJUST ? t("scanner.adjustHint") : t("scanner.scannedHint", { count: pages.length })}
              </DialogDescription>
            </div>
            <Button variant="ghost" size="icon" className="size-10 shrink-0 text-white hover:bg-white/10 hover:text-white" onClick={requestClose} aria-label={t("scanner.close")} disabled={busy}>
              <X aria-hidden="true" />
            </Button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-black">
            {step === Steps.CAMERA && (
              <>
                <video ref={videoRef} className="size-full object-contain" playsInline muted autoPlay aria-label={t("scanner.cameraPreview")} />
                {(cameraError || !cameraReady) && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
                    <p className="max-w-sm text-sm text-white/80">{cameraError ? t(`scanner.errors.${cameraError}`) : t("scanner.opening")}</p>
                    {cameraError && (
                      <Button className="h-11" onClick={() => photoInputRef.current?.click()} loading={busy}>
                        <ImagePlus aria-hidden="true" />
                        {t("scanner.takePhoto")}
                      </Button>
                    )}
                  </div>
                )}
              </>
            )}
            {step === Steps.ADJUST && capture && (
              <div className="flex size-full items-center justify-center p-3">
                <CornerEditor imageUrl={capture.url} width={capture.canvas.width} height={capture.canvas.height} quad={capture.quad} onChange={(quad) => setCapture({ ...capture, quad })} />
              </div>
            )}
          </div>

          {pages.length > 0 && step === Steps.CAMERA && (
            <ol className="flex gap-2 overflow-x-auto bg-surface-dark px-4 pt-3" aria-label={t("scanner.scannedPages")}>
              {pages.map((page, index) => (
                <li key={page.id} className="relative shrink-0">
                  <img src={page.url} alt={t("scanner.page", { number: index + 1 })} className="h-16 w-12 rounded border border-white/20 object-cover" />
                  <button
                    type="button"
                    onClick={() => removePage(page.id)}
                    className="absolute -right-1.5 -top-1.5 flex size-6 items-center justify-center rounded-full bg-destructive text-white"
                    aria-label={t("scanner.removePage", { number: index + 1 })}
                  >
                    <Trash2 className="size-3" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ol>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 bg-surface-dark px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            {step === Steps.CAMERA ? (
              <>
                <Button variant="ghost" className="h-11 text-white hover:bg-white/10 hover:text-white" onClick={() => photoInputRef.current?.click()} disabled={busy}>
                  <ImagePlus aria-hidden="true" />
                  <span className="hidden sm:inline">{t("scanner.photo")}</span>
                </Button>
                <button
                  type="button"
                  onClick={takePhoto}
                  disabled={!cameraReady || busy}
                  className="flex size-16 items-center justify-center rounded-full border-4 border-white bg-white/20 transition-transform active:scale-95 disabled:opacity-40"
                  aria-label={t("scanner.takePicture")}
                >
                  <Camera className="size-6" aria-hidden="true" />
                </button>
                <Button className="h-11" onClick={finish} disabled={!pages.length} loading={busy}>
                  <Check aria-hidden="true" />
                  {t("scanner.done")}{pages.length ? ` (${pages.length})` : ""}
                </Button>
              </>
            ) : (
              <>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" className="size-11 text-white hover:bg-white/10 hover:text-white" onClick={() => rotateCapture(-1)} aria-label={t("scanner.rotateLeft")} disabled={busy}>
                    <RotateCcw aria-hidden="true" />
                  </Button>
                  <Button variant="ghost" size="icon" className="size-11 text-white hover:bg-white/10 hover:text-white" onClick={() => rotateCapture(1)} aria-label={t("scanner.rotateRight")} disabled={busy}>
                    <RotateCw aria-hidden="true" />
                  </Button>
                  <div className="ml-2 flex items-center gap-2">
                    <Switch id="scanner-enhance" checked={improve} onCheckedChange={setImprove} />
                    <Label htmlFor="scanner-enhance" className="flex items-center gap-1 text-white">
                      <Sparkles className="size-4" aria-hidden="true" />
                      {t("scanner.enhance")}
                    </Label>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    className="h-11 text-white hover:bg-white/10 hover:text-white"
                    onClick={() => {
                      setCapture(null);
                      setStep(Steps.CAMERA);
                    }}
                    disabled={busy}
                  >
                    {t("scanner.retake")}
                  </Button>
                  <Button className="h-11" onClick={keepPage} loading={busy}>
                    {t("scanner.keepPage")}
                  </Button>
                </div>
              </>
            )}
          </div>

          <input
            ref={photoInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="sr-only"
            tabIndex={-1}
            aria-label={t("scanner.photoInput")}
            onChange={(event) => {
              void openPhotoFile(event.target.files?.[0]);
              event.target.value = "";
            }}
          />
        </DialogContent>
      </Dialog>
      <UnsavedChangesDialog {...dialogProps} title={t("scanner.discardTitle")} description={t("scanner.discardDescription")} discardText={t("scanner.discardConfirm")} />
    </>
  );
}
