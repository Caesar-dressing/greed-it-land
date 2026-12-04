import { ArrowRight, Eye, EyeOff } from 'lucide-react'
import type { FormEvent } from 'react'
import { useId, useState } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { BlinkCaret } from '@/components/ui/BlinkCaret'
import { LOGIN_FALLBACK_ERROR } from '@/lib/authApi'
import { useAuth } from '@/hooks/useAuth'

/** 只允許站內路徑，避免 ?from= 被拿來導向外部網站 */
function safeFrom(raw: string | null): string {
  if (!raw || !raw.startsWith('/') || raw.startsWith('//') || raw.startsWith('/login')) return '/'
  return raw
}

export function LoginPage() {
  const { status, login } = useAuth()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [studentId, setStudentId] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  // 每次失敗遞增，讓錯誤訊息重新掛載並再次觸發震動
  const [errorAttempt, setErrorAttempt] = useState(0)
  const idField = useId()
  const pwField = useId()
  const errorId = useId()

  const from = safeFrom(searchParams.get('from'))
  const previewTime = searchParams.get('previewTime')
  const target = previewTime ? `${from}?previewTime=${encodeURIComponent(previewTime)}` : from

  if (status === 'authenticated') {
    return <Navigate to={target} replace />
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return
    const trimmedId = studentId.trim()
    if (!/^\d{8}$/.test(trimmedId) || password === '') {
      setError(LOGIN_FALLBACK_ERROR)
      setErrorAttempt((n) => n + 1)
      return
    }
    setSubmitting(true)
    setError(null)
    const result = await login(trimmedId, password)
    setSubmitting(false)
    if (result.ok) {
      navigate(target, { replace: true })
    } else {
      setError(result.error)
      setErrorAttempt((n) => n + 1)
      setPassword('')
    }
  }

  return (
    <div>
      {/* 炭黑頂部巨標 */}
      <section className="border-b border-ink bg-ink px-4 pt-6 pb-6 text-paper">
        <div className="mb-4 flex items-center justify-between">
          <span className="meta text-paper-muted">ACCESS // HUNTER LICENSE</span>
          <span className="meta text-paper-muted">SEC. 00</span>
        </div>
        <h1 className="font-display display-tight text-[52px] font-bold">
          LICENSE
          <br />
          CHECK
        </h1>
        <p className="mt-4 border-t border-paper/25 pt-3 text-xl font-black">出示你的獵人執照</p>
        <p className="mt-1 text-sm text-paper-muted">以學號＋活動密碼登入，查看你的小隊、遊覽車、房號與烤肉組。</p>
      </section>

      {/* 表單 */}
      <section className="border-b border-ink bg-paper px-4 py-6">
        <form onSubmit={handleSubmit} noValidate className="border border-ink">
          <div className="border-b border-ink px-3 pt-3 pb-3">
            <label htmlFor={idField} className="meta mb-1.5 block font-semibold text-ink-muted">
              STUDENT ID // 學號
            </label>
            <input
              id={idField}
              name="studentId"
              type="text"
              inputMode="numeric"
              autoComplete="username"
              maxLength={8}
              placeholder="請輸入 8 位數學號"
              value={studentId}
              onChange={(event) => setStudentId(event.target.value.replace(/\D/g, '').slice(0, 8))}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? errorId : undefined}
              className="min-h-[48px] w-full border border-ink bg-paper px-3 font-mono text-lg tracking-[0.15em] tabular-nums text-ink placeholder:font-sans placeholder:text-base placeholder:tracking-normal placeholder:text-ink-muted focus:outline-2 focus:outline-offset-0 focus:outline-ink"
            />
          </div>

          <div className="border-b border-ink px-3 pt-3 pb-3">
            <label htmlFor={pwField} className="meta mb-1.5 block font-semibold text-ink-muted">
              PASSWORD // 活動密碼
            </label>
            <div className="flex border border-ink focus-within:outline-2 focus-within:outline-ink">
              <input
                id={pwField}
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="隊輔當天公布"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
                className="min-h-[48px] min-w-0 flex-1 bg-paper px-3 text-base text-ink placeholder:text-ink-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? '隱藏密碼' : '顯示密碼'}
                aria-pressed={showPassword}
                className="flex min-h-[48px] w-12 shrink-0 items-center justify-center border-l border-ink bg-paper text-ink hover:bg-stone"
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Eye className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {error ? (
            <p
              key={errorAttempt}
              id={errorId}
              role="alert"
              className="animate-shake border-b border-ink bg-alert px-3 py-2.5 text-sm font-bold text-paper"
            >
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="flex min-h-[52px] w-full items-center justify-center gap-2 bg-ink px-4 text-base font-bold text-paper hover:bg-ink/90 disabled:cursor-wait disabled:opacity-70"
          >
            {submitting ? (
              <span className="meta text-paper">
                VERIFYING
                <BlinkCaret />
              </span>
            ) : (
              <>
                出示執照・登入 <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </form>
        <p className="mt-3 text-sm leading-relaxed text-ink">
          登入即表示你了解主辦單位會依
          <Link to="/privacy" className="mx-0.5 font-bold underline underline-offset-4">
            隱私權與 Cookie 說明
          </Link>
          使用你的報名資料。
        </p>
      </section>

      {/* 提示條 */}
      <section className="border-b border-ink bg-stone px-4 py-4 text-ink">
        <p className="meta mb-1 font-semibold">NOTICE // 登入說明</p>
        <p className="text-sm font-medium leading-relaxed">
          密碼由隊輔於活動當天提供；登入有問題請直接找隊輔確認。
        </p>
      </section>

      {/* 免登入快速入口 */}
      <section className="bg-ink px-4 py-5 text-paper">
        <p className="meta mb-3 text-paper-muted">NO LOGIN NEEDED // 免登入查詢</p>
        <div className="grid grid-cols-2 gap-3">
          <Link
            to="/schedule"
            className="flex min-h-[56px] flex-col justify-between border border-paper/40 p-3 hover:bg-paper hover:text-ink"
          >
            <span className="meta opacity-70">02 // SCHEDULE</span>
            <span className="mt-1 flex items-center justify-between text-base font-bold">
              任務時程 <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
          <Link
            to="/rules"
            className="flex min-h-[56px] flex-col justify-between border border-paper/40 p-3 hover:bg-paper hover:text-ink"
          >
            <span className="meta opacity-70">05 // RULES</span>
            <span className="mt-1 flex items-center justify-between text-base font-bold">
              獵人守則 <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  )
}
