'use client'

import { useState } from 'react'
import Link from 'next/link'
import { shortenURL, getShortLink, ShortenResponse } from '@/lib/api'
import { Copy, Check, ArrowRight, Zap, BarChart2, ExternalLink } from 'lucide-react'

export default function HomePage() {
  const [longUrl, setLongUrl] = useState('')
  const [alias, setAlias] = useState('')
  const [result, setResult] = useState<ShortenResponse | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setResult(null)
    setLoading(true)
    try {
      const data = await shortenURL({ long_url: longUrl, alias: alias || undefined })
      setResult(data)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function copyToClipboard(text: string) {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const shortLink = result ? getShortLink(result.short_url) : ''

  return (
    <main className="min-h-screen bg-[#0A0A0F] text-[#F5F0E8] relative overflow-hidden">

      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(#C8FF00 1px, transparent 1px), linear-gradient(90deg, #C8FF00 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-white/5">
        <span className="font-display text-3xl tracking-wider text-[#C8FF00]">SNIP</span>
        <Link
          href="/analytics"
          className="flex items-center gap-2 text-sm font-mono text-[#8B8B9A] hover:text-[#C8FF00] transition-colors"
        >
          <BarChart2 size={14} />
          ANALYTICS
        </Link>
      </nav>

      {/* Hero */}
      <section className="relative z-10 flex flex-col items-center justify-center px-6 pt-24 pb-16 text-center">
        <div className="inline-flex items-center gap-2 border border-[#C8FF00]/20 bg-[#C8FF00]/5 rounded-full px-4 py-1.5 mb-8">
          <Zap size={12} className="text-[#C8FF00]" />
          <span className="font-mono text-xs text-[#C8FF00] tracking-widest">INSTANT URL SHORTENER</span>
        </div>

        <h1 className="font-display text-[clamp(4rem,12vw,9rem)] leading-none tracking-wide mb-6">
          MAKE IT{' '}
          <span className="text-[#C8FF00] relative">
            SHORT
            <span className="absolute -bottom-2 left-0 right-0 h-1 bg-[#C8FF00]" />
          </span>
        </h1>

        <p className="text-[#8B8B9A] text-lg max-w-md mb-16 font-light">
          Shorten any URL in seconds. Track clicks. Share smarter.
        </p>

        {/* Form */}
        <div className="w-full max-w-2xl">
          <form onSubmit={handleSubmit} className="space-y-3">
            {/* Main URL input */}
            <div className="relative group">
              <input
                type="url"
                value={longUrl}
                onChange={e => setLongUrl(e.target.value)}
                placeholder="https://your-very-long-url.com/paste/it/here"
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 font-mono text-sm text-[#F5F0E8] placeholder-[#8B8B9A]/50 focus:outline-none focus:border-[#C8FF00]/50 focus:bg-white/8 transition-all"
              />
            </div>

            {/* Alias + submit row */}
            <div className="flex gap-3">
              <div className="relative flex-1">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono text-xs text-[#8B8B9A]">
                  snip.ly/
                </span>
                <input
                  type="text"
                  value={alias}
                  onChange={e => setAlias(e.target.value)}
                  placeholder="custom-alias (optional)"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-[4.5rem] pr-5 py-4 font-mono text-sm text-[#F5F0E8] placeholder-[#8B8B9A]/50 focus:outline-none focus:border-[#C8FF00]/50 transition-all"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="flex items-center gap-2 bg-[#C8FF00] text-[#0A0A0F] font-mono font-medium text-sm px-8 py-4 rounded-xl hover:bg-[#d4ff33] active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap animate-pulse-acid"
              >
                {loading ? (
                  <span className="inline-block w-4 h-4 border-2 border-[#0A0A0F]/30 border-t-[#0A0A0F] rounded-full animate-spin" />
                ) : (
                  <>SNIP IT <ArrowRight size={14} /></>
                )}
              </button>
            </div>
          </form>

          {/* Error */}
          {error && (
            <div className="mt-4 p-4 bg-[#E85D26]/10 border border-[#E85D26]/30 rounded-xl font-mono text-sm text-[#E85D26] animate-fade-up">
              ✗ {error}
            </div>
          )}

          {/* Result */}
          {result && (
            <div className="mt-4 p-5 bg-[#C8FF00]/5 border border-[#C8FF00]/20 rounded-xl animate-fade-up">
              <div className="flex items-center justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <p className="font-mono text-xs text-[#8B8B9A] mb-1 tracking-widest">YOUR SHORT LINK</p>
                  <p className="font-mono text-lg text-[#C8FF00] truncate">{shortLink}</p>
                  <p className="font-mono text-xs text-[#8B8B9A]/60 mt-1 truncate">→ {result.long_url}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={shortLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 bg-white/5 border border-white/10 rounded-lg hover:border-white/20 transition-colors"
                  >
                    <ExternalLink size={16} className="text-[#8B8B9A]" />
                  </a>
                  <button
                    onClick={() => copyToClipboard(shortLink)}
                    className="flex items-center gap-2 px-4 py-2.5 bg-[#C8FF00] text-[#0A0A0F] rounded-lg font-mono text-sm font-medium hover:bg-[#d4ff33] transition-all active:scale-95"
                  >
                    {copied ? <><Check size={14} /> COPIED</> : <><Copy size={14} /> COPY</>}
                  </button>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-[#C8FF00]/10 flex items-center gap-4">
                <span className="font-mono text-xs text-[#8B8B9A]">
                  EXPIRES {new Date(result.expires_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
                <Link href="/analytics" className="font-mono text-xs text-[#C8FF00]/60 hover:text-[#C8FF00] transition-colors flex items-center gap-1">
                  <BarChart2 size={11} /> VIEW ANALYTICS
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Stats strip */}
      <div className="relative z-10 border-t border-white/5 mt-8">
        <div className="flex items-center justify-center gap-16 py-8">
          {[
            { label: 'URLS SHORTENED', value: '—' },
            { label: 'TOTAL CLICKS', value: '—' },
            { label: 'UPTIME', value: '99.9%' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-3xl text-[#C8FF00]">{stat.value}</p>
              <p className="font-mono text-xs text-[#8B8B9A] tracking-widest mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
