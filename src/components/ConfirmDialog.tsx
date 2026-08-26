import { AlertTriangle, X } from 'lucide-react'

interface ConfirmDialogProps {
  isOpen: boolean
  onCancel: () => void
  onConfirm: () => void
}

export function ConfirmDialog({
  isOpen,
  onCancel,
  onConfirm,
}: ConfirmDialogProps) {
  if (!isOpen) {
    return null
  }

  return (
    <div
      aria-labelledby="reset-dialog-title"
      aria-modal="true"
      className="fixed inset-0 z-50 grid place-items-center bg-ink/35 px-4"
      role="dialog"
    >
      <div className="w-full max-w-sm rounded-panel bg-canvas p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-red-50 text-danger">
            <AlertTriangle size={20} />
          </span>
          <button
            aria-label="Close reset confirmation"
            className="rounded-md p-1 text-muted hover:bg-surface hover:text-ink"
            onClick={onCancel}
            type="button"
          >
            <X size={19} />
          </button>
        </div>
        <h2
          className="mt-4 text-lg font-bold text-ink"
          id="reset-dialog-title"
        >
          Reset counter?
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          This will set the current count back to zero.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            className="rounded-lg border border-border px-4 py-2 text-sm font-semibold text-ink transition hover:bg-surface"
            onClick={onCancel}
            type="button"
          >
            Cancel
          </button>
          <button
            className="rounded-lg bg-danger px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
            onClick={onConfirm}
            type="button"
          >
            Reset count
          </button>
        </div>
      </div>
    </div>
  )
}
