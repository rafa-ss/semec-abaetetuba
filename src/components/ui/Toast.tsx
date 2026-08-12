interface ToastProps {
  message: string
  onClose: () => void
}

export function Toast({ message, onClose }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-4 bottom-4 z-50 max-w-sm rounded-lg border border-miriti/40 bg-navy px-4 py-3 text-sm text-white shadow-xl"
    >
      <p>{message}</p>
      <button type="button" onClick={onClose} className="mt-2 text-xs font-bold text-miriti hover:underline">
        Fechar
      </button>
    </div>
  )
}
