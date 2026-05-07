'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { getURLStats, getShortLink, URLStats } from '@/lib/api'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { ArrowLeft, Copy, Check, ExternalLink, TrendingUp, Link2, MousePointer } from 'lucide-react'

export default function AnalyticsPage() {
  const [urls, setUrls] = useState<URLStats[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [copiedId, setCopiedId] = useState<string | null>(null)

  useEffect(() => {
    getURLStats()
      .then(setUrls)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  function copyLink(shortCode: string, id: string) {
    navigator.clipboard.writeText(getShortLink(shortCode))
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const totalClicks = urls.reduce((sum, u) => sum + (u.click_count || 0), 0)
  const topURL = urls.reduce((top, u) => (!top || (u.click_count || 0) > (top.click_count || 0)) ? u : top, urls[0])

  const chartData = urls
    .sort((a, b) => (b.click_count || 0) - (a.click_count || 0))
    .slice(0, 8)
    .map(u => ({ name: u.short_url, clicks: u.click_count || 0 }))

  return (
    <main className="min-h-screen bg-[#0A0A0F] text-[#F5F0E8] relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(#C8FF00 1px, transparent 1px), linear-gradient(90deg, #C8FF00 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-white/5">
        <Link href="/" className="flex items-center gap-3 font-mono text-sm text-[#8B8B9A] hover:text-[#C8FF00] transition-colors">
          <ArrowLeft size={14} />
          BACK
        </Link>
        <span className="font-display text-3xl tracking-wider text-[#C8FF00]">SNIP</span>
        <span className="font-mono text-sm text-[#8B8B9A]">ANALYTICS</span>
      </nav>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="font-display text-6xl tracking-wide mb-2">ANALYTICS</h1>
          <p className="text-[#8B8B9A] font-mono text-sm">TRACK YOUR LINKS PERFORMANCE</p>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          {[
            { icon: Link2, label: 'TOTAL LINKS', value: loading ? '—' : urls.length.toString() },
            { icon: MousePointer, label: 'TOTAL CLICKS', value: loading ? '—' : totalClicks.toString() },
            { icon: TrendingUp, label: 'TOP LINK', value: loading ? '—' : (topURL?.short_url || '—') },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="bg-white/3 border border-white/8 rounded-2xl p-6 hover:border-[#C8FF00]/20 transition-colors">
              <div className="flex items-center gap-2 mb-4">
                <Icon size={14} className="text-[#C8FF00]" />
                <span className="font-mono text-xs text-[#8B8B9A] tracking-widest">{label}</span>
              </div>
              <p className="font-display text-4xl tracking-wide text-[#F5F0E8]">{value}</p>
            </div>
          ))}
        </div>

        {/* Chart */}
        {!loading && chartData.length > 0 && (
          <div className="bg-white/3 border border-white/8 rounded-2xl p-6 mb-8">
            <p className="font-mono text-xs text-[#8B8B9A] tracking-widest mb-6">CLICKS BY SHORT CODE</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={chartData} barSize={24}>
                <XAxis dataKey="name" tick={{ fontFamily: 'IBM Plex Mono', fontSize: 11, fill: '#8B8B9A' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontFamily: 'IBM Plex Mono', fontSize: 11, fill: '#8B8B9A' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: '#0A0A0F', border: '1px solid rgba(200,255,0,0.2)', borderRadius: 8, fontFamily: 'IBM Plex Mono', fontSize: 12 }}
                  labelStyle={{ color: '#C8FF00' }}
                  itemStyle={{ color: '#F5F0E8' }}
                />
                <Bar dataKey="clicks" radius={[4, 4, 0, 0]}>
                  {chartData.map((_, i) => (
                    <Cell key={i} fill={i === 0 ? '#C8FF00' : `rgba(200,255,0,${0.6 - i * 0.07})`} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* URL Table */}
        <div className="bg-white/3 border border-white/8 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
            <p className="font-mono text-xs text-[#8B8B9A] tracking-widest">ALL LINKS</p>
            <p className="font-mono text-xs text-[#8B8B9A]">{urls.length} TOTAL</p>
          </div>

          {loading && (
            <div className="flex items-center justify-center py-20">
              <div className="w-6 h-6 border-2 border-[#C8FF00]/20 border-t-[#C8FF00] rounded-full animate-spin" />
            </div>
          )}

          {error && (
            <div className="p-6 font-mono text-sm text-[#E85D26]">✗ {error}</div>
          )}

          {!loading && !error && urls.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <p className="font-display text-4xl text-[#8B8B9A]/30 mb-3">NO LINKS YET</p>
              <Link href="/" className="font-mono text-sm text-[#C8FF00] hover:underline">
                Create your first short link →
              </Link>
            </div>
          )}

          {!loading && urls.map((url, i) => (
            <div
              key={url.id}
              className="flex items-center gap-4 px-6 py-4 border-b border-white/5 last:border-0 hover:bg-white/2 transition-colors group"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              {/* Index */}
              <span className="font-mono text-xs text-[#8B8B9A]/40 w-6 shrink-0">{String(i + 1).padStart(2, '0')}</span>

              {/* Short code */}
              <div className="w-32 shrink-0">
                <span className="font-mono text-sm text-[#C8FF00]">{url.short_url}</span>
              </div>

              {/* Long URL */}
              <div className="flex-1 min-w-0">
                <p className="font-mono text-xs text-[#8B8B9A] truncate">{url.long_url}</p>
              </div>

              {/* Clicks */}
              <div className="w-24 text-right shrink-0">
                <span className="font-display text-2xl text-[#F5F0E8]">{url.click_count || 0}</span>
                <span className="font-mono text-xs text-[#8B8B9A] ml-1">clicks</span>
              </div>

              {/* Expiry */}
              <div className="w-28 text-right shrink-0 hidden lg:block">
                <span className="font-mono text-xs text-[#8B8B9A]">
                  {new Date(url.expires_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: '2-digit' })}
                </span>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                <a
                  href={getShortLink(url.short_url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 bg-white/5 rounded-md hover:bg-white/10 transition-colors"
                >
                  <ExternalLink size={12} className="text-[#8B8B9A]" />
                </a>
                <button
                  onClick={() => copyLink(url.short_url, url.id)}
                  className="p-1.5 bg-white/5 rounded-md hover:bg-white/10 transition-colors"
                >
                  {copiedId === url.id
                    ? <Check size={12} className="text-[#C8FF00]" />
                    : <Copy size={12} className="text-[#8B8B9A]" />
                  }
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
