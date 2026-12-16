import React, { useEffect, useRef, useState } from 'react';
import { Eraser, PenTool, Upload, X } from 'lucide-react';

interface SignaturePadModalProps {
  open: boolean;
  initialSignature: string;
  initialSignatory: string;
  onClose: () => void;
  onSave: (dataUrl: string, signatoryName: string) => void;
}

export const SignaturePadModal: React.FC<SignaturePadModalProps> = ({
  open,
  initialSignature,
  initialSignatory,
  onClose,
  onSave,
}) => {
  const [tab, setTab] = useState<'draw' | 'upload'>('draw');
  const [signatory, setSignatory] = useState(initialSignatory || 'Authorized Signatory');
  const [uploadedUrl, setUploadedUrl] = useState(initialSignature || '');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);

  useEffect(() => {
    if (!open) return;
    setSignatory(initialSignatory || 'Authorized Signatory');
    setUploadedUrl(initialSignature || '');
  }, [open, initialSignatory, initialSignature]);

  useEffect(() => {
    if (!open || tab !== 'draw') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, [open, tab]);

  if (!open) return null;

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawingRef.current = true;
    const { x, y } = getCoords(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const moveDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDraw = () => {
    drawingRef.current = false;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleApply = () => {
    if (tab === 'draw') {
      const canvas = canvasRef.current;
      const dataUrl = canvas ? canvas.toDataURL('image/png') : '';
      onSave(dataUrl, signatory);
    } else {
      onSave(uploadedUrl, signatory);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <h3 className="text-lg font-bold text-[#1E293B]">Add Authorized Signature</h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 flex gap-2 rounded-lg bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setTab('draw')}
            className={`flex-1 flex items-center justify-center gap-2 rounded-md py-2 text-sm font-medium transition-colors ${
              tab === 'draw' ? 'bg-white text-[#733DD9] shadow-xs' : 'text-slate-600'
            }`}
          >
            <PenTool className="h-4 w-4" />
            <span>Draw Signature</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('upload')}
            className={`flex-1 flex items-center justify-center gap-2 rounded-md py-2 text-sm font-medium transition-colors ${
              tab === 'upload' ? 'bg-white text-[#733DD9] shadow-xs' : 'text-slate-600'
            }`}
          >
            <Upload className="h-4 w-4" />
            <span>Upload Image</span>
          </button>
        </div>

        <div className="mt-4">
          {tab === 'draw' ? (
            <div>
              <div className="relative rounded-xl border border-dashed border-slate-300 bg-slate-50/70">
                <canvas
                  ref={canvasRef}
                  width={460}
                  height={170}
                  onPointerDown={startDraw}
                  onPointerMove={moveDraw}
                  onPointerUp={stopDraw}
                  onPointerLeave={stopDraw}
                  className="w-full h-44 cursor-crosshair touch-none rounded-xl"
                />
                <button
                  type="button"
                  onClick={clearCanvas}
                  className="absolute right-2.5 top-2.5 flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 hover:text-slate-900"
                >
                  <Eraser className="h-3.5 w-3.5" />
                  <span>Clear</span>
                </button>
              </div>
              <p className="mt-1.5 text-xs text-slate-400">Sign smoothly using mouse, trackpad, or touch.</p>
            </div>
          ) : (
            <label className="flex h-44 cursor-pointer flex-col items-center justify-center rounded-xl border-[1.5px] border-dashed border-[#CBD5E1] bg-slate-50 hover:border-[#733DD9] transition-colors p-4">
              {uploadedUrl ? (
                <img src={uploadedUrl} alt="Uploaded signature" className="max-h-32 object-contain" />
              ) : (
                <div className="text-center">
                  <Upload className="mx-auto h-7 w-7 text-[#733DD9]" />
                  <p className="mt-2 text-sm font-medium text-slate-700">Click to upload PNG/JPG signature</p>
                  <p className="text-xs text-slate-400">Transparent PNG recommended</p>
                </div>
              )}
              <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
            </label>
          )}
        </div>

        <div className="mt-4">
          <label className="block text-xs font-semibold text-slate-600 mb-1">Authorized Signatory Label</label>
          <input
            type="text"
            value={signatory}
            onChange={(e) => setSignatory(e.target.value)}
            placeholder="e.g. Authorized Signatory"
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-[#1E293B] focus:border-[#733DD9] focus:outline-none"
          />
        </div>

        <div className="mt-6 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="rounded-lg bg-[#733DD9] px-5 py-2 text-sm font-semibold text-white hover:bg-[#5E2EC0]"
          >
            Save Signature
          </button>
        </div>
      </div>
    </div>
  );
};
