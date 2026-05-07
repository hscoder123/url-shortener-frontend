import { redirect } from 'next/navigation'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

async function resolveShortCode(shortCode: string): Promise<string | null> {
  try {
    const res = await fetch(`${API_URL}/url/${shortCode}`, { cache: 'no-store' })
    if (!res.ok) return null
    const data = await res.json()
    return data.long_url
  } catch {
    return null
  }
}

export default async function RedirectPage({ params }: { params: { shortCode: string } }) {
  const longUrl = await resolveShortCode(params.shortCode)

  if (longUrl) {
    redirect(longUrl)
  }

  // Not found UI
  return (
    <main className="min-h-screen bg-[#0A0A0F] text-[#F5F0E8] flex flex-col items-center justify-center relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(#C8FF00 1px, transparent 1px), linear-gradient(90deg, #C8FF00 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 text-center px-6">
        <p className="font-display text-[12rem] leading-none text-[#C8FF00]/10 select-none">404</p>
        <h1 className="font-display text-5xl tracking-wide -mt-8 mb-4">LINK NOT FOUND</h1>
        <p className="font-mono text-sm text-[#8B8B9A] mb-10">
          The short link{' '}
          <span className="text-[#C8FF00]">/{params.shortCode}</span>{' '}
          doesn't exist or has expired.
        </p>
        <a
          href="/"
          className="inline-flex items-center gap-2 bg-[#C8FF00] text-[#0A0A0F] font-mono font-medium text-sm px-8 py-4 rounded-xl hover:bg-[#d4ff33] transition-all"
        >
          SHORTEN A NEW URL →
        </a>
      </div>
    </main>
  )
}
