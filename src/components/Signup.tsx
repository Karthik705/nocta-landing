import { useId, useState, type FormEvent } from 'react'
import { CheckIcon } from './Icons'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Email signup with client-side validation only; nothing is sent anywhere. */
export function Signup() {
  const id = useId()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const value = email.trim()
    if (!value) return setError('Enter your email address.')
    if (!EMAIL.test(value)) return setError('That email looks incomplete. Check for a typo, like name@example.com.')
    setError('')
    setDone(true)
  }

  if (done)
    return (
      <p role="status" className="mt-6 flex max-w-[30rem] items-start gap-3 rounded-[var(--radius-ctl)] border border-moon/40 bg-night px-4 py-3.5">
        <CheckIcon className="mt-0.5 shrink-0 text-moon" />
        <span>
          You’re on the list. Your 10% code is on its way to <strong className="font-semibold">{email.trim()}</strong>.
        </span>
      </p>
    )

  return (
    <form noValidate onSubmit={submit} className="mt-6 max-w-[30rem]">
      <label htmlFor={`${id}-email`} className="text-sm font-semibold">
        Email address
      </label>
      <div className="mt-2 flex flex-col gap-2.5 sm:flex-row">
        <input
          id={`${id}-email`}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (error) setError('')
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-err` : undefined}
          className={`min-h-[3.25rem] flex-1 rounded-[var(--radius-ctl)] border bg-night px-4 text-base text-paper placeholder:text-mist/80 focus:outline-none focus-visible:border-moon ${
            error ? 'border-[#f0a08a]' : 'border-line'
          }`}
        />
        <button type="submit" className="btn btn-primary">
          Get 10% off
        </button>
      </div>
      {error && (
        <p id={`${id}-err`} role="alert" className="mt-2 text-sm text-[#f4b4a2]">
          {error}
        </p>
      )}
    </form>
  )
}
