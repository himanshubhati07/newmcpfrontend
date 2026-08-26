import { Minus, Plus, RotateCcw } from 'lucide-react'
import { useEffect, useState } from 'react'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { getCounter, updateCounter } from '../data/store'
import type { CounterAction } from '../types'

export function CounterPage() {
  const [count, setCount] = useState<number | null>(null)
  const [isResetDialogOpen, setIsResetDialogOpen] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    let isCurrent = true

    async function loadCounter() {
      try {
        const counter = await getCounter()
        if (isCurrent) {
          setCount(counter.value)
        }
      } catch {
        if (isCurrent) {
          setError('Unable to load the counter. Please refresh and try again.')
        }
      }
    }

    void loadCounter()

    return () => {
      isCurrent = false
    }
  }, [])

  async function handleCounterAction(action: CounterAction) {
    if (count === null) {
      return
    }

    const nextValue =
      action === 'increment' ? count + 1 : action === 'decrement' ? count - 1 : 0

    if (nextValue < 0) {
      return
    }

    try {
      const counter = await updateCounter(nextValue)
      setCount(counter.value)
      setError('')
      setFeedback(
        action === 'reset'
          ? 'Counter reset to zero.'
          : `Count ${action === 'increment' ? 'increased' : 'decreased'} to ${counter.value}.`,
      )
    } catch {
      setError('Unable to update the counter. Please try again.')
    }
  }

  function confirmReset() {
    setIsResetDialogOpen(false)
    void handleCounterAction('reset')
  }

  return (
    <section className="mx-auto w-full max-w-xl">
      <div className="rounded-panel border border-border bg-canvas px-6 py-10 text-center shadow-sm sm:px-12 sm:py-14">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
          Current count
        </p>
        {count === null && !error ? (
          <div
            aria-label="Loading counter"
            className="mx-auto mt-5 h-16 w-32 animate-pulse rounded-lg bg-slate-100"
          />
        ) : (
          <output
            aria-live="polite"
            className="mt-4 block text-6xl font-bold leading-none tracking-tight text-ink sm:text-7xl"
          >
            {count ?? '—'}
          </output>
        )}
        <p className="mx-auto mt-5 max-w-sm text-sm leading-6 text-muted">
          Use the controls below to update your running total. Your count is saved
          on this device.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3">
          <button
            aria-label="Decrease count"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-border bg-canvas px-4 text-sm font-semibold text-ink transition hover:bg-surface disabled:cursor-not-allowed disabled:opacity-45"
            disabled={count === null || count === 0}
            onClick={() => void handleCounterAction('decrement')}
            type="button"
          >
            <Minus size={18} />
            Decrement
          </button>
          <button
            aria-label="Increase count"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-45"
            disabled={count === null}
            onClick={() => void handleCounterAction('increment')}
            type="button"
          >
            <Plus size={18} />
            Increment
          </button>
        </div>
        <button
          className="mt-4 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-danger transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-45"
          disabled={count === null || count === 0}
          onClick={() => setIsResetDialogOpen(true)}
          type="button"
        >
          <RotateCcw size={16} />
          Reset to zero
        </button>

        <div
          aria-live="polite"
          className="mt-5 min-h-5 text-sm"
        >
          {feedback && <p className="font-medium text-success">{feedback}</p>}
          {error && <p className="font-medium text-danger">{error}</p>}
        </div>
      </div>
      <p className="mt-5 text-center text-xs text-muted">
        Counts never fall below zero.
      </p>

      <ConfirmDialog
        isOpen={isResetDialogOpen}
        onCancel={() => setIsResetDialogOpen(false)}
        onConfirm={confirmReset}
      />
    </section>
  )
}
